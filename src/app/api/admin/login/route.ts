import { NextRequest } from 'next/server';
import { query } from '@/lib/db';
import {
  getSessionCookieOptions,
  SESSION_COOKIE_NAME,
  signSessionToken,
  verifyPassword,
} from '@/lib/auth';
import { apiError, apiSuccess, handleDatabaseError } from '@/lib/api-response';
import {
  CAPTCHA_ACTIONS,
  extractCaptchaToken,
  getClientIp,
  verifyCaptchaToken,
} from '@/lib/captcha';
import { cleanString, isValidEmail } from '@/lib/validation';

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

  // Verify CAPTCHA before querying admin_users or running scrypt hashing
  const captcha = await verifyCaptchaToken({
    token: extractCaptchaToken(body),
    expectedAction: CAPTCHA_ACTIONS.ADMIN_LOGIN,
    remoteIp: getClientIp(req),
  });
  if (!captcha.ok) {
    return apiError(
      captcha.error || 'Security verification failed. Please complete the check again.',
      captcha.statusCode
    );
  }

  const email = cleanString(body.email, 255).toLowerCase();
  const password = typeof body.password === 'string' ? body.password : '';

  if (!isValidEmail(email) || !password) {
    return apiError('Email and password are required.', 400);
  }

  try {
    const result = await query<{
      id: string;
      full_name: string;
      email: string;
      password_hash: string;
      role: string;
      is_active: boolean;
    }>(
      `SELECT id, full_name, email, password_hash, role, is_active
       FROM admin_users
       WHERE LOWER(email) = $1
       LIMIT 1`,
      [email]
    );

    if (result.rows.length === 0) {
      return apiError('Invalid email or password.', 401);
    }

    const user = result.rows[0];
    if (!verifyPassword(password, user.password_hash)) {
      return apiError('Invalid email or password.', 401);
    }
    if (!user.is_active) {
      return apiError('This admin account has been deactivated.', 403);
    }

    const token = signSessionToken({
      id: user.id,
      email: user.email,
      full_name: user.full_name,
      role: user.role,
    });

    const response = apiSuccess(
      {
        id: user.id,
        full_name: user.full_name,
        email: user.email,
        role: user.role,
        is_active: user.is_active,
      },
      200
    );

    response.cookies.set(SESSION_COOKIE_NAME, token, getSessionCookieOptions());
    return response;
  } catch (err) {
    return handleDatabaseError(err);
  }
}
