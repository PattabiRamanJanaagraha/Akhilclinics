const SITEVERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const MAX_TOKEN_LENGTH = 2048;
const SITEVERIFY_TIMEOUT_MS = 5000;

export const CAPTCHA_ACTIONS = {
  ADMIN_LOGIN: 'admin_login',
  BOOK_APPOINTMENT: 'book_appointment',
} as const;

export type CaptchaAction = (typeof CAPTCHA_ACTIONS)[keyof typeof CAPTCHA_ACTIONS];

const DUMMY_TEST_SECRETS = new Set([
  '1x0000000000000000000000000000000AA',
  '2x0000000000000000000000000000000AA',
  '3x0000000000000000000000000000000AA',
]);

let hasWarnedDummyInProd = false;

interface SiteverifyResponse {
  success?: boolean;
  'error-codes'?: string[];
  challenge_ts?: string;
  hostname?: string;
  action?: string;
  cdata?: string;
}

export interface CaptchaVerificationResult {
  ok: boolean;
  statusCode: number;
  error?: string;
  errorCodes?: string[];
  hostname?: string;
  action?: string;
}

/**
 * Detect Cloudflare Turnstile's documented dummy test secrets.
 */
export function isDummyTestSecret(secret: string): boolean {
  return DUMMY_TEST_SECRETS.has(secret.trim());
}

/**
 * Extract the client IP address from common reverse-proxy headers.
 * Reads the first comma-separated IP from `x-forwarded-for`, falling back to `x-real-ip`.
 */
export function getClientIp(request: Request): string | undefined {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }

  const realIp = request.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;

  return undefined;
}

/**
 * Extract the Turnstile token from a parsed JSON request body.
 * Accepts canonical `captchaToken` or standard form fallback `cf-turnstile-response`.
 */
export function extractCaptchaToken(body: Record<string, unknown>): unknown {
  if (body.captchaToken !== undefined && body.captchaToken !== null && body.captchaToken !== '') {
    return body.captchaToken;
  }
  return body['cf-turnstile-response'];
}

function getAllowedHostnames(): string[] {
  const raw = process.env.TURNSTILE_ALLOWED_HOSTNAMES;
  if (!raw) return [];
  return raw
    .split(',')
    .map((h) => h.trim().toLowerCase())
    .filter(Boolean);
}

function mapErrorCodes(codes: string[]): { statusCode: number; message: string } {
  if (codes.includes('timeout-or-duplicate')) {
    return {
      statusCode: 403,
      message: 'Security verification expired or was already used. Please complete the check again.',
    };
  }
  if (codes.includes('invalid-input-secret') || codes.includes('missing-input-secret')) {
    return {
      statusCode: 503,
      message: 'Security verification is temporarily unavailable. Please try again later.',
    };
  }
  return {
    statusCode: 403,
    message: 'Security verification failed. Please complete the check again.',
  };
}

/**
 * Verify a Cloudflare Turnstile response token server-side via native `fetch`.
 * Fails closed on missing configuration, invalid tokens, or unreachable verification API.
 */
export async function verifyCaptchaToken({
  token,
  expectedAction,
  remoteIp,
}: {
  token: unknown;
  expectedAction: CaptchaAction;
  remoteIp?: string;
}): Promise<CaptchaVerificationResult> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret) {
    return {
      ok: false,
      statusCode: 503,
      error: 'CAPTCHA verification service is not configured on the server.',
      errorCodes: ['missing-input-secret'],
    };
  }

  const usingDummySecret = isDummyTestSecret(secret);
  if (process.env.NODE_ENV === 'production' && usingDummySecret && !hasWarnedDummyInProd) {
    hasWarnedDummyInProd = true;
    console.warn(
      '[CAPTCHA] WARNING: TURNSTILE_SECRET_KEY is using a Cloudflare dummy test key in production. Replace with live production keys.'
    );
  }

  if (typeof token !== 'string') {
    return {
      ok: false,
      statusCode: 400,
      error: 'Please complete the security verification before submitting.',
      errorCodes: ['missing-input-response'],
    };
  }

  const trimmedToken = token.trim();
  if (!trimmedToken || trimmedToken.length > MAX_TOKEN_LENGTH) {
    return {
      ok: false,
      statusCode: 400,
      error: 'Please complete the security verification before submitting.',
      errorCodes: ['missing-input-response'],
    };
  }

  const payload: Record<string, string> = {
    secret,
    response: trimmedToken,
  };
  if (remoteIp) {
    payload.remoteip = remoteIp;
  }

  let data: SiteverifyResponse;
  try {
    const res = await fetch(SITEVERIFY_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(SITEVERIFY_TIMEOUT_MS),
      cache: 'no-store',
    });

    if (!res.ok) {
      console.error(`[CAPTCHA] Turnstile siteverify returned HTTP ${res.status}.`);
      return {
        ok: false,
        statusCode: 503,
        error: 'Unable to reach security verification service. Please retry in a moment.',
        errorCodes: ['siteverify-unreachable'],
      };
    }

    data = (await res.json()) as SiteverifyResponse;
  } catch (err) {
    const reason = err instanceof Error ? err.name : 'UnknownError';
    console.error(`[CAPTCHA] Turnstile siteverify request failed (${reason}).`);
    return {
      ok: false,
      statusCode: 503,
      error: 'Unable to reach security verification service. Please retry in a moment.',
      errorCodes: ['siteverify-unreachable'],
    };
  }

  if (!data || typeof data !== 'object' || data.success !== true) {
    const errorCodes = Array.isArray(data?.['error-codes'])
      ? data['error-codes'].filter((c): c is string => typeof c === 'string')
      : [];
    const mapped = mapErrorCodes(errorCodes);
    return {
      ok: false,
      statusCode: mapped.statusCode,
      error: mapped.message,
      errorCodes,
    };
  }

  // Enforce action & hostname hardening for real (non-dummy) secrets
  if (!usingDummySecret) {
    if (data.action && data.action !== expectedAction) {
      return {
        ok: false,
        statusCode: 403,
        error: 'Security verification context mismatch. Please refresh and try again.',
        errorCodes: ['action-mismatch'],
      };
    }

    const allowedHostnames = getAllowedHostnames();
    if (allowedHostnames.length > 0) {
      const verifiedHost = (data.hostname || '').trim().toLowerCase();
      if (!verifiedHost || !allowedHostnames.includes(verifiedHost)) {
        return {
          ok: false,
          statusCode: 403,
          error: 'Security verification hostname is not permitted. Please refresh and try again.',
          errorCodes: ['hostname-mismatch'],
        };
      }
    }
  }

  return {
    ok: true,
    statusCode: 200,
    hostname: data.hostname,
    action: data.action,
  };
}
