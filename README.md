# Akhil Clinic — Healthcare Website, PostgreSQL API & Admin Console

Modern, light-mode healthcare web application for **Akhil Clinic** (Dr. P.K. Asokan, M.B.B.S., M.S. — General Surgery, TNMC Reg. No. 45565, Anna Nagar East, Chennai). Revamped from `https://akhilclinics.com/` into a statically generated Next.js App Router frontend backed by a portable, vendor-neutral PostgreSQL REST API and an authenticated `/admin` operations dashboard.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture & Project Structure](#architecture--project-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Database Setup & Portability](#database-setup--portability)
- [Available Scripts](#available-scripts)
- [API Reference](#api-reference)
- [Admin Dashboard & Provisioning](#admin-dashboard--provisioning)
- [Design System](#design-system)
- [Verification & Testing](#verification--testing)
- [Deployment (Vercel + PostgreSQL)](#deployment-vercel--postgresql)
- [Documentation](#documentation)
- [License & Content Ownership](#license--content-ownership)

---

## Features

- **34 Statically Generated Public Routes** (`○` Static / `●` SSG) matching the original `akhilclinics.com` sitemap:
  - Core pages: `/`, `/about`, `/our-expertise`, `/faq`, `/book-now`, `/gallery`, `/blog`, `/privacy`, `/terms`
  - 10 condition guides under `/our-expertise/[condition]`
  - 10 procedure guides under `/our-expertise/[condition]/[procedure]`
  - 5 evidence-informed patient education articles under `/blog/[slug]`
- **SEO & Local Healthcare Trust:** Dynamic `sitemap.xml`, `robots.txt`, OpenGraph metadata, and JSON-LD structured data (`Physician`, `MedicalClinic`, `FAQPage`, `Article`, `BreadcrumbList`), plus self-hosted `Plus Jakarta Sans` and `Inter` fonts via `next/font/local` (no runtime or build-time dependency on Google Fonts).
- **Patient Conversion Flows:** Public appointment booking (`/book-now`, condition/procedure pages) and callback inquiry forms capturing `source_page` attribution, client/server validation, inline errors, and reference ID confirmations.
- **Bot Protection (Cloudflare Turnstile):** Zero-dependency server-side `siteverify` integration protecting admin login and unauthenticated public booking submissions, while authenticated admin sessions bypass CAPTCHA for one-click inquiry conversion.
- **Sticky & Floating Quick Actions:** Sticky header navigation with the circular clinic logo mark (`logo.webp`), **Book Appointment** CTA, click-to-call (`tel:+919443461752`), WhatsApp quick-action triggers, and embedded Google Maps location card.
- **Authenticated Admin Dashboard (`/admin`):** Server-side session-protected console featuring KPI summary cards, 14-day Bookings vs. Inquiries chart, Service Demand breakdown, filterable Appointments manager with a slide-over detail drawer (`?appointment=<id>` URL sync, fresh `GET /api/appointments/[id]` loading, device-aware call/WhatsApp outreach actions with `+91`/international phone normalization, copyable fields, status/schedule/notes editing with unsaved-changes guards, and inline delete confirmation), and Inquiries manager with one-click **Convert to Appointment** linking.
- **Interactive API Docs (`/api-docs`):** Built-in Swagger UI backed by a downloadable OpenAPI 3.0.3 JSON spec (`/api/openapi.json` / `docs/openapi.json`).
- **Zero Vendor Lock-In:** Uses only the official `pg` Node.js driver with raw parameterized SQL (`$1`, `$2`, ...) and Node.js built-in `crypto` — no ORMs, no Supabase SDKs, and no extra auth/CAPTCHA libraries.
- **Optional Subdomain Routing:** `src/middleware.ts` supports host-header rewrites if subdomains such as `blog.akhilclinics.com` or `book.akhilclinics.com` are later pointed to Vercel.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 15 (App Router, TypeScript, strict mode) |
| UI & Styling | React 19, Tailwind CSS 3.4, `lucide-react`, `next/font/local` (bundled Plus Jakarta Sans & Inter `.woff2`) |
| Database Driver | `pg` (official Node.js PostgreSQL client, parameterized SQL only) |
| Authentication | Node.js `crypto` (`scryptSync` + 16-byte random salt + `timingSafeEqual`; HMAC-SHA256 signed `HttpOnly` cookie) |
| Bot Protection | Cloudflare Turnstile (native `fetch` server-side `siteverify` + explicit client widget loader; zero extra npm packages) |
| API Docs | OpenAPI 3.0.3 (`docs/openapi.json`, `/api/openapi.json`) + interactive Swagger UI (`/api-docs`, `swagger-ui-dist@5.17.14` CDN) |
| Target Hosting | Vercel (frontend + Node.js route handlers) + PostgreSQL (Supabase initially, AWS RDS ready) |

---

## Architecture & Project Structure

```text
akhilclinics/
├── db/
│   └── schema.sql                 # Idempotent PostgreSQL DDL (tables + indexes)
├── docs/
│   ├── openapi.json               # Standalone OpenAPI 3.0.3 REST API specification
│   ├── SITE_AUDIT_AND_MAP.md      # Crawl inventory, subdomain audit, extracted brand tokens
│   └── VERIFICATION_REPORT.md     # Build, link, media, API, and environment report
├── public/
│   ├── favicon.ico                # Preserved original favicon
│   └── images/original/           # Preserved clinic assets (dr-pk-asokan.webp, logo.webp)
├── scripts/
│   ├── db-migrate.mjs             # Idempotent PostgreSQL migration runner (tracks schema_migrations)
│   └── verify-api.mjs             # Static guardrail, crypto, CAPTCHA, and optional live HTTP verifier
├── src/
│   ├── app/
│   │   ├── (public pages)         # /, /about, /book-now, /faq, /gallery, /blog, /our-expertise, /privacy, /terms
│   │   ├── admin/
│   │   │   ├── login/page.tsx     # Staff login with Turnstile CAPTCHA (no public signup UI)
│   │   │   └── (dashboard)/       # Server-protected /admin, /admin/appointments, /admin/inquiries
│   │   ├── api/
│   │   │   ├── admin/             # users, login, logout, me, analytics
│   │   │   ├── appointments/      # POST, GET, GET /[id], PATCH /[id], DELETE /[id]
│   │   │   ├── inquiries/         # POST, GET, PATCH /[id]
│   │   │   └── openapi.json/      # Serves docs/openapi.json (static GET)
│   │   ├── api-docs/page.tsx      # Interactive Swagger UI (noindex)
│   │   ├── fonts/                 # Self-hosted variable fonts (inter-latin.woff2, plus-jakarta-sans-latin.woff2)
│   │   ├── globals.css            # Extracted CSS variables and reusable component styles
│   │   ├── layout.tsx             # Root metadata, OpenGraph, and next/font/local font loading
│   │   ├── not-found.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/                # Header, Footer, FloatingActions, AppointmentForm, AppointmentDetailDrawer, InquiryForm, CaptchaWidget, SwaggerViewer, AdminShell, etc.
│   ├── data/
│   │   ├── site-content.ts        # Typed clinic facts, navigation, fees, expertise, FAQs, media map
│   │   └── articles-content.ts    # Verbatim condition, procedure, and blog education content
│   ├── lib/
│   │   ├── api-response.ts        # Standardized { data, error, statusCode } JSON responses
│   │   ├── auth.ts                # scrypt hashing & HMAC-SHA256 session cookie helpers
│   │   ├── captcha.ts             # Cloudflare Turnstile server-side siteverify helper
│   │   ├── contact.ts             # Zero-dependency phone normalization & device-aware outreach links
│   │   ├── db.ts                  # Singleton pg.Pool with Supabase/RDS SSL auto-handling
│   │   └── validation.ts          # Input validation, UUID/date/phone checks, status enums
│   └── middleware.ts              # Optional subdomain host-header rewrite rules
├── .env.example
├── .gitignore
├── next.config.ts
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## Prerequisites

- **Node.js** 18.18+ (tested on Node.js 26) and **npm** 9+
- **PostgreSQL** 13+ (local instance, Supabase PostgreSQL, or AWS RDS PostgreSQL)
- **`psql` CLI** (recommended for running `db/schema.sql`)

---

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   Copy `.env.example` to `.env.local` (or `.env`) and fill in your values:

   ```bash
   cp .env.example .env.local
   ```

   On Windows PowerShell:

   ```powershell
   Copy-Item .env.example .env.local
   ```

3. **Initialize the PostgreSQL database**

   ```bash
   npm run db:migrate
   ```

   This runs [`scripts/db-migrate.mjs`](scripts/db-migrate.mjs) using the official `pg` driver, loads `.env.local` / `.env`, executes [`db/schema.sql`](db/schema.sql) inside a transaction, tracks checksums in `schema_migrations`, and verifies all expected tables and indexes exist. (You can also run `psql "$DATABASE_URL" -f db/schema.sql` directly.)

4. **Start the development server**

   ```bash
   npm run dev
   ```

   Open `http://localhost:3000`.

5. **Build and run in production mode**

   ```bash
   npm run build
   npm run start
   ```

---

## Environment Variables

Defined in [`.env.example`](.env.example):

| Variable | Required | Description |
| --- | --- | --- |
| `DATABASE_URL` | Yes (for APIs/admin) | Standard PostgreSQL connection string (`postgresql://user:pass@host:port/db`). For Supabase, use the Session Pooler (port `5432`) locally/for migrations and Transaction Pooler (port `6543`) on Vercel serverless. |
| `DB_SSL` | Optional | `true` for managed TLS PostgreSQL (Supabase / AWS RDS), `false` for local Postgres. Auto-detected if omitted. |
| `AUTH_SESSION_SECRET` | Yes (for auth) | Strong secret (minimum 16 chars; 32+ random bytes recommended) for HMAC-SHA256 session signing. |
| `ADMIN_SETUP_SECRET` | Yes (for provisioning) | Secret required in the `x-admin-setup-secret` header when creating admin users without an active admin session. |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Yes (for forms) | Cloudflare Turnstile public site key bundled at build time (`1x00000000000000000000AA` for local/CI testing). |
| `TURNSTILE_SECRET_KEY` | Yes (for APIs) | Server-only Cloudflare Turnstile secret key used by `src/lib/captcha.ts` (`1x0000000000000000000000000000000AA` for local/CI testing). Never prefix with `NEXT_PUBLIC_`. |
| `TURNSTILE_ALLOWED_HOSTNAMES` | Optional | Comma-separated lowercase hostname allowlist enforced in production with non-test keys (e.g. `akhilclinics.com,www.akhilclinics.com`). |

### Cloudflare Turnstile Setup

- Create two Turnstile widgets in the Cloudflare dashboard:
  - **Development / CI widget:** add `localhost` (or use Cloudflare's official dummy test keys from `.env.example`).
  - **Production widget:** add `akhilclinics.com`, `www.akhilclinics.com`, and your Vercel domain (do **not** add `localhost` to the production widget).
- Production secret keys reject dummy tokens, and dummy test secret keys reject real tokens.
- Because `NEXT_PUBLIC_TURNSTILE_SITE_KEY` is bundled at build time in Next.js, **always redeploy Vercel** after adding or changing it.
- Authenticated admin sessions calling `POST /api/appointments` (e.g. one-click inquiry conversion from `/admin/inquiries`) bypass CAPTCHA; `POST /api/admin/login` and unauthenticated `POST /api/appointments` always require a verified token (`captchaToken` or `cf-turnstile-response`).
- `src/lib/captcha.ts` verifies tokens server-side with a 5-second timeout, fails closed on missing config/errors, enforces `action` (`admin_login` / `book_appointment`) and optional `TURNSTILE_ALLOWED_HOSTNAMES` for non-test keys, and logs a warning if dummy test keys are used in production.

Generate strong secrets using Node.js:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

> **Security:** Never commit `.env` or `.env.local`. Both are excluded by `.gitignore`.

---

## Database Setup & Portability

[`db/schema.sql`](db/schema.sql) is **idempotent** (`CREATE EXTENSION IF NOT EXISTS`, `CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`) and creates:

- **`admin_users`** — `id`, `full_name`, `email` (unique), `password_hash` (`<saltHex>:<hashHex>`), `role`, `is_active`, timestamps.
- **`appointments`** — `id`, `patient_name`, `phone`, `email`, `department_or_service`, `doctor_name`, `preferred_date`, `preferred_time_slot`, `source_page`, `notes`, `status` (`pending` | `confirmed` | `completed` | `cancelled` | `no_show`), timestamps.
- **`inquiries`** — `id`, `full_name`, `phone`, `email`, `subject`, `message`, `source_page`, `status` (`new` | `contacted` | `converted` | `closed`), `converted_appointment_id` (FK → `appointments.id ON DELETE SET NULL`), timestamps.
- **`schema_migrations`** — created automatically by `npm run db:migrate` to track `version`, SHA-256 `checksum`, and `applied_at`.
- **Indexes:** `idx_appointments_status_date`, `idx_inquiries_status_created`, `idx_admin_users_email`.

`src/lib/db.ts` maintains a global singleton `pg.Pool` (`max: 5`, `idleTimeoutMillis: 30000`, `connectionTimeoutMillis: 10000`) sized for serverless functions and auto-enables TLS (`rejectUnauthorized: false`) when `DB_SSL=true` or when the connection string targets Supabase, AWS RDS, or `sslmode=require`.

**Migrating from Supabase PostgreSQL to AWS RDS PostgreSQL:**
1. Export/restore your PostgreSQL data (or apply `db/schema.sql` on the RDS instance).
2. Update `DATABASE_URL` (and ensure `DB_SSL=true`).
3. Redeploy — **zero application code changes required**.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server. |
| `npm run build` | Build the production bundle and prerender all static pages. |
| `npm run start` | Serve the production build. |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`). |
| `npm run verify:api` | Run static guardrails, DDL checks, `crypto` round-trips, `contact.ts` outreach/phone unit tests, and optional live HTTP API tests. |
| `npm run db:migrate` | Run idempotent PostgreSQL migrations (`db/schema.sql`) and verify tables & indexes via `pg`. |

---

## API Reference

- **Interactive Swagger UI:** `http://localhost:3000/api-docs`
- **OpenAPI 3.0.3 JSON Spec:** `http://localhost:3000/api/openapi.json` (or standalone [`docs/openapi.json`](docs/openapi.json) for Postman, Insomnia, Bruno, or Swagger Editor)

All endpoints return a consistent JSON envelope:

```json
{
  "data": { ... },
  "error": null,
  "statusCode": 200
}
```

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/api/admin/users` | `x-admin-setup-secret` header **or** Admin cookie | Create an admin user (`password` min 10 chars; `role`: `admin`, `staff`, or `super_admin`, default `admin`). Never returns `password_hash`. Returns `409` on duplicate email, `403` if unauthorized. |
| `POST` | `/api/admin/login` | Public + Turnstile CAPTCHA | Verify `captchaToken` (action `admin_login`), credentials (`timingSafeEqual`), and `is_active`; sets signed `HttpOnly` cookie `akhil_admin_session` (8h TTL). |
| `POST` | `/api/admin/logout` | Public | Clear `akhil_admin_session` cookie. |
| `GET` | `/api/admin/me` | Admin | Return the authenticated admin profile (`401` if unauthenticated, `403` if inactive). |
| `GET` | `/api/admin/analytics` | Admin | SQL aggregations: booking/inquiry counts, completion & conversion rates, service breakdown, 14-day trend. |
| `POST` | `/api/appointments` | Public + Turnstile CAPTCHA (Admin bypass) | Submit a booking request (`201` with reference ID). Requires `captchaToken` (action `book_appointment`) unless called with a valid admin session cookie. |
| `GET` | `/api/appointments` | Admin | Paginated list supporting `status`, `search`, `fromDate`, `toDate`, `page`, `limit`. |
| `GET` | `/api/appointments/[id]` | Admin | Fetch a single appointment by UUID (`Cache-Control: no-store`; `400` invalid UUID, `401` unauthenticated, `403` inactive admin, `404` not found). |
| `PATCH` | `/api/appointments/[id]` | Admin | Update `status`, `preferred_date`, `preferred_time_slot`, or `notes`. |
| `DELETE` | `/api/appointments/[id]` | Admin | Delete an appointment (`200` or `404`). |
| `POST` | `/api/inquiries` | Public | Submit a callback/contact inquiry (`201`). |
| `GET` | `/api/inquiries` | Admin | Paginated list supporting `status`, `search`, `page`, `limit`. |
| `PATCH` | `/api/inquiries/[id]` | Admin | Update `status` and optional `converted_appointment_id`. |
| `GET` | `/api/openapi.json` | Public | Serve the static OpenAPI 3.0.3 JSON specification (`docs/openapi.json`, cached for 300s). |

**Conversion Rate Formulas (Analytics):**
- **Booking Completion Rate:** `(completedVisits / totalBookings) * 100`
- **Inquiry-to-Booking Conversion Rate:** `(convertedInquiries / totalInquiries) * 100`

---

## Admin Dashboard & Provisioning

There is intentionally **no public signup form**. Provision the initial admin account using `POST /api/admin/users`:

```bash
curl -X POST http://localhost:3000/api/admin/users \
  -H "Content-Type: application/json" \
  -H "x-admin-setup-secret: $ADMIN_SETUP_SECRET" \
  -d '{
    "full_name": "Clinic Administrator",
    "email": "admin@akhilclinics.com",
    "password": "ReplaceWithStrongPassword!2026"
  }'
```

Then sign in at `/admin/login`. Unauthenticated requests to `/admin`, `/admin/appointments`, or `/admin/inquiries` redirect server-side (`307`) to `/admin/login`.

On `/admin/appointments`, click any row (or press `Enter`/`Space`, or click **View**) to open the slide-over detail drawer synced to `?appointment=<id>`. The drawer fetches fresh details via `GET /api/appointments/[id]`, supports direct **Call**, **WhatsApp Chat**, and **Call on WhatsApp** outreach CTAs (normalized via `src/lib/contact.ts`, using `whatsapp://send?` with a `wa.me` fallback on mobile), and provides inline status updates, schedule/notes editing with unsaved-changes guards, and inline delete confirmation. No outreach logs or extra database tables are added.

> **WhatsApp calling note:** WhatsApp does not expose a universal browser URL scheme to auto-dial a voice call; **Call on WhatsApp** opens the patient's chat so staff can tap the voice call button inside WhatsApp.

---

## Design System

Strictly **Light Mode** with brand colors extracted directly from `https://akhilclinics.com/` (documented in [`docs/SITE_AUDIT_AND_MAP.md`](docs/SITE_AUDIT_AND_MAP.md)):

- **Brand Primary:** `#096B17` (hover `#075713`, deep `#05430F`, dark `#032F0B`, soft `#E6F4E9`)
- **Brand Secondary:** `#26A742`
- **Brand Accent:** `#4BB86D` (soft `#F0FAF3`)
- **Neutral Surfaces:** Page `#FFFFFF`, Soft `#F8FAFC`, Botanical Tint `#F7F9F5`, Border `#E2E8F0`
- **Text:** Primary `#0F172A`, Secondary `#475569`
- **Semantic States:** Success `#059669`, Warning `#D97706`, Error `#DC2626`, Info `#2563EB`
- **Typography:** Plus Jakarta Sans (`600`, `700`, `800`) for headings; Inter (`400`, `500`, `600`) for body and UI controls.

---

## Verification & Testing

Run static checks (schema, anti-lock-in dependencies, `crypto` primitives, required API routes, OpenAPI contract, CAPTCHA modules, `contact.ts` normalization/outreach unit tests, and parameterized SQL):

```bash
npm run typecheck
npm run build
npm run verify:api
```

Run live end-to-end API CRUD and CAPTCHA verification against a running server with a configured PostgreSQL database (uses Cloudflare's dummy test token `XXXX.DUMMY.TOKEN.XXXX` by default, override via `TEST_CAPTCHA_TOKEN`):

```powershell
$env:BASE_URL="http://localhost:3000"
$env:ADMIN_SETUP_SECRET="<your-setup-secret>"
node scripts/verify-api.mjs
```

> **Note:** Dummy Turnstile tokens only pass against Cloudflare's test secret key (`1x0000000000000000000000000000000AA`). Live tests against production secret keys require real browser-solved tokens.

See [`docs/VERIFICATION_REPORT.md`](docs/VERIFICATION_REPORT.md) for the complete audit log, route checks, image citations, and known environment notes (including the note on illustrative Unsplash imagery for the originally empty `/gallery` page).

---

## Deployment (Vercel + PostgreSQL)

1. Push the repository to your Git provider and import it into **Vercel**.
2. Set environment variables in Vercel Project Settings: `DATABASE_URL` (use Supabase's Transaction Pooler port `6543` for serverless runtime), `DB_SSL=true`, `AUTH_SESSION_SECRET`, `ADMIN_SETUP_SECRET`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`, and optionally `TURNSTILE_ALLOWED_HOSTNAMES`. Redeploy after changing `NEXT_PUBLIC_TURNSTILE_SITE_KEY`.
3. Apply `db/schema.sql` against your production PostgreSQL database (via `npm run db:migrate` using the Session Pooler port `5432` or direct connection, or `psql`).
4. Configure custom domain DNS:
   - `akhilclinics.com` → Vercel apex `A` record (`76.76.21.21`)
   - `www.akhilclinics.com` → `CNAME` to `cname.vercel-dns.com` (redirecting to apex)
5. Deploy and provision the first admin user via `POST https://akhilclinics.com/api/admin/users`.

`next.config.ts` applies baseline HTTP security headers (`X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`) across all routes and allows remote images from `images.unsplash.com`.

---

## Documentation

- [`docs/openapi.json`](docs/openapi.json) — Standalone OpenAPI 3.0.3 REST API specification (also served at `/api/openapi.json` and rendered interactively at `/api-docs`).
- [`docs/SITE_AUDIT_AND_MAP.md`](docs/SITE_AUDIT_AND_MAP.md) — Discovered URLs, subdomain/CT checks, CSS brand token extraction, clinical requirements, and asset inventory.
- [`docs/VERIFICATION_REPORT.md`](docs/VERIFICATION_REPORT.md) — Route mapping table, media citation log, verification results, and environment limitations.

---

## License & Content Ownership

Clinical copy, doctor credentials, and original clinic photographs/assets belong to **Akhil Clinic** / **Dr. P.K. Asokan** and may not be reused without permission (see `/terms`). Illustrative stock imagery used on empty slots is sourced from Unsplash and cited in [`docs/VERIFICATION_REPORT.md`](docs/VERIFICATION_REPORT.md).
