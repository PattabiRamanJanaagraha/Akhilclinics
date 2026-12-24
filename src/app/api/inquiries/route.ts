import { NextRequest } from 'next/server';
import { query } from '@/lib/db';
import { getAdminSessionFromRequest } from '@/lib/auth';
import { apiError, apiSuccess, handleDatabaseError } from '@/lib/api-response';
import {
  cleanString,
  isInquiryStatus,
  isValidEmail,
  isValidPhone,
} from '@/lib/validation';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return apiError('Invalid JSON request body.', 400);
  }

  const fullName = cleanString(body.full_name, 150);
  const phone = cleanString(body.phone, 30);
  const emailRaw = cleanString(body.email, 255);
  const email = emailRaw ? emailRaw.toLowerCase() : null;
  const subject = cleanString(body.subject, 200) || null;
  const message = cleanString(body.message, 3000);
  const sourcePage = cleanString(body.source_page, 255) || '/contact';

  if (fullName.length < 2) {
    return apiError('full_name is required (minimum 2 characters).', 400);
  }
  if (!isValidPhone(phone)) {
    return apiError('A valid phone number (8–15 digits) is required.', 400);
  }
  if (email && !isValidEmail(email)) {
    return apiError('Please provide a valid email address.', 400);
  }
  if (message.length < 5) {
    return apiError('message is required (minimum 5 characters).', 400);
  }

  try {
    const result = await query(
      `INSERT INTO inquiries (full_name, phone, email, subject, message, source_page, status)
       VALUES ($1, $2, $3, $4, $5, $6, 'new')
       RETURNING id, full_name, phone, email, subject, message, source_page, status, converted_appointment_id, created_at`,
      [fullName, phone, email, subject, message, sourcePage]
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
  const page = Math.max(1, Number.parseInt(sp.get('page') || '1', 10) || 1);
  const limit = Math.min(100, Math.max(1, Number.parseInt(sp.get('limit') || '25', 10) || 25));
  const offset = (page - 1) * limit;

  const conditions: string[] = [];
  const params: unknown[] = [];

  if (status && status !== 'all') {
    if (!isInquiryStatus(status)) {
      return apiError('Invalid status filter value.', 400);
    }
    params.push(status);
    conditions.push(`status = $${params.length}`);
  }

  if (search) {
    params.push(`%${search}%`);
    const idx = params.length;
    conditions.push(
      `(full_name ILIKE $${idx} OR phone ILIKE $${idx} OR COALESCE(email, '') ILIKE $${idx} OR COALESCE(subject, '') ILIKE $${idx} OR message ILIKE $${idx})`
    );
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

  try {
    const countRes = await query<{ total: string }>(
      `SELECT COUNT(*)::text AS total FROM inquiries ${whereClause}`,
      params
    );
    const total = Number.parseInt(countRes.rows[0]?.total || '0', 10);

    const listParams = [...params, limit, offset];
    const rowsRes = await query(
      `SELECT id, full_name, phone, email, subject, message, source_page,
              status, converted_appointment_id, created_at, updated_at
       FROM inquiries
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
