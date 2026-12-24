import { NextResponse } from 'next/server';

export interface ApiEnvelope<T = unknown> {
  data: T | null;
  error: string | null;
  statusCode: number;
}

export function apiSuccess<T>(data: T, statusCode = 200): NextResponse<ApiEnvelope<T>> {
  return NextResponse.json(
    {
      data,
      error: null,
      statusCode,
    },
    { status: statusCode }
  );
}

export function apiError(message: string, statusCode = 500): NextResponse<ApiEnvelope<null>> {
  return NextResponse.json(
    {
      data: null,
      error: message,
      statusCode,
    },
    { status: statusCode }
  );
}

export function handleDatabaseError(err: unknown): NextResponse<ApiEnvelope<null>> {
  const pgErr = err as { code?: string; message?: string };
  if (pgErr?.code === '23505') {
    return apiError('A record with this unique value already exists.', 409);
  }
  if (pgErr?.code === '22P02') {
    return apiError('Invalid identifier or input format.', 400);
  }
  if (pgErr?.code === '23503') {
    return apiError('Referenced record does not exist.', 400);
  }
  if (pgErr?.code === '23514') {
    return apiError('Value violates allowed status or constraint rules.', 400);
  }
  const msg = err instanceof Error ? err.message : 'Internal server error';
  if (msg.includes('DATABASE_URL')) {
    return apiError(
      'Database is not configured on this server. Please set DATABASE_URL in environment variables.',
      500
    );
  }
  console.error('[API DB Error]', err);
  return apiError('An unexpected database error occurred.', 500);
}
