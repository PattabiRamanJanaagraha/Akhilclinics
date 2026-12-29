import { NextRequest } from 'next/server';
import { query } from '@/lib/db';
import { getAdminSessionFromRequest } from '@/lib/auth';
import { apiError, apiSuccess, handleDatabaseError } from '@/lib/api-response';
import {
  cleanString,
  isAppointmentStatus,
  isValidDate,
  isValidUuid,
} from '@/lib/validation';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = getAdminSessionFromRequest(req);
  if (!session) {
    return apiError('Unauthorized. Admin session required.', 401);
  }

  const { id } = await params;
  if (!isValidUuid(id)) {
    return apiError('Invalid appointment ID format.', 400);
  }

  try {
    const adminCheck = await query<{ is_active: boolean }>(
      'SELECT is_active FROM admin_users WHERE id = $1 LIMIT 1',
      [session.sub]
    );
    if (adminCheck.rows.length === 0) {
      return apiError('Admin account not found.', 401);
    }
    if (!adminCheck.rows[0].is_active) {
      return apiError('Admin account is inactive.', 403);
    }

    const result = await query(
      `SELECT id, patient_name, phone, email, department_or_service, doctor_name,
              preferred_date::text AS preferred_date, preferred_time_slot,
              source_page, notes, status, created_at, updated_at
       FROM appointments
       WHERE id = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      return apiError('Appointment not found.', 404);
    }

    const res = apiSuccess(result.rows[0], 200);
    res.headers.set('Cache-Control', 'no-store');
    return res;
  } catch (err) {
    return handleDatabaseError(err);
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = getAdminSessionFromRequest(req);
  if (!session) {
    return apiError('Unauthorized. Admin session required.', 401);
  }

  const { id } = await params;
  if (!isValidUuid(id)) {
    return apiError('Invalid appointment ID format.', 400);
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return apiError('Invalid JSON request body.', 400);
  }

  const updates: string[] = [];
  const values: unknown[] = [];

  if (body.status !== undefined) {
    const status = cleanString(body.status, 30);
    if (!isAppointmentStatus(status)) {
      return apiError(
        'status must be one of: pending, confirmed, completed, cancelled, no_show.',
        400
      );
    }
    values.push(status);
    updates.push(`status = $${values.length}`);
  }

  if (body.preferred_date !== undefined) {
    const date = cleanString(body.preferred_date, 20);
    if (!isValidDate(date)) {
      return apiError('preferred_date must be YYYY-MM-DD.', 400);
    }
    values.push(date);
    updates.push(`preferred_date = $${values.length}`);
  }

  if (body.preferred_time_slot !== undefined) {
    const slot = cleanString(body.preferred_time_slot, 50);
    if (slot.length < 2) {
      return apiError('preferred_time_slot cannot be empty.', 400);
    }
    values.push(slot);
    updates.push(`preferred_time_slot = $${values.length}`);
  }

  if (body.notes !== undefined) {
    const notes = body.notes === null ? null : cleanString(body.notes, 2000);
    values.push(notes);
    updates.push(`notes = $${values.length}`);
  }

  if (updates.length === 0) {
    return apiError('No valid fields supplied for update.', 400);
  }

  updates.push('updated_at = NOW()');
  values.push(id);

  try {
    const result = await query(
      `UPDATE appointments
       SET ${updates.join(', ')}
       WHERE id = $${values.length}
       RETURNING id, patient_name, phone, email, department_or_service, doctor_name,
                 preferred_date::text AS preferred_date, preferred_time_slot,
                 source_page, notes, status, created_at, updated_at`,
      values
    );

    if (result.rows.length === 0) {
      return apiError('Appointment not found.', 404);
    }

    return apiSuccess(result.rows[0], 200);
  } catch (err) {
    return handleDatabaseError(err);
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = getAdminSessionFromRequest(req);
  if (!session) {
    return apiError('Unauthorized. Admin session required.', 401);
  }

  const { id } = await params;
  if (!isValidUuid(id)) {
    return apiError('Invalid appointment ID format.', 400);
  }

  try {
    const result = await query<{ id: string }>(
      'DELETE FROM appointments WHERE id = $1 RETURNING id',
      [id]
    );
    if (result.rows.length === 0) {
      return apiError('Appointment not found.', 404);
    }
    return apiSuccess({ deleted: true, id: result.rows[0].id }, 200);
  } catch (err) {
    return handleDatabaseError(err);
  }
}
