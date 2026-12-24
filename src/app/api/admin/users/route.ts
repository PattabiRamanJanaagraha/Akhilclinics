import { NextRequest } from 'next/server';
import { query } from '@/lib/db';
import {
  getAdminSessionFromRequest,
  hashPassword,
  verifySetupSecret,
} from '@/lib/auth';
import { apiError, apiSuccess, handleDatabaseError } from '@/lib/api-response';
import { cleanString, isValidEmail } from '@/lib/validation';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  // Security Gate: require x-admin-setup-secret OR authenticated admin session
  const setupSecretHeader = req.headers.get('x-admin-setup-secret');
  const hasValidSecret = verifySetupSecret(setupSecretHeader);
  const session = hasValidSecret ? null : getAdminSessionFromRequest(req);

  if (!hasValidSecret && !session) {
    return apiError(
      'Forbidden. Provide a valid x-admin-setup-secret header or authenticate as an admin.',
      403
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return apiError('Invalid JSON request body.', 400);
  }

  const fullName = cleanString(body.full_name, 120);
  const email = cleanString(body.email, 255).toLowerCase();
  const password = typeof body.password === 'string' ? body.password : '';
  const roleRaw = cleanString(body.role, 30) || 'admin';
  const role = ['admin', 'staff', 'super_admin'].includes(roleRaw) ? roleRaw : 'admin';

  if (fullName.length < 2) {
    return apiError('full_name is required (minimum 2 characters).', 400);
  }
  if (!isValidEmail(email)) {
    return apiError('A valid email address is required.', 400);
  }
  if (password.length < 10) {
    return apiError('Password must be at least 10 characters long.', 400);
  }

  try {
    const existing = await query<{ id: string }>(
      'SELECT id FROM admin_users WHERE LOWER(email) = $1 LIMIT 1',
      [email]
    );
    if (existing.rows.length > 0) {
      return apiError('An admin account with this email already exists.', 409);
    }

    const passwordHash = hashPassword(password);
    const result = await query<{
      id: string;
      full_name: string;
      email: string;
      role: string;
      is_active: boolean;
      created_at: string;
    }>(
      `INSERT INTO admin_users (full_name, email, password_hash, role, is_active)
       VALUES ($1, $2, $3, $4, TRUE)
       RETURNING id, full_name, email, role, is_active, created_at`,
      [fullName, email, passwordHash, role]
    );

    return apiSuccess(result.rows[0], 201);
  } catch (err) {
    return handleDatabaseError(err);
  }
}
