import { NextRequest } from 'next/server';
import { query } from '@/lib/db';
import { getAdminSessionFromRequest } from '@/lib/auth';
import { apiError, apiSuccess, handleDatabaseError } from '@/lib/api-response';
import {
  CAPTCHA_ACTIONS,
  extractCaptchaToken,
  getClientIp,
  verifyCaptchaToken,
} from '@/lib/captcha';
import {
  cleanString,
  isAppointmentStatus,
  isValidDate,
  isValidEmail,
  isValidPhone,
} from '@/lib/validation';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    const parsed = (await req.json()) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return apiError('Invalid JSON request body.', 400);
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return apiError('Invalid JSON request body.', 400);
  }

  // Authenticated admin sessions (e.g. one-click inquiry conversion) bypass public CAPTCHA.
  // Never trust client-supplied headers or flags — verify the signed HttpOnly session cookie.
  const adminSession = getAdminSessionFromRequest(req);
  if (!adminSession) {
    const captcha = await verifyCaptchaToken({
      token: extractCaptchaToken(body),
      expectedAction: CAPTCHA_ACTIONS.BOOK_APPOINTMENT,
      remoteIp: getClientIp(req),
    });
    if (!captcha.ok) {
      return apiError(
        captcha.error || 'Security verification failed. Please complete the check again.',
        captcha.statusCode
      );
    }
  }

  const patientName = cleanString(body.patient_name, 150);
  const phone = cleanString(body.phone, 30);
  const emailRaw = cleanString(body.email, 255);
  const email = emailRaw ? emailRaw.toLowerCase() : null;
  const service = cleanString(body.department_or_service, 150);
  const doctorName = cleanString(body.doctor_name, 150) || 'Dr. P.K. Asokan';
  const preferredDate = cleanString(body.preferred_date, 20);
  const preferredTimeSlot = cleanString(body.preferred_time_slot, 50);
  const sourcePage = cleanString(body.source_page, 255) || '/';
  const notes = cleanString(body.notes, 2000) || null;

  if (patientName.length < 2) {
    return apiError('patient_name is required (minimum 2 characters).', 400);
  }
  if (!isValidPhone(phone)) {
    return apiError('A valid phone number (8–15 digits) is required.', 400);
  }
  if (email && !isValidEmail(email)) {
    return apiError('Please provide a valid email address.', 400);
  }
  if (service.length < 2) {
    return apiError('department_or_service is required.', 400);
  }
  if (!isValidDate(preferredDate)) {
    return apiError('preferred_date must be a valid YYYY-MM-DD date.', 400);
  }
  if (preferredTimeSlot.length < 2) {
    return apiError('preferred_time_slot is required.', 400);
  }

  try {
    const result = await query<{
      id: string;
      patient_name: string;
      phone: string;
      email: string | null;
      department_or_service: string;
      doctor_name: string | null;
      preferred_date: string;
      preferred_time_slot: string;
      source_page: string;
      status: string;
      created_at: string;
    }>(
      `INSERT INTO appointments
         (patient_name, phone, email, department_or_service, doctor_name, preferred_date, preferred_time_slot, source_page, notes, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, 'pending')
       RETURNING id, patient_name, phone, email, department_or_service, doctor_name, preferred_date::text, preferred_time_slot, source_page, status, created_at`,
      [
        patientName,
        phone,
        email,
        service,
        doctorName,
        preferredDate,
        preferredTimeSlot,
        sourcePage,
        notes,
      ]
    );

    return apiSuccess(result.rows[0], 201);
  } catch (err) {
    return handleDatabaseError(err);
  }
}

export async function GET(req: NextRequest) {
  const session = getAdminSessionFromRequest(req);
  if (!session) {
    return apiError('Unauthorized. Admin session required.', 401);
  }

  const sp = req.nextUrl.searchParams;
  const status = sp.get('status')?.trim() || '';
  const search = sp.get('search')?.trim() || '';
  const fromDate = sp.get('fromDate')?.trim() || '';
  const toDate = sp.get('toDate')?.trim() || '';
  const page = Math.max(1, Number.parseInt(sp.get('page') || '1', 10) || 1);
  const limit = Math.min(100, Math.max(1, Number.parseInt(sp.get('limit') || '25', 10) || 25));
  const offset = (page - 1) * limit;

  const conditions: string[] = [];
  const params: unknown[] = [];

  if (status && status !== 'all') {
    if (!isAppointmentStatus(status)) {
      return apiError('Invalid status filter value.', 400);
    }
    params.push(status);
    conditions.push(`status = $${params.length}`);
  }

  if (search) {
    params.push(`%${search}%`);
    const idx = params.length;
    conditions.push(
      `(patient_name ILIKE $${idx} OR phone ILIKE $${idx} OR COALESCE(email, '') ILIKE $${idx} OR department_or_service ILIKE $${idx})`
    );
  }

  if (fromDate) {
    if (!isValidDate(fromDate)) {
      return apiError('fromDate must be YYYY-MM-DD.', 400);
    }
    params.push(fromDate);
    conditions.push(`preferred_date >= $${params.length}`);
  }

  if (toDate) {
    if (!isValidDate(toDate)) {
      return apiError('toDate must be YYYY-MM-DD.', 400);
    }
    params.push(toDate);
    conditions.push(`preferred_date <= $${params.length}`);
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

  try {
    const countRes = await query<{ total: string }>(
      `SELECT COUNT(*)::text AS total FROM appointments ${whereClause}`,
      params
    );
    const total = Number.parseInt(countRes.rows[0]?.total || '0', 10);

    const listParams = [...params, limit, offset];
    const rowsRes = await query(
      `SELECT id, patient_name, phone, email, department_or_service, doctor_name,
              preferred_date::text AS preferred_date, preferred_time_slot,
              source_page, notes, status, created_at, updated_at
       FROM appointments
       ${whereClause}
       ORDER BY created_at DESC
       LIMIT $${listParams.length - 1} OFFSET $${listParams.length}`,
      listParams
    );

    return apiSuccess(
      {
        items: rowsRes.rows,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.max(1, Math.ceil(total / limit)),
        },
      },
      200
    );
  } catch (err) {
    return handleDatabaseError(err);
  }
}
