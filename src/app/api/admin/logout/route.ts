import { getClearedSessionCookieOptions, SESSION_COOKIE_NAME } from '@/lib/auth';
import { apiSuccess } from '@/lib/api-response';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST() {
  const response = apiSuccess({ loggedOut: true }, 200);
  response.cookies.set(SESSION_COOKIE_NAME, '', getClearedSessionCookieOptions());
  return response;
}
