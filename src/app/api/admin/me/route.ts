import { NextRequest } from 'next/server';
import { query } from '@/lib/db';
import { getAdminSessionFromRequest } from '@/lib/auth';
import { apiError, apiSuccess, handleDatabaseError } from '@/lib/api-response';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const session = getAdminSessionFromRequest(req);
  if (!session) {
    return apiError('Unauthorized. Please log in.', 401);
  }

  try {
    const result = await query<{
      id: string;
      full_name: string;
      email: string;
      role: string;
      is_active: boolean;
      created_at: string;
    }>(
      `SELECT id, full_name, email, role, is_active, created_at
       FROM admin_users
       WHERE id = $1
       LIMIT 1`,
      [session.sub]
    );

    if (result.rows.length === 0) {
      return apiError('Admin account not found.', 401);
    }
    const admin = result.rows[0];
    if (!admin.is_active) {
      return apiError('Admin account is inactive.', 403);
    }

    return apiSuccess(admin, 200);
  } catch (err) {
    return handleDatabaseError(err);
  }
}
