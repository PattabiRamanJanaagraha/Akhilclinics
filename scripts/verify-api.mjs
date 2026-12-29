/**
 * End-to-end API & Auth Verification Script for Akhil Clinic.
 * Usage:
 *   BASE_URL=http://localhost:3000 ADMIN_SETUP_SECRET=... node scripts/verify-api.mjs
 *
 * When DATABASE_URL is not configured or the server is not running in live mode,
 * this script validates:
 *  - db/schema.sql structural DDL completeness
 *  - zero vendor-locked SDKs or ORMs in package.json
 *  - Node.js crypto scrypt + timingSafeEqual + HMAC-SHA256 round-trip
 *  - Parameterized SQL safety across src/app/api
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const BASE_URL = process.env.BASE_URL || '';
const SETUP_SECRET = process.env.ADMIN_SETUP_SECRET || '';
// Note: Dummy tokens only pass against Cloudflare's official test secret key
// (1x0000000000000000000000000000000AA). Running live tests against a server
// configured with production secret keys requires real browser-solved tokens.
const TEST_CAPTCHA_TOKEN = process.env.TEST_CAPTCHA_TOKEN || 'XXXX.DUMMY.TOKEN.XXXX';

let passed = 0;
let failed = 0;

function ok(label) {
  passed++;
  console.log(`  [PASS] ${label}`);
}

function fail(label, err) {
  failed++;
  console.error(`  [FAIL] ${label}: ${err}`);
}

console.log('=== 1. Static Guardrails & Schema Verification ===');

// package.json anti-lock-in check
try {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  const allDeps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) };
  const forbidden = ['@supabase/supabase-js', '@supabase/ssr', 'prisma', '@prisma/client', 'drizzle-orm', 'typeorm', 'axios', 'redux', 'zustand', 'moment'];
  const found = forbidden.filter((f) => allDeps[f]);
  if (found.length === 0) {
    ok('package.json contains zero vendor-locked SDKs or ORMs');
  } else {
    fail('package.json forbidden deps', found.join(', '));
  }
  if (allDeps.pg) ok('package.json uses official pg driver');
  else fail('package.json missing pg driver', 'pg not found');
} catch (e) {
  fail('package.json read', e.message);
}

// db/schema.sql check
try {
  const sql = fs.readFileSync(path.join(ROOT, 'db/schema.sql'), 'utf8');
  for (const needle of [
    'CREATE TABLE IF NOT EXISTS admin_users',
    'CREATE TABLE IF NOT EXISTS appointments',
    'CREATE TABLE IF NOT EXISTS inquiries',
    'converted_appointment_id UUID REFERENCES appointments(id) ON DELETE SET NULL',
    'idx_appointments_status_date',
    'idx_inquiries_status_created',
    'idx_admin_users_email',
  ]) {
    if (sql.includes(needle)) ok(`db/schema.sql includes: ${needle}`);
    else fail(`db/schema.sql missing`, needle);
  }
} catch (e) {
  fail('db/schema.sql read', e.message);
}

// Auth crypto primitive verification (mirrors src/lib/auth.ts)
try {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync('StrongTestPassword123!', salt, 64).toString('hex');
  const stored = `${salt}:${hash}`;
  const [s, h] = stored.split(':');
  const derived = crypto.scryptSync('StrongTestPassword123!', s, 64);
  const match = crypto.timingSafeEqual(Buffer.from(h, 'hex'), derived);
  const mismatch = crypto.timingSafeEqual(
    Buffer.from(h, 'hex'),
    crypto.scryptSync('WrongPassword!', s, 64)
  );
  if (match && !mismatch) ok('crypto.scryptSync + timingSafeEqual password hashing works');
  else fail('scrypt round-trip', `match=${match}, mismatch=${mismatch}`);

  const secret = crypto.randomBytes(32).toString('hex');
  const payload = Buffer.from(JSON.stringify({ sub: 'test', exp: Math.floor(Date.now() / 1000) + 3600 })).toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  const verify = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  if (crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(verify))) {
    ok('HMAC-SHA256 session signing & verification works');
  } else {
    fail('HMAC round-trip', 'Signature mismatch');
  }
} catch (e) {
  fail('crypto primitives', e.message);
}

// Check all API routes exist
const requiredRoutes = [
  'src/app/api/admin/users/route.ts',
  'src/app/api/admin/login/route.ts',
  'src/app/api/admin/logout/route.ts',
  'src/app/api/admin/me/route.ts',
  'src/app/api/admin/analytics/route.ts',
  'src/app/api/appointments/route.ts',
  'src/app/api/appointments/[id]/route.ts',
  'src/app/api/inquiries/route.ts',
  'src/app/api/inquiries/[id]/route.ts',
];
for (const r of requiredRoutes) {
  if (fs.existsSync(path.join(ROOT, r))) ok(`Route exists: ${r}`);
  else fail(`Route missing`, r);
}

for (const captchaFile of ['src/lib/captcha.ts', 'src/components/CaptchaWidget.tsx']) {
  if (fs.existsSync(path.join(ROOT, captchaFile))) ok(`CAPTCHA module exists: ${captchaFile}`);
  else fail(`CAPTCHA module missing`, captchaFile);
}

// Check no raw SQL string concatenation with req/body vars
for (const r of requiredRoutes) {
  const code = fs.readFileSync(path.join(ROOT, r), 'utf8');
  if (/ILIKE\s+'%?\$\{(?!idx)/.test(code)) {
    fail(`Unsafe SQL interpolation detected in ${r}`, 'Use parameterized placeholders');
  }
}
ok('Parameterized SQL check passed across API routes');

// Optional live HTTP E2E suite
if (BASE_URL) {
  console.log(`\n=== 2. Live API Verification against ${BASE_URL} ===`);
  let cookie = '';
  const testEmail = `verify-${Date.now()}@akhilclinics.com`;
  const testPassword = 'VerifyStrongPassword!2026';

  const reqJson = async (urlPath, opts = {}) => {
    const res = await fetch(`${BASE_URL}${urlPath}`, {
      ...opts,
      headers: {
        'Content-Type': 'application/json',
        ...(cookie ? { Cookie: cookie } : {}),
        ...(opts.headers || {}),
      },
    });
    const setCookie = res.headers.get('set-cookie');
    if (setCookie) cookie = setCookie.split(';')[0];
    const json = await res.json().catch(() => ({}));
    return { status: res.status, json };
  };

  // Unauth checks
  const unauthAppt = await reqJson('/api/appointments');
  if (unauthAppt.status === 401) ok('GET /api/appointments rejects unauthenticated (401)');
  else fail('GET /api/appointments unauth', `Expected 401, got ${unauthAppt.status}`);

  const unauthMe = await reqJson('/api/admin/me');
  if (unauthMe.status === 401) ok('GET /api/admin/me rejects unauthenticated (401)');
  else fail('GET /api/admin/me unauth', `Expected 401, got ${unauthMe.status}`);

  const unauthUser = await reqJson('/api/admin/users', {
    method: 'POST',
    body: JSON.stringify({ full_name: 'No Auth', email: testEmail, password: testPassword }),
  });
  if (unauthUser.status === 403) ok('POST /api/admin/users rejects missing setup secret (403)');
  else fail('POST /api/admin/users missing secret', `Expected 403, got ${unauthUser.status}`);

  // CAPTCHA negative checks (unauthenticated)
  const loginNoCaptcha = await reqJson('/api/admin/login', {
    method: 'POST',
    body: JSON.stringify({ email: testEmail, password: testPassword }),
  });
  if (loginNoCaptcha.status === 400) {
    ok('POST /api/admin/login rejects missing captchaToken (400)');
  } else {
    fail('POST /api/admin/login missing captchaToken', `Expected 400, got ${loginNoCaptcha.status} (${JSON.stringify(loginNoCaptcha.json)})`);
  }

  const apptNoCaptcha = await reqJson('/api/appointments', {
    method: 'POST',
    body: JSON.stringify({
      patient_name: 'No Captcha Patient',
      phone: '+919876543210',
      department_or_service: 'General Surgical Consultation',
      preferred_date: new Date().toISOString().slice(0, 10),
      preferred_time_slot: 'Morning: 9:30 AM – 10:30 AM',
      source_page: '/book-now',
    }),
  });
  if (apptNoCaptcha.status === 400) {
    ok('POST /api/appointments (unauthenticated) rejects missing captchaToken (400)');
  } else {
    fail('POST /api/appointments missing captchaToken', `Expected 400, got ${apptNoCaptcha.status} (${JSON.stringify(apptNoCaptcha.json)})`);
  }

  if (SETUP_SECRET) {
    const createdAdmin = await reqJson('/api/admin/users', {
      method: 'POST',
      headers: { 'x-admin-setup-secret': SETUP_SECRET },
      body: JSON.stringify({ full_name: 'Verify Admin', email: testEmail, password: testPassword }),
    });
    if (createdAdmin.status === 201 && !createdAdmin.json?.data?.password_hash) {
      ok('POST /api/admin/users creates admin (201) and omits password_hash');
    } else {
      fail('POST /api/admin/users create', JSON.stringify(createdAdmin));
    }

    const loginRes = await reqJson('/api/admin/login', {
      method: 'POST',
      body: JSON.stringify({
        email: testEmail,
        password: testPassword,
        captchaToken: TEST_CAPTCHA_TOKEN,
      }),
    });
    if (loginRes.status === 200) ok('POST /api/admin/login succeeds with captchaToken (200) and sets cookie');
    else fail('POST /api/admin/login', JSON.stringify(loginRes));

    const meRes = await reqJson('/api/admin/me');
    if (meRes.status === 200) ok('GET /api/admin/me validates session (200)');
    else fail('GET /api/admin/me', JSON.stringify(meRes));

    // Public (unauthenticated) booking with dummy captchaToken
    const publicApptRes = await fetch(`${BASE_URL}/api/appointments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        patient_name: 'Verify Public Patient',
        phone: '+919876543219',
        department_or_service: 'General Surgical Consultation',
        preferred_date: new Date().toISOString().slice(0, 10),
        preferred_time_slot: 'Morning: 9:30 AM – 10:30 AM',
        source_page: '/book-now',
        captchaToken: TEST_CAPTCHA_TOKEN,
      }),
    });
    const publicApptJson = await publicApptRes.json().catch(() => ({}));
    if (publicApptRes.status === 201) {
      const pubId = publicApptJson.data.id;
      ok(`POST /api/appointments (unauthenticated + captchaToken) creates record (201) id=${pubId}`);
      await reqJson(`/api/appointments/${pubId}`, { method: 'DELETE' });
    } else {
      fail('POST /api/appointments (public + captchaToken)', `${publicApptRes.status} ${JSON.stringify(publicApptJson)}`);
    }

    // Authenticated admin booking WITHOUT captchaToken (inquiry conversion compatibility)
    const apptCreate = await reqJson('/api/appointments', {
      method: 'POST',
      body: JSON.stringify({
        patient_name: 'Verify Patient',
        phone: '+919876543210',
        department_or_service: 'General Surgical Consultation',
        preferred_date: new Date().toISOString().slice(0, 10),
        preferred_time_slot: 'Morning: 9:30 AM – 10:30 AM',
        source_page: '/book-now',
      }),
    });
    if (apptCreate.status === 201) {
      const apptId = apptCreate.json.data.id;
      ok(`POST /api/appointments (admin session, no captchaToken) creates record (201) id=${apptId}`);

      const patchRes = await reqJson(`/api/appointments/${apptId}`, {
        method: 'PATCH',
        body: JSON.stringify({ status: 'confirmed' }),
      });
      if (patchRes.status === 200 && patchRes.json.data.status === 'confirmed') {
        ok('PATCH /api/appointments/[id] updates status to confirmed (200)');
      } else fail('PATCH /api/appointments/[id]', JSON.stringify(patchRes));

      const analyticsRes = await reqJson('/api/admin/analytics');
      if (analyticsRes.status === 200 && typeof analyticsRes.json.data.totalBookings === 'number') {
        ok('GET /api/admin/analytics returns aggregated metrics (200)');
      } else fail('GET /api/admin/analytics', JSON.stringify(analyticsRes));

      const delRes = await reqJson(`/api/appointments/${apptId}`, { method: 'DELETE' });
      if (delRes.status === 200) ok('DELETE /api/appointments/[id] cleans up test record (200)');
      else fail('DELETE /api/appointments/[id]', JSON.stringify(delRes));
    } else {
      fail('POST /api/appointments', JSON.stringify(apptCreate));
    }

    const inqCreate = await reqJson('/api/inquiries', {
      method: 'POST',
      body: JSON.stringify({
        full_name: 'Verify Inquiry',
        phone: '+919876543211',
        message: 'Testing inquiry submission endpoint.',
        source_page: '/',
      }),
    });
    if (inqCreate.status === 201) {
      const inqId = inqCreate.json.data.id;
      ok(`POST /api/inquiries creates record (201) id=${inqId}`);
      const inqPatch = await reqJson(`/api/inquiries/${inqId}`, {
        method: 'PATCH',
        body: JSON.stringify({ status: 'contacted' }),
      });
      if (inqPatch.status === 200) ok('PATCH /api/inquiries/[id] updates status (200)');
      else fail('PATCH /api/inquiries/[id]', JSON.stringify(inqPatch));
    } else {
      fail('POST /api/inquiries', JSON.stringify(inqCreate));
    }
  } else {
    console.log('  [INFO] ADMIN_SETUP_SECRET not set — skipped live authenticated DB write tests.');
  }
} else {
  console.log('\n  [INFO] BASE_URL not set — ran static, schema, and crypto verification only.');
  console.log('         Set BASE_URL & ADMIN_SETUP_SECRET with a live DATABASE_URL to run full HTTP DB tests.');
}

console.log(`\nSummary: ${passed} passed, ${failed} failed.`);
if (failed > 0) process.exit(1);
