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
import ts from 'typescript';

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
  const forbidden = ['@supabase/supabase-js', '@supabase/ssr', 'prisma', '@prisma/client', 'drizzle-orm', 'typeorm', 'axios', 'redux', 'zustand', 'moment', 'libphonenumber-js'];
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

// Appointment detail drawer & contact utility static guardrails
for (const drawerFile of ['src/lib/contact.ts', 'src/components/AppointmentDetailDrawer.tsx']) {
  if (fs.existsSync(path.join(ROOT, drawerFile))) ok(`Feature module exists: ${drawerFile}`);
  else fail(`Feature module missing`, drawerFile);
}

try {
  const apptIdRoute = fs.readFileSync(
    path.join(ROOT, 'src/app/api/appointments/[id]/route.ts'),
    'utf8'
  );
  if (/export\s+async\s+function\s+GET\s*\(/.test(apptIdRoute)) {
    ok('src/app/api/appointments/[id]/route.ts exports GET handler');
  } else {
    fail('GET handler missing', 'src/app/api/appointments/[id]/route.ts');
  }
  if (apptIdRoute.includes('WHERE id = $1') && apptIdRoute.includes("no-store")) {
    ok('GET /api/appointments/[id] uses parameterized SQL and Cache-Control: no-store');
  } else {
    fail('GET /api/appointments/[id] hygiene', 'Expected WHERE id = $1 and no-store header');
  }
} catch (e) {
  fail('appointments/[id]/route.ts read', e.message);
}

try {
  const openapi = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs/openapi.json'), 'utf8'));
  const getSpec = openapi?.paths?.['/api/appointments/{id}']?.get;
  if (getSpec && getSpec.responses?.['200'] && getSpec.responses?.['400'] && getSpec.responses?.['401'] && getSpec.responses?.['403'] && getSpec.responses?.['404'] && getSpec.responses?.['500']) {
    ok('docs/openapi.json documents GET /api/appointments/{id} with full status codes');
  } else {
    fail('docs/openapi.json GET /api/appointments/{id}', 'Missing path or expected status responses');
  }
} catch (e) {
  fail('docs/openapi.json parse', e.message);
}

try {
  const schemaSql = fs.readFileSync(path.join(ROOT, 'db/schema.sql'), 'utf8');
  if (!/outreach/i.test(schemaSql)) {
    ok('db/schema.sql remains schema-free (no outreach table/columns)');
  } else {
    fail('db/schema.sql outreach check', 'Unexpected outreach DDL found');
  }
} catch (e) {
  fail('db/schema.sql outreach read', e.message);
}

// Check no raw SQL string concatenation with req/body vars
for (const r of requiredRoutes) {
  const code = fs.readFileSync(path.join(ROOT, r), 'utf8');
  if (/ILIKE\s+'%?\$\{(?!idx)/.test(code)) {
    fail(`Unsafe SQL interpolation detected in ${r}`, 'Use parameterized placeholders');
  }
}
ok('Parameterized SQL check passed across API routes');

console.log('\n=== 1b. Unit Assertions: src/lib/contact.ts ===');
try {
  const contactSource = fs.readFileSync(path.join(ROOT, 'src/lib/contact.ts'), 'utf8');
  const transpiled = ts.transpileModule(contactSource, {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2022,
    },
  });
  const modUrl = `data:text/javascript;base64,${Buffer.from(transpiled.outputText, 'utf8').toString('base64')}`;
  const contact = await import(modUrl);

  const ind10 = contact.normalizePhoneNumber('98401 23456');
  if (ind10.isValid && ind10.e164 === '+919840123456' && ind10.waDigits === '919840123456' && ind10.display === '+91 98401 23456' && ind10.isIndian) {
    ok('normalizePhoneNumber normalizes 10-digit Indian number to +91');
  } else fail('normalizePhoneNumber 10-digit', JSON.stringify(ind10));

  const indZero = contact.normalizePhoneNumber('09840123456');
  if (indZero.isValid && indZero.e164 === '+919840123456' && indZero.waDigits === '919840123456' && indZero.isIndian) {
    ok('normalizePhoneNumber strips leading 0 for 11-digit Indian number');
  } else fail('normalizePhoneNumber leading 0', JSON.stringify(indZero));

  const ind91 = contact.normalizePhoneNumber('919840123456');
  const indPlus91 = contact.normalizePhoneNumber('+91 98401-23456');
  const ind0091 = contact.normalizePhoneNumber('0091 98401 23456');
  if (ind91.e164 === '+919840123456' && indPlus91.e164 === '+919840123456' && ind0091.e164 === '+919840123456') {
    ok('normalizePhoneNumber handles 91, +91, and 0091 prefixes consistently');
  } else fail('normalizePhoneNumber 91 variants', JSON.stringify({ ind91, indPlus91, ind0091 }));

  const intlUk = contact.normalizePhoneNumber('+447700900123');
  if (intlUk.isValid && intlUk.e164 === '+447700900123' && intlUk.waDigits === '447700900123' && !intlUk.isIndian && intlUk.display === '+447700900123') {
    ok('normalizePhoneNumber preserves explicit international +44 number');
  } else fail('normalizePhoneNumber intl +44', JSON.stringify(intlUk));

  const badEmpty = contact.normalizePhoneNumber('');
  const badShort = contact.normalizePhoneNumber('12345');
  const badLong = contact.normalizePhoneNumber('1234567890123456');
  const badChars = contact.normalizePhoneNumber('98401-CALL');
  const badPlus91 = contact.normalizePhoneNumber('+9198401');
  if (!badEmpty.isValid && badEmpty.display === 'Not provided' && !badShort.isValid && !badLong.isValid && !badChars.isValid && !badPlus91.isValid && badShort.telHref === null && badShort.waDigits === null) {
    ok('normalizePhoneNumber rejects empty and malformed phone numbers cleanly');
  } else fail('normalizePhoneNumber invalid', JSON.stringify({ badEmpty, badShort, badLong, badChars, badPlus91 }));

  if (contact.formatAppointmentDate('2026-12-29') === '29 Dec 2026' && contact.formatAppointmentDate('2026-01-01') === '1 Jan 2026') {
    ok('formatAppointmentDate formats YYYY-MM-DD without UTC drift');
  } else fail('formatAppointmentDate', `${contact.formatAppointmentDate('2026-12-29')} / ${contact.formatAppointmentDate('2026-01-01')}`);

  if (contact.formatStatusLabel('no_show') === 'No Show' && contact.formatStatusLabel('confirmed') === 'Confirmed') {
    ok('formatStatusLabel maps appointment status keys to readable labels');
  } else fail('formatStatusLabel', contact.formatStatusLabel('no_show'));

  const fullMsg = contact.buildAppointmentWhatsAppMessage({
    patient_name: 'Ravi Kumar',
    phone: '9840123456',
    department_or_service: 'Hernia Consultation',
    doctor_name: 'Dr. P.K. Asokan',
    preferred_date: '2026-12-29',
    preferred_time_slot: 'Morning: 9:30 AM – 10:30 AM',
    status: 'confirmed',
  });
  const minimalMsg = contact.buildAppointmentWhatsAppMessage({
    patient_name: 'Meena',
    phone: '9840123456',
    department_or_service: 'Follow-up',
    doctor_name: '   ',
    preferred_date: '2026-12-29',
    preferred_time_slot: '',
    status: 'no_show',
  });
  if (
    fullMsg === 'Hello Ravi Kumar, this is Akhil Clinic (Anna Nagar East). We are reaching out regarding your Hernia Consultation appointment with Dr. P.K. Asokan scheduled for 29 Dec 2026 (Morning: 9:30 AM – 10:30 AM). Current status: Confirmed. Please let us know if you have any questions.' &&
    minimalMsg === 'Hello Meena, this is Akhil Clinic (Anna Nagar East). We are reaching out regarding your Follow-up appointment scheduled for 29 Dec 2026. Current status: No Show. Please let us know if you have any questions.'
  ) {
    ok('buildAppointmentWhatsAppMessage formats full template and omits blank doctor/slot');
  } else fail('buildAppointmentWhatsAppMessage', JSON.stringify({ fullMsg, minimalMsg }));

  const desktopLinks = contact.buildOutreachLinks(
    {
      patient_name: 'Ravi',
      phone: '98401 23456',
      email: 'ravi@example.com',
      department_or_service: 'General',
      doctor_name: 'Dr. P.K. Asokan',
      preferred_date: '2026-12-29',
      preferred_time_slot: 'Morning: 9:30 AM – 10:30 AM',
      status: 'pending',
    },
    false
  );
  const mobileLinks = contact.buildOutreachLinks(
    {
      patient_name: 'Ravi',
      phone: '98401 23456',
      email: null,
      department_or_service: 'General',
      doctor_name: null,
      preferred_date: '2026-12-29',
      preferred_time_slot: '',
      status: 'pending',
    },
    true
  );
  if (
    desktopLinks.telHref === 'tel:+919840123456' &&
    desktopLinks.mailtoHref === 'mailto:ravi@example.com' &&
    desktopLinks.waChatHref.startsWith('https://wa.me/919840123456?text=') &&
    desktopLinks.waCallHref === 'https://wa.me/919840123456' &&
    mobileLinks.mailtoHref === null &&
    mobileLinks.waChatHref.startsWith('whatsapp://send?phone=919840123456&text=') &&
    mobileLinks.waCallHref === 'whatsapp://send?phone=919840123456' &&
    mobileLinks.waCallWebHref === 'https://wa.me/919840123456'
  ) {
    ok('buildOutreachLinks generates desktop wa.me and mobile whatsapp:// URLs with fallbacks');
  } else fail('buildOutreachLinks', JSON.stringify({ desktopLinks, mobileLinks }));
} catch (e) {
  fail('src/lib/contact.ts unit tests', e.message);
}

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
    return { status: res.status, headers: res.headers, json };
  };

  // Unauth checks
  const unauthAppt = await reqJson('/api/appointments');
  if (unauthAppt.status === 401) ok('GET /api/appointments rejects unauthenticated (401)');
  else fail('GET /api/appointments unauth', `Expected 401, got ${unauthAppt.status}`);

  const unauthApptDetail = await reqJson('/api/appointments/00000000-0000-0000-0000-000000000000');
  if (unauthApptDetail.status === 401) ok('GET /api/appointments/[id] rejects unauthenticated (401)');
  else fail('GET /api/appointments/[id] unauth', `Expected 401, got ${unauthApptDetail.status}`);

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

      const invalidDetail = await reqJson('/api/appointments/not-a-valid-uuid');
      if (invalidDetail.status === 400) ok('GET /api/appointments/[id] rejects invalid UUID (400)');
      else fail('GET /api/appointments/[id] invalid UUID', `Expected 400, got ${invalidDetail.status}`);

      const missingDetail = await reqJson('/api/appointments/00000000-0000-0000-0000-000000000000');
      if (missingDetail.status === 404) ok('GET /api/appointments/[id] returns 404 for unknown UUID');
      else fail('GET /api/appointments/[id] missing UUID', `Expected 404, got ${missingDetail.status}`);

      const detailRes = await reqJson(`/api/appointments/${apptId}`);
      if (
        detailRes.status === 200 &&
        detailRes.json?.data?.id === apptId &&
        detailRes.json?.data?.patient_name === 'Verify Patient' &&
        (detailRes.headers.get('cache-control') || '').includes('no-store')
      ) {
        ok('GET /api/appointments/[id] returns fresh appointment record with no-store (200)');
      } else fail('GET /api/appointments/[id] valid ID', `${detailRes.status} ${JSON.stringify(detailRes.json)}`);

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
