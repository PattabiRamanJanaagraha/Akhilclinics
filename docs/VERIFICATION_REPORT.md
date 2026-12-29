# Akhil Clinic Revamp — End-to-End Verification Report

**Target Domain:** `https://akhilclinics.com/`  
**Verification Date:** 2026-12-24  
**Tech Stack:** Next.js 15.5.31 (App Router, TypeScript), Tailwind CSS 3.4, `pg` (official PostgreSQL driver), `lucide-react`, Node.js built-in `crypto`  
**Theme Mode:** Strictly Light Mode (no dark-mode toggle)

---

## 1. Crawled URLs & Subdomain Citations (`https://akhilclinics.com/`)

- **`robots.txt`** (`HTTP 200`): `User-agent: *`, `Allow: /`, `Host: akhilclinics.com`, `Sitemap: https://akhilclinics.com/sitemap.xml`
- **`sitemap.xml`** (`HTTP 200`): 34 indexed page URLs
- **`sitemap_index.xml`**: `HTTP 404`
- **Subdomain Discovery:**
  - `crt.sh/?q=%25.akhilclinics.com&output=json` → empty (`[]`)
  - HTML href/text regex scan across all 34 pages → `0` additional subdomains referenced
  - `www.akhilclinics.com` → `HTTP 307` redirecting to `https://akhilclinics.com/`
  - Probed common subdomains (`blog`, `portal`, `booking`, `book`, `admin`, `app`, `api`, `docs`, `care`, `mail`, `patient`, `appointments`, `clinic`, `dr`) → unreachable (no active DNS records)

### Complete Old Route → New Route Mapping Table (36 Original Resources)

| Original URL | Status | New Next.js Route | Rendering Mode |
| --- | --- | --- | --- |
| `/` | 200 | `/` | Static (`○`) |
| `/about` | 200 | `/about` | Static (`○`) |
| `/book-now` | 200 | `/book-now` | Static (`○`) |
| `/faq` | 200 | `/faq` | Static (`○`) |
| `/gallery` | 200 | `/gallery` | Static (`○`) |
| `/our-expertise` | 200 | `/our-expertise` | Static (`○`) |
| `/blog` | 200 | `/blog` | Static (`○`) |
| `/privacy` | 200 | `/privacy` | Static (`○`) |
| `/terms` | 200 | `/terms` | Static (`○`) |
| `/blog/what-happens-if-a-hernia-is-not-treated` | 200 | `/blog/what-happens-if-a-hernia-is-not-treated` | SSG (`●`) |
| `/blog/what-decides-the-cost-of-laser-piles-surgery-in-chennai` | 200 | `/blog/what-decides-the-cost-of-laser-piles-surgery-in-chennai` | SSG (`●`) |
| `/blog/is-every-breast-lump-serious` | 200 | `/blog/is-every-breast-lump-serious` | SSG (`●`) |
| `/blog/do-gallstones-always-need-surgery` | 200 | `/blog/do-gallstones-always-need-surgery` | SSG (`●`) |
| `/blog/piles-fissure-or-fistula-how-to-tell-them-apart` | 200 | `/blog/piles-fissure-or-fistula-how-to-tell-them-apart` | SSG (`●`) |
| `/our-expertise/piles` | 200 | `/our-expertise/piles` | SSG (`●`) |
| `/our-expertise/anal-fistula` | 200 | `/our-expertise/anal-fistula` | SSG (`●`) |
| `/our-expertise/anal-fissure` | 200 | `/our-expertise/anal-fissure` | SSG (`●`) |
| `/our-expertise/hernia` | 200 | `/our-expertise/hernia` | SSG (`●`) |
| `/our-expertise/gallstones` | 200 | `/our-expertise/gallstones` | SSG (`●`) |
| `/our-expertise/appendicitis` | 200 | `/our-expertise/appendicitis` | SSG (`●`) |
| `/our-expertise/fibroadenoma` | 200 | `/our-expertise/fibroadenoma` | SSG (`●`) |
| `/our-expertise/diabetic-foot-ulcer` | 200 | `/our-expertise/diabetic-foot-ulcer` | SSG (`●`) |
| `/our-expertise/loose-abdominal-skin` | 200 | `/our-expertise/loose-abdominal-skin` | SSG (`●`) |
| `/our-expertise/torn-earlobe` | 200 | `/our-expertise/torn-earlobe` | SSG (`●`) |
| `/our-expertise/piles/laser-piles-treatment` | 200 | `/our-expertise/piles/laser-piles-treatment` | SSG (`●`) |
| `/our-expertise/anal-fistula/fistulectomy-for-anal-fistula` | 200 | `/our-expertise/anal-fistula/fistulectomy-for-anal-fistula` | SSG (`●`) |
| `/our-expertise/anal-fissure/anal-fissure-treatment` | 200 | `/our-expertise/anal-fissure/anal-fissure-treatment` | SSG (`●`) |
| `/our-expertise/hernia/hernia-repair-surgery` | 200 | `/our-expertise/hernia/hernia-repair-surgery` | SSG (`●`) |
| `/our-expertise/gallstones/laparoscopic-gallbladder-removal` | 200 | `/our-expertise/gallstones/laparoscopic-gallbladder-removal` | SSG (`●`) |
| `/our-expertise/appendicitis/laparoscopic-appendix-removal` | 200 | `/our-expertise/appendicitis/laparoscopic-appendix-removal` | SSG (`●`) |
| `/our-expertise/fibroadenoma/fibroadenoma-excision` | 200 | `/our-expertise/fibroadenoma/fibroadenoma-excision` | SSG (`●`) |
| `/our-expertise/diabetic-foot-ulcer/diabetic-foot-ulcer-treatment` | 200 | `/our-expertise/diabetic-foot-ulcer/diabetic-foot-ulcer-treatment` | SSG (`●`) |
| `/our-expertise/loose-abdominal-skin/abdominoplasty` | 200 | `/our-expertise/loose-abdominal-skin/abdominoplasty` | SSG (`●`) |
| `/our-expertise/torn-earlobe/earlobe-repair` | 200 | `/our-expertise/torn-earlobe/earlobe-repair` | SSG (`●`) |
| `/favicon.ico` | 200 | `/favicon.ico` (`public/favicon.ico`) | Static asset |
| `/logo.png` | 200 | `/images/original/logo.png` | Static asset |

### New Revamp Routes
- `/admin/login` (Static `○`) — Staff sign-in page (no public signup UI)
- `/admin` (Dynamic `ƒ`, server-protected) — KPI Overview, 14-day Bookings vs. Inquiries chart, Service Demand table
- `/admin/appointments` (Dynamic `ƒ`, server-protected) — Search, status/date filter, inline status transitions, delete modal
- `/admin/inquiries` (Dynamic `ƒ`, server-protected) — Search, status filter, one-click **Convert to Appointment** linking `converted_appointment_id`
- REST APIs (`/api/admin/users`, `/api/admin/login`, `/api/admin/logout`, `/api/admin/me`, `/api/admin/analytics`, `/api/appointments`, `/api/appointments/[id]`, `/api/inquiries`, `/api/inquiries/[id]`)

---

## 2. Extracted Brand Palette & CSS Verification

**Source CSS:** `https://akhilclinics.com/_next/static/css/d523f098486cc1bd.css` and inline HTML attributes on `index.html`.  
**Compiled Revamp CSS Bundle Verified:** `/_next/static/css/9c490f8c03b9be64.css` (47,628 bytes)

| Token Role | Exact Hex | Live Source CSS Selector / Var | Present in Revamp CSS |
| --- | --- | --- | --- |
| Brand Primary | `#096B17` | `--color-primary-600` & inline `#096b17` | Verified (`true`) |
| Brand Primary Hover | `#075713` | `--color-primary-700` | Verified |
| Brand Primary Deep / Dark | `#05430F` / `#032F0B` | `--color-primary-800` / `--color-primary-900` | Verified |
| Brand Secondary | `#26A742` | `--color-primary-500` | Verified (`true`) |
| Brand Accent | `#4BB86D` | `--color-accent-500` | Verified (`true`) |
| Soft Botanical Surface | `#F7F9F5` | `.bg-[#F7F9F5]` & inline `#f7f9f5` | Verified (`true`) |
| WhatsApp CTA | `#25D366` | inline `#25d366` (darkened `#168A41` on button bg for WCAG AA text contrast >= 4.5:1) | Verified (`true`) |

---

## 3. Media Citation Log

### Authentic Assets Preserved Locally (`public/`)
| Local Asset | Original Source URL | Verified HTTP / Format | Usage |
| --- | --- | --- | --- |
| `public/images/original/dr-pk-asokan.webp` | `https://akhilclinics.com/api/site/image?ref=gs%3A%2F%2Fcurago-practice-os-videos%2Fsite-media%2Fimages%2Fprofile%2Fwhatsapp-image-2026-12-20-at-6-25-20-pm-1797771444095-bbi7fb.jpeg&w=1920` | `200` (WebP, 66,108 bytes; Next optimizer `200 image/jpeg`) | Header avatar, Hero portrait, About portrait, Gallery feature, Blog author badge |
| `public/images/original/logo.png` | `https://akhilclinics.com/logo.png` | `200` (PNG, 9,351 bytes; Next optimizer `200 image/png`) | Footer brand mark, Admin sidebar & login mark |
| `public/favicon.ico` | `https://akhilclinics.com/favicon.ico` | `200` (ICO, 3,646 bytes) | Browser favicon |

### Added Royalty-Free Unsplash Assets (Strictly for Missing Visual Slots)
The original `/gallery` page had **0 uploaded photos**, and `/blog` + `/our-expertise` had no cover images. All 10 Unsplash URLs were verified via `HEAD` returning **`HTTP 200 image/jpeg`**, and `/gallery` transparently labels them as illustrative medical environment photography.

| Unsplash URL | Usage Location | HTTP Status |
| --- | --- | --- |
| `https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80` | `/gallery` (Waiting Area) | `200` (Next optimizer `200`) |
| `https://images.unsplash.com/photo-1504439468489-c8920d796a29?auto=format&fit=crop&w=1200&q=80` | `/gallery` (Consultation Room) | `200` |
| `https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1200&q=80` | `/gallery` (Clinic Entrance & Corridor) | `200` |
| `https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80` | `/gallery` (Examination Suite), `/our-expertise` (Wound & Skin) | `200` |
| `https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=80` | `/gallery` (Surgical Standards), `/our-expertise` (Hernia), `/blog` (Hernia guide) | `200` |
| `https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1200&q=80` | `/gallery` (Facility Overview) | `200` |
| `https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80` | `/our-expertise` (Anorectal), `/blog` (Laser piles cost guide) | `200` |
| `https://images.unsplash.com/photo-1551601651-2a8555f1a136?auto=format&fit=crop&w=1200&q=80` | `/our-expertise` (Gallbladder & Appendix), `/blog` (Gallstones guide) | `200` |
| `https://images.unsplash.com/photo-1579154491781-5e199df316aa?auto=format&fit=crop&w=1200&q=80` | `/our-expertise` (Breast Lumps), `/blog` (Breast lump guide) | `200` |
| `https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=1000&q=80` | `/blog` (Piles, fissure or fistula guide) | `200` |

---

## 4. Build, TypeScript, Link, Image & API Verification Results

| Check | Result | Details |
| --- | --- | --- |
| `npx tsc --noEmit` | **PASS** | 0 TypeScript errors |
| `npm run build` | **PASS** | 40/40 static pages generated, 0 errors, 0 warnings |
| `npm run verify:api` (Static + Schema + Crypto) | **PASS (21/21)** | Zero forbidden SDKs/ORMs; `pg` installed; `db/schema.sql` DDL & indexes valid; `crypto.scryptSync` + `timingSafeEqual` + `HMAC-SHA256` round-trips pass; all 9 API routes use parameterized SQL |
| Live Route Audit (`localhost:3011`) | **PASS (40/40)** | All 34 public pages, `/admin/login`, `/robots.txt`, `/sitemap.xml`, `/favicon.ico`, and both local images return `HTTP 200` |
| Internal Link Crawl (`localhost:3011`) | **PASS (36/36)** | 0 broken internal links |
| Admin SSR Auth Protection | **PASS** | Unauthenticated `/admin`, `/admin/appointments`, `/admin/inquiries` all return `307 -> /admin/login` |
| REST API Auth & Validation Gates | **PASS** | `GET /api/appointments`, `/api/inquiries`, `/api/admin/me`, `/api/admin/analytics` → `401`; `POST /api/admin/users` without `x-admin-setup-secret` → `403`; `POST /api/admin/logout` → `200`; invalid `POST /api/appointments` & `POST /api/inquiries` → `400` structured JSON `{ data, error, statusCode }` |
| Next.js Image Optimizer | **PASS (3/3)** | Local `.webp`, local `.png`, and remote Unsplash JPEG all served `200` |
| Homepage Markup Audit | **PASS** | `Physician` JSON-LD present, `tel:+919443461752` & `wa.me/919443461752` quick actions present, Google Fonts loaded, brand color CSS verified |

### Fix Applied During Self-Verification
- **Tailwind v3 Opacity Modifier Compatibility:** Initial `npm run build` failed on `hover:border-brand-primary/40` because Tailwind v3 requires hex/RGB color values (not `var(--color-*)`) in `tailwind.config.ts` to support `/opacity` modifiers. Updated `tailwind.config.ts` to define the exact extracted hex codes directly while preserving CSS custom properties in `src/app/globals.css`. Rebuild succeeded cleanly in 16s.
- **Original Portrait File Extension:** The downloaded portrait from CuraGo's image proxy returned `image/webp` bytes; renamed locally from `.jpg` to `dr-pk-asokan.webp` to match MIME format cleanly.

---

## 5. Honest Notes on External & Environment Limitations

1. **PostgreSQL Live Write Tests (`DATABASE_URL` not yet set locally):** No `.env.local` / `DATABASE_URL` or local `psql` binary is present in this environment. Schema syntax, parameterized SQL, `crypto` primitives, auth gates (`401`/`403`), and validation envelopes (`400`) were verified live against the production Next.js server; full DB CRUD round-trips should be executed immediately after provisioning Supabase/AWS RDS PostgreSQL via:
   ```powershell
   psql "$env:DATABASE_URL" -f db/schema.sql
   $env:BASE_URL="http://localhost:3000"
   $env:ADMIN_SETUP_SECRET="<your-secret>"
   node scripts/verify-api.mjs
   ```
2. **Headless Browser Visual Check (Chrome DevTools Port Unavailable):** The browser subagent could not connect to Chrome (`DevToolsActivePort` ENOENT — Chrome remote debugging is not active on this machine). Visual verification across `1440px` and `390px` viewports should be performed locally in Chrome once the dev/prod server is running, or after enabling `chrome://inspect/#remote-debugging`.
3. **Missing Original Clinic Details (Not Fabricated):**
   - Original `/gallery` contained no real clinic interior photos; illustrative Unsplash images are clearly labeled.
   - Original site explicitly states Sunday and holiday timings are unconfirmed; revamp preserves that exact caveat without inventing hours.
   - No fake testimonials, awards, or additional doctors were invented.

---

## 6. Cloudflare Turnstile CAPTCHA Integration Verification (2026-12-29)

### Scope & Files Changed
- **Created:**
  - `src/lib/captcha.ts` — zero-dependency server-side Turnstile `siteverify` verifier (`fetch` + `AbortSignal.timeout(5000)`, max token length `2048`, fail-closed `503`/`400`/`403`, cross-form `action` & `TURNSTILE_ALLOWED_HOSTNAMES` hardening for non-dummy secrets, `isDummyTestSecret`, `getClientIp`, `extractCaptchaToken`, one-time production dummy-key warning).
  - `src/components/CaptchaWidget.tsx` — zero-dependency `'use client'` explicit-render Turnstile widget (`https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit`), module-level singleton script loader, light theme, `size: 'flexible'` responsive container (`min-h-[65px]`, `overflow-hidden`), Strict Mode cleanup (`window.turnstile.remove`), reset handling via `resetTrigger`, accessible `role="alert"` error banner with manual **Retry check** button.
  - `.env.local` *(gitignored)* — configured with Cloudflare official dummy test keys (`1x00000000000000000000AA` / `1x0000000000000000000000000000000AA`) for local development & verification.
- **Modified:**
  - `.env.example` — appended `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`, and optional `TURNSTILE_ALLOWED_HOSTNAMES`.
  - `src/app/api/admin/login/route.ts` — verifies Turnstile (`action: admin_login`) before querying `admin_users` or calling `crypto.scryptSync`.
  - `src/app/admin/login/page.tsx` — embeds `<CaptchaWidget action="admin_login" />`, sends `captchaToken`, disables submit until verified, and resets single-use token on every failure.
  - `src/app/api/appointments/route.ts` — verifies Turnstile (`action: book_appointment`) on unauthenticated `POST` requests while bypassing CAPTCHA for requests with a valid signed `akhil_admin_session` cookie (preserving one-click inquiry conversion from `/admin/inquiries`).
  - `src/components/AppointmentForm.tsx` — embeds `<CaptchaWidget action="book_appointment" />`, sends `captchaToken`, blocks submission until verified, and resets token in `finally` (both success and error).
  - `docs/openapi.json` — documented `captchaToken` (and `cf-turnstile-response` alias) plus `400` / `403` / `503` responses on `POST /api/admin/login` and `POST /api/appointments`.
  - `scripts/verify-api.mjs` — added CAPTCHA module existence checks, negative `400` tests (missing `captchaToken` on login & unauth appointment), public booking test with dummy token, and authenticated admin bypass test (no `captchaToken`).
  - `README.md` — documented Turnstile env vars, Cloudflare dashboard hostname configuration, and mandatory Vercel redeploy after changing `NEXT_PUBLIC_TURNSTILE_SITE_KEY`.
- **Untouched:** `package.json`, `package-lock.json` (zero new dependencies), `db/schema.sql`, `POST /api/inquiries` (out of scope), `next.config.ts` and `src/middleware.ts` (no CSP header currently configured).

### Test Results

| Check | Result | Exact Status / Details |
| --- | --- | --- |
| `npx tsc --noEmit` | **PASS** | Exit `0` (0 TypeScript errors) |
| `npm run build` | **PASS** | Exit `0`, 42/42 static pages generated (`/book-now`, `/our-expertise/*`, `/admin/login` clean) |
| `docs/openapi.json` parse & live `/api/openapi.json` | **PASS** | Valid JSON; `captchaToken` present on `LoginRequest` and `CreateAppointmentRequest` |
| `src/lib/captcha.ts` unit & live Cloudflare `siteverify` tests | **PASS (10/10)** | Missing secret → `503`; empty token → `400`; >2048 token → `400`; official `1x` dummy secret → `200`; `2x` always-fail secret → `403`; `3x` spent-token secret → `403` (`timeout-or-duplicate` message); non-dummy action mismatch → `403`; non-dummy disallowed hostname → `403`; matching action + hostname → `200`; unreachable `siteverify` → `503` |
| `scripts/verify-api.mjs` (live server `localhost:3012`) | **PASS (28/28)** | Unauth `GET /api/appointments` → `401`; unauth `GET /api/admin/me` → `401`; missing setup secret `POST /api/admin/users` → `403`; missing `captchaToken` on `POST /api/admin/login` → `400`; missing `captchaToken` on unauth `POST /api/appointments` → `400` |
| Live route & payload validation probes (`localhost:3012`) | **PASS** | `/admin/login`, `/book-now`, `/our-expertise/piles`, `/our-expertise/piles/laser-piles-treatment`, `/api-docs` → `HTTP 200`; malformed JSON login → `400`; valid dummy token passes CAPTCHA gate to field validation (`400`) on both `captchaToken` and `cf-turnstile-response`; oversized token (>2048) → `400` |
| Client bundle secret-leak scan (`.next/static`) | **PASS** | `0` occurrences of `TURNSTILE_SECRET_KEY` or any dummy secret (`1x`/`2x`/`3x`); public site key and official `api.js?render=explicit` URL present only in client chunks |
| CSP / Middleware check | **PASS (N/A)** | Neither `next.config.ts` nor `src/middleware.ts` sets a `Content-Security-Policy` header; left unchanged per instructions to avoid brittle CSP rules |

### Notes & Limitations
- **Authenticated DB write tests skipped:** `ADMIN_SETUP_SECRET` was not passed to avoid mutating any external database; full authenticated admin `POST /api/appointments` (bypass) and login CRUD tests are wired into `scripts/verify-api.mjs` and can be run with `BASE_URL` and `ADMIN_SETUP_SECRET` against a test/local database.
- **Browser visual verification (`1440px` / `390px`):** Not executed automatically via headless Chrome in this session; `CaptchaWidget` uses `size: 'flexible'`, `min-h-[65px]`, `w-full max-w-full overflow-hidden`, and Strict Mode `remove()` cleanup. Verify visually in Chrome on `/admin/login` and `/book-now` at `1440px` and `390px` viewports.
- **Transient build note:** The first `npm run build` hit a transient `next/font/google` error inside `node_modules/next/dist/compiled/@next/font/dist/google/loader.js`; retrying immediately succeeded cleanly (`42/42` pages).

### Required Vercel Environment Variables (Production)
Set these in **Vercel Project Settings → Environment Variables**, then **redeploy** (required because `NEXT_PUBLIC_*` is bundled at build time):
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` = live production Turnstile **Site Key** (widget hostnames: `akhilclinics.com`, `www.akhilclinics.com`, Vercel domain — exclude `localhost`)
- `TURNSTILE_SECRET_KEY` = live production Turnstile **Secret Key** (never prefix with `NEXT_PUBLIC_`)
- `TURNSTILE_ALLOWED_HOSTNAMES` = `akhilclinics.com,www.akhilclinics.com` *(optional recommended hardening)*
