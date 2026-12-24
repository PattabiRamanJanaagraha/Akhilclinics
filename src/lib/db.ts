import { Pool, QueryResult, QueryResultRow } from 'pg';

declare global {
  // eslint-disable-next-line no-var
  var __akhilPgPool: Pool | undefined;
}

function shouldUseSsl(connectionString: string): boolean {
  const envFlag = process.env.DB_SSL?.trim().toLowerCase();
  if (envFlag === 'true' || envFlag === '1') return true;
  if (envFlag === 'false' || envFlag === '0') return false;
  return (
    connectionString.includes('sslmode=require') ||
    connectionString.includes('supabase.co') ||
    connectionString.includes('supabase.com') ||
    connectionString.includes('rds.amazonaws.com')
  );
}

export function getPool(): Pool {
  if (global.__akhilPgPool) {
    return global.__akhilPgPool;
  }

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error(
      'DATABASE_URL environment variable is not configured. Copy .env.example to .env.local and set DATABASE_URL.'
    );
  }

  const useSsl = shouldUseSsl(connectionString);
  const pool = new Pool({
    connectionString,
    ssl: useSsl ? { rejectUnauthorized: false } : undefined,
    // Keep pool modest for short-lived Vercel Serverless Functions (pair with port 6543 pooler on Supabase)
    max: 5,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 10000,
  });

  global.__akhilPgPool = pool;
  return pool;
}

export async function query<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params: unknown[] = []
): Promise<QueryResult<T>> {
  const pool = getPool();
  return pool.query<T>(text, params);
}

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL && process.env.DATABASE_URL.trim().length > 0);
}
