/**
 * Portable PostgreSQL Migration Runner for Akhil Clinic.
 * Uses only Node.js built-ins and the official `pg` driver (zero ORMs / zero extra deps).
 *
 * Usage:
 *   npm run db:migrate
 *
 * Reads DATABASE_URL & DB_SSL from process.env, falling back to `.env.local` then `.env`.
 * Executes `db/schema.sql` inside a transaction and records execution in `schema_migrations`.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import pg from 'pg';

const { Client } = pg;
const ROOT = process.cwd();

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, 'utf8');
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIdx = line.indexOf('=');
    if (eqIdx <= 0) continue;
    const key = line.slice(0, eqIdx).trim();
    let val = line.slice(eqIdx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (process.env[key] === undefined) {
      process.env[key] = val;
    }
  }
}

// Load environment files without overriding already-set shell variables
loadEnvFile(path.join(ROOT, '.env.local'));
loadEnvFile(path.join(ROOT, '.env'));

const connectionString = process.env.DATABASE_URL?.trim();
if (!connectionString) {
  console.error(
    '[db:migrate] ERROR: DATABASE_URL is not set. Add it to .env / .env.local or your environment.'
  );
  process.exit(1);
}

function isLocalHost(connStr) {
  try {
    const u = new URL(connStr);
    return ['localhost', '127.0.0.1', '::1'].includes(u.hostname.toLowerCase());
  } catch {
    return false;
  }
}

function shouldUseSsl(connStr) {
  const flag = process.env.DB_SSL?.trim().toLowerCase();
  if (flag === 'false' || flag === '0') return false;
  if (flag === 'true' || flag === '1') {
    // Allow explicit override, handled with loopback fallback only on connect error
    return true;
  }
  return (
    connStr.includes('sslmode=require') ||
    connStr.includes('supabase.co') ||
    connStr.includes('supabase.com') ||
    connStr.includes('rds.amazonaws.com')
  );
}

function formatSafeTarget(connStr) {
  try {
    const u = new URL(connStr);
    const db = u.pathname.replace(/^\//, '') || '(default)';
    return `${u.hostname}:${u.port || '5432'}/${db}`;
  } catch {
    return '(invalid URL format)';
  }
}

const schemaPath = path.join(ROOT, 'db', 'schema.sql');
if (!fs.existsSync(schemaPath)) {
  console.error(`[db:migrate] ERROR: Schema file not found at ${schemaPath}`);
  process.exit(1);
}

const schemaSql = fs.readFileSync(schemaPath, 'utf8');
const checksum = crypto.createHash('sha256').update(schemaSql).digest('hex');
let useSsl = shouldUseSsl(connectionString);

function createClient(sslEnabled) {
  return new Client({
    connectionString,
    ssl: sslEnabled ? { rejectUnauthorized: false } : undefined,
    connectionTimeoutMillis: 15000,
  });
}

let client = createClient(useSsl);

try {
  console.log(`[db:migrate] Connecting to ${formatSafeTarget(connectionString)} (ssl=${useSsl})...`);
  try {
    await client.connect();
  } catch (connErr) {
    const msg = connErr instanceof Error ? connErr.message : '';
    if (useSsl && isLocalHost(connectionString) && msg.includes('does not support SSL')) {
      console.warn(
        '[db:migrate] WARN: Local PostgreSQL server does not support SSL; retrying without SSL (set DB_SSL=false in .env for local Postgres).'
      );
      await client.end().catch(() => {});
      useSsl = false;
      client = createClient(false);
      await client.connect();
    } else {
      throw connErr;
    }
  }
  console.log('[db:migrate] Connected.');

  await client.query('BEGIN');

  // Ensure migration history table exists
  await client.query(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      version VARCHAR(120) PRIMARY KEY,
      checksum CHAR(64) NOT NULL,
      applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  // Apply idempotent schema DDL
  await client.query(schemaSql);

  // Upsert schema migration metadata
  await client.query(
    `INSERT INTO schema_migrations (version, checksum, applied_at)
     VALUES ($1, $2, NOW())
     ON CONFLICT (version)
     DO UPDATE SET checksum = EXCLUDED.checksum, applied_at = NOW();`,
    ['db/schema.sql', checksum]
  );

  await client.query('COMMIT');
  console.log(`[db:migrate] Applied db/schema.sql (sha256:${checksum.slice(0, 12)}...).`);

  // Verify expected tables & indexes exist
  const tablesRes = await client.query(`
    SELECT table_name
    FROM information_schema.tables
    WHERE table_schema = 'public'
      AND table_name IN ('admin_users', 'appointments', 'inquiries', 'schema_migrations')
    ORDER BY table_name;
  `);

  const indexesRes = await client.query(`
    SELECT indexname
    FROM pg_indexes
    WHERE schemaname = 'public'
      AND indexname IN (
        'idx_appointments_status_date',
        'idx_inquiries_status_created',
        'idx_admin_users_email'
      )
    ORDER BY indexname;
  `);

  const tables = tablesRes.rows.map((r) => r.table_name);
  const indexes = indexesRes.rows.map((r) => r.indexname);

  console.log('[db:migrate] Verified tables :', tables.join(', '));
  console.log('[db:migrate] Verified indexes:', indexes.join(', '));

  const expectedTables = ['admin_users', 'appointments', 'inquiries', 'schema_migrations'];
  const expectedIndexes = [
    'idx_admin_users_email',
    'idx_appointments_status_date',
    'idx_inquiries_status_created',
  ];

  const missingTables = expectedTables.filter((t) => !tables.includes(t));
  const missingIndexes = expectedIndexes.filter((i) => !indexes.includes(i));

  if (missingTables.length > 0 || missingIndexes.length > 0) {
    console.error('[db:migrate] ERROR: Missing objects after migration:', {
      missingTables,
      missingIndexes,
    });
    process.exitCode = 1;
  } else {
    console.log('[db:migrate] SUCCESS: Database schema is up to date and verified.');
  }
} catch (err) {
  try {
    await client.query('ROLLBACK');
  } catch {
    // Ignore rollback errors if connection dropped or no transaction open
  }
  console.error('[db:migrate] FAILED:', err.code ? `[${err.code}]` : '', err.message);
  process.exitCode = 1;
} finally {
  await client.end().catch(() => {});
}
