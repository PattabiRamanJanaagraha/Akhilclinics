import { NextRequest } from 'next/server';
import { query } from '@/lib/db';
import { getAdminSessionFromRequest } from '@/lib/auth';
import { apiError, apiSuccess, handleDatabaseError } from '@/lib/api-response';
import { cleanString, isInquiryStatus, isValidUuid } from '@/lib/validation';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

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
    return apiError('Invalid inquiry ID format.', 400);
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
    if (!isInquiryStatus(status)) {
      return apiError(
        'status must be one of: new, contacted, converted, closed.',
        400
      );
    }
    values.push(status);
    updates.push(`status = $${values.length}`);
  }

  if (body.converted_appointment_id !== undefined) {
    if (body.converted_appointment_id === null || body.converted_appointment_id === '') {
      values.push(null);
      updates.push(`converted_appointment_id = $${values.length}`);
    } else {
      const apptId = cleanString(body.converted_appointment_id, 64);
      if (!isValidUuid(apptId)) {
        return apiError('converted_appointment_id must be a valid UUID.', 400);
      }
      values.push(apptId);
      updates.push(`converted_appointment_id = $${values.length}`);
    }
  }

  if (updates.length === 0) {
    return apiError('No valid fields supplied for update.', 400);
  }

  updates.push('updated_at = NOW()');
  values.push(id);

  try {
    const result = await query(
      `UPDATE inquiries
       SET ${updates.join(', ')}
       WHERE id = $${values.length}
       RETURNING id, full_name, phone, email, subject, message, source_page,
                 status, converted_appointment_id, created_at, updated_at`,
      values
    );

    if (result.rows.length === 0) {
      return apiError('Inquiry not found.', 404);
    }

    return apiSuccess(result.rows[0], 200);
  } catch (err) {
    return handleDatabaseError(err);
  }
}
