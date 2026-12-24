# Akhil Clinic — Site Audit, Subdomain Map & Brand Design System

**Source Domain:** `https://akhilclinics.com/`  
**Audit Date:** 2026-12-24  
**Practice:** Akhil Clinic — Dr. P.K. Asokan, M.B.B.S., M.S. (General Surgery), Tamil Nadu Medical Council Reg. No. 45565  
**Original Platform Detected:** Next.js App Router (hosted on CuraGo practice OS, evidenced by `creator: "CuraGo"` meta tag and `/_next/static/chunks/app/site/[subdomain]/page-*.js`).

---

## 1. Subdomain & DNS / Certificate Transparency Discovery

| Check | Result | Notes |
| --- | --- | --- |
| Certificate Transparency (`crt.sh/?q=%.akhilclinics.com&output=json`) | Empty (`[]`) | No historical SAN certificates issued for additional subdomains. |
| HTML / Link Extraction (`*.akhilclinics.com`) | 0 additional subdomains referenced | All internal links stay on `akhilclinics.com`. |
| `www.akhilclinics.com` | **HTTP 307** → `https://akhilclinics.com/` | Canonical apex redirect. |
| Probed common subdomains (`blog`, `portal`, `booking`, `book`, `admin`, `app`, `api`, `docs`, `care`, `mail`, `patient`, `appointments`, `clinic`, `dr`) | Unreachable (no DNS record / unreachable) | No separate active subdomains found. |

### Recommended Vercel DNS Mapping

| Host | Target / CNAME | Handling |
| --- | --- | --- |
| `akhilclinics.com` | Vercel A record (`76.76.21.21`) | Primary website + `/api/*` + `/admin/*` |
| `www.akhilclinics.com` | CNAME → `cname.vercel-dns.com` | Redirects permanently (`308`/`307`) to apex `akhilclinics.com` |

*Note: Since no active subdomains beyond `www` exist on `akhilclinics.com`, `/blog` and `/book-now` remain primary routes under the apex domain. Optional host-header handling in `src/middleware.ts` is documented if future subdomains (e.g., `blog.akhilclinics.com` or `book.akhilclinics.com`) are pointed to Vercel.*

---

## 2. Robots.txt & Sitemap Inventory

- **`https://akhilclinics.com/robots.txt`** (`HTTP 200`):
  - `User-agent: *` / `Allow: /`
  - `Host: akhilclinics.com`
  - `Sitemap: https://akhilclinics.com/sitemap.xml`
- **`https://akhilclinics.com/sitemap.xml`** (`HTTP 200`): 34 indexed URLs.
- **`https://akhilclinics.com/sitemap_index.xml`** (`HTTP 404`).

---

## 3. Complete Discovered URL Inventory (36 Resources)

| # | Original URL Path | HTTP Status | Original Page Title | New Next.js Route |
| --- | --- | --- | --- | --- |
| 1 | `/` | 200 | Dr. P.K. Asokan, General Surgeon in Anna Nagar East, Chennai | `/` |
| 2 | `/about` | 200 | About Dr. P.K. Asokan, General Surgeon, Anna Nagar East | `/about` |
| 3 | `/book-now` | 200 | Book an Appointment, Akhil Clinic, Anna Nagar East, Chennai | `/book-now` |
| 4 | `/faq` | 200 | FAQs: Timings, Visits and Surgery \| Dr. P.K. Asokan | `/faq` |
| 5 | `/gallery` | 200 | Gallery, Akhil Clinic, Anna Nagar East, Chennai | `/gallery` |
| 6 | `/our-expertise` | 200 | Dr. P.K.Asokan's Expertise | `/our-expertise` |
| 7 | `/blog` | 200 | Resources — Dr. P.K.Asokan | `/blog` |
| 8 | `/privacy` | 200 | Privacy Policy \| Akhil Clinic, Anna Nagar East, Chennai | `/privacy` |
| 9 | `/terms` | 200 | Terms of Use \| Akhil Clinic, Anna Nagar East, Chennai | `/terms` |
| 10 | `/blog/what-happens-if-a-hernia-is-not-treated` | 200 | What Happens If a Hernia Is Not Treated? | `/blog/what-happens-if-a-hernia-is-not-treated` |
| 11 | `/blog/what-decides-the-cost-of-laser-piles-surgery-in-chennai` | 200 | What Decides the Cost of Laser Piles Surgery in Chennai? | `/blog/what-decides-the-cost-of-laser-piles-surgery-in-chennai` |
| 12 | `/blog/is-every-breast-lump-serious` | 200 | Is Every Breast Lump Serious? What a Fibroadenoma Is | `/blog/is-every-breast-lump-serious` |
| 13 | `/blog/do-gallstones-always-need-surgery` | 200 | Do Gallstones Always Need Surgery? | `/blog/do-gallstones-always-need-surgery` |
| 14 | `/blog/piles-fissure-or-fistula-how-to-tell-them-apart` | 200 | Piles, Fissure or Fistula: How Do You Tell Them Apart? | `/blog/piles-fissure-or-fistula-how-to-tell-them-apart` |
| 15 | `/our-expertise/piles` | 200 | Piles (Haemorrhoids) \| Dr. P.K. Asokan | `/our-expertise/piles` |
| 16 | `/our-expertise/anal-fistula` | 200 | Anal Fistula \| Dr. P.K. Asokan | `/our-expertise/anal-fistula` |
| 17 | `/our-expertise/anal-fissure` | 200 | Anal Fissure \| Dr. P.K. Asokan | `/our-expertise/anal-fissure` |
| 18 | `/our-expertise/hernia` | 200 | Hernia \| Dr. P.K. Asokan | `/our-expertise/hernia` |
| 19 | `/our-expertise/gallstones` | 200 | Gallstones \| Dr. P.K. Asokan | `/our-expertise/gallstones` |
| 20 | `/our-expertise/appendicitis` | 200 | Appendicitis \| Dr. P.K. Asokan | `/our-expertise/appendicitis` |
| 21 | `/our-expertise/fibroadenoma` | 200 | Fibroadenoma \| Dr. P.K. Asokan | `/our-expertise/fibroadenoma` |
| 22 | `/our-expertise/diabetic-foot-ulcer` | 200 | Diabetic Foot Ulcer \| Dr. P.K. Asokan | `/our-expertise/diabetic-foot-ulcer` |
| 23 | `/our-expertise/loose-abdominal-skin` | 200 | Loose Abdominal Skin \| Dr. P.K. Asokan | `/our-expertise/loose-abdominal-skin` |
| 24 | `/our-expertise/torn-earlobe` | 200 | Torn Earlobe \| Dr. P.K. Asokan | `/our-expertise/torn-earlobe` |
| 25 | `/our-expertise/piles/laser-piles-treatment` | 200 | Laser Piles Treatment in Chennai \| Dr. P.K. Asokan | `/our-expertise/piles/laser-piles-treatment` |
| 26 | `/our-expertise/anal-fistula/fistulectomy-for-anal-fistula` | 200 | Anal Fistula Surgery in Chennai \| Dr. P.K. Asokan | `/our-expertise/anal-fistula/fistulectomy-for-anal-fistula` |
| 27 | `/our-expertise/anal-fissure/anal-fissure-treatment` | 200 | Anal Fissure Treatment in Chennai \| Dr. P.K. Asokan | `/our-expertise/anal-fissure/anal-fissure-treatment` |
| 28 | `/our-expertise/hernia/hernia-repair-surgery` | 200 | Hernia Repair Surgery in Chennai \| Dr. P.K. Asokan | `/our-expertise/hernia/hernia-repair-surgery` |
| 29 | `/our-expertise/gallstones/laparoscopic-gallbladder-removal` | 200 | Gallbladder Stone Surgery in Chennai \| Dr. P.K. Asokan | `/our-expertise/gallstones/laparoscopic-gallbladder-removal` |
| 30 | `/our-expertise/appendicitis/laparoscopic-appendix-removal` | 200 | Appendix Surgery in Chennai \| Dr. P.K. Asokan | `/our-expertise/appendicitis/laparoscopic-appendix-removal` |
| 31 | `/our-expertise/fibroadenoma/fibroadenoma-excision` | 200 | Fibroadenoma Removal in Chennai \| Dr. P.K. Asokan | `/our-expertise/fibroadenoma/fibroadenoma-excision` |
| 32 | `/our-expertise/diabetic-foot-ulcer/diabetic-foot-ulcer-treatment` | 200 | Diabetic Foot Ulcer Treatment in Chennai \| Dr. P.K. Asokan | `/our-expertise/diabetic-foot-ulcer/diabetic-foot-ulcer-treatment` |
| 33 | `/our-expertise/loose-abdominal-skin/abdominoplasty` | 200 | Tummy Tuck Surgery in Chennai \| Dr. P.K. Asokan | `/our-expertise/loose-abdominal-skin/abdominoplasty` |
| 34 | `/our-expertise/torn-earlobe/earlobe-repair` | 200 | Torn Earlobe Repair in Chennai \| Dr. P.K. Asokan | `/our-expertise/torn-earlobe/earlobe-repair` |
| 35 | `/favicon.ico` | 200 | Site favicon (`image/x-icon`) | `public/favicon.ico` |
| 36 | `/logo.png` | 200 | Site brand mark (`image/png`, CuraGo green pin) | `public/images/original/logo.png` |

---

## 4. Navigation Map

```mermaid
flowchart TD
  Home["/ (Homepage)"] --> About["/about"]
  Home --> Expertise["/our-expertise"]
  Home --> FAQ["/faq"]
  Home --> Book["/book-now"]
  Home --> Blog["/blog"]
  Home --> Gallery["/gallery"]
  Home --> Privacy["/privacy"]
  Home --> Terms["/terms"]
  Expertise --> Cond["/our-expertise/[condition] (10 pages)"]
  Cond --> Proc["/our-expertise/[condition]/[procedure] (10 pages)"]
  Blog --> Post["/blog/[slug] (5 guides)"]
  Home --> Admin["/admin (New — Auth Protected)"]
```

- **Original Header Links:** Home, About Us, Our Expertise, FAQ, Book Now, More (Resources/Blog, Gallery) + Primary CTA **Book Now**.
- **Original Footer Links:** Home, About Us, Our Expertise, FAQ, Resources, Book Now, Privacy Policy, Terms of Use + Clinic Address, Get Directions (Google Maps), Phone (`9443461752`), Email (`drpkashokan66@gmail.com`).
- **Floating Quick Actions:** Call (`tel:+919443461752`) and WhatsApp (`https://wa.me/919443461752`).

---

## 5. Extracted Brand Color Tokens & CSS Sources

Extracted directly from `https://akhilclinics.com/_next/static/css/d523f098486cc1bd.css` (active `:root` theme block and Tailwind classes applied in `index.html`):

| Token Role | CSS Variable / Source | Exact Hex | Usage |
| --- | --- | --- | --- |
| **Brand Primary** | `--color-primary-600` (`d523f098486cc1bd.css`) & inline HTML `#096b17` | `#096B17` | Primary CTAs, active nav states, headings accent, brand badges |
| Brand Primary Hover | `--color-primary-700` (`d523f098486cc1bd.css`) | `#075713` | Hover/focus state on primary buttons |
| Brand Primary Deep | `--color-primary-800` / `--color-primary-900` | `#05430F` / `#032F0B` | Deep forest headings, footer brand block, contrast emphasis |
| Brand Primary Soft | `--color-primary-50` / `--color-primary-100` | `#E6F4E9` / `#C0E5C8` | Subtle pills, icon backdrops, active sidebar states |
| **Brand Secondary** | `--color-primary-500` (`d523f098486cc1bd.css`) | `#26A742` | Secondary highlights, progress indicators, interactive accents |
| Brand Secondary Light | `--color-primary-400` / `--color-primary-300` | `#4CB663` / `#73C685` | Chart series, decorative accents |
| **Brand Accent** | `--color-accent-500` (`d523f098486cc1bd.css`) | `#4BB86D` | Accent borders (`border-accent-500`), trust badges, callout stripes |
| Brand Accent Soft | `--color-accent-50` / `--color-accent-100` | `#F0FAF3` / `#D9F2E2` | Soft highlight cards and callout panels |
| Soft Botanical Surface | inline HTML & `.bg-[#F7F9F5]` (`d523f098486cc1bd.css`) | `#F7F9F5` | Tinted section background |
| Botanical Border | inline HTML `#e5e9e3` / `#dfe4dc` | `#E5E9E3` | Subtle card dividers |
| Warm Beige Tint | `--color-beige-50` (`d523f098486cc1bd.css`) | `#FFFEF5` | Warm consultation/notice surface |
| WhatsApp Action | inline HTML `#25d366` (`d523f098486cc1bd.css`) | `#25D366` | Floating & CTA WhatsApp buttons |

*Note: Multi-tenant theme classes (blue, orange, purple, teal, rose) also exist unused in CuraGo's shared stylesheet; inspecting `index.html` confirmed Akhil Clinic exclusively uses the green (`#096B17` / `#26A742` / `#4BB86D`) palette.*

**Paired Clinical Neutral & Semantic Tokens (Revamp Standard):**
- Page Background: `#FFFFFF`
- Soft Surface / Cards: `#F8FAFC`
- Subtle Borders: `#E2E8F0`
- Primary Text: `#0F172A`
- Secondary / Muted Text: `#475569`
- Semantic: Success `#059669`, Warning `#D97706`, Error `#DC2626`, Info `#2563EB`

**Typography Revamp:**
- Original site loaded Geist Sans, Geist Mono, Instrument Sans, Instrument Serif, DM Mono (`cf47d7c6b8604984.css`).
- Revamp standardizes via `next/font/google`: **Plus Jakarta Sans** (`600`, `700`, `800`) for headings and **Inter** (`400`, `500`, `600`) for body & UI controls.

---

## 6. Verified Clinical Content & Requirements Catalog

- **Doctor:** Dr. P.K. Asokan, M.B.B.S., M.S. (General Surgery)
- **Registration:** Tamil Nadu Medical Council (TNMC) Reg. No. `45565`
- **Experience:** 31 years in surgery
- **Education:**
  - M.B.B.S., Coimbatore Medical College, Coimbatore (1989)
  - M.S. (General Surgery), Madurai Medical College, Madurai (1995)
- **Prior Service:**
  - Chief Civil Surgeon, Tamil Nadu Government health service
  - Medical Superintendent, ESI Hospital, Ayanavaram, Chennai
- **Languages:** Tamil and English
- **Clinic Name:** Akhil Clinic
- **Address:** Old No. 112, New No. 32, G-Block, 9th Street, Anna Nagar East, Chennai 600102 (near Chinthamani Junction; parking available near the clinic)
- **Timings:** Monday to Saturday, 9:30 AM – 1:00 PM & 5:30 PM – 8:30 PM (Closed 1:00 PM – 5:30 PM; Sunday/holiday timings unconfirmed — please call before visiting)
- **Consultation Fees (from `/book-now`):**
  - New In-Clinic Consultation: ₹500 (covers 3 days)
  - Follow-up Consultation: ₹400 (covers 7 days)
  - Second Opinion: ₹700
  - Review of Reports Alone: ₹400
- **Contact:**
  - Phone / Click-to-Call: `+91 94434 61752` (`tel:+919443461752`)
  - WhatsApp: `https://wa.me/919443461752`
  - Email: `drpkashokan66@gmail.com`
  - Google Maps: `https://www.google.com/maps/search/?api=1&query=Old%20No.%20112%2C%20New%20No.%2032%2C%20G-Block%2C%209th%20Street%2C%20Anna%20Nagar%20East%2C%20Chennai%20600102`
- **Clinical Categories (5 Groups, 10 Conditions, 10 Procedures):**
  1. Anorectal Problems: Piles (Haemorrhoids) → Laser Piles Treatment; Anal Fistula → Fistulectomy; Anal Fissure → Anal Fissure Treatment
  2. Hernia & Abdominal Wall: Hernia → Hernia Repair Surgery; Loose Abdominal Skin → Abdominoplasty (Tummy Tuck)
  3. Gallbladder & Appendix: Gallstones → Laparoscopic Gallbladder Removal; Appendicitis → Laparoscopic Appendix Removal
  4. Breast Lumps: Fibroadenoma → Fibroadenoma Excision
  5. Wound & Skin Problems: Diabetic Foot Ulcer → Diabetic Foot Ulcer Treatment; Torn Earlobe → Torn Earlobe Repair
- **Patient Resources / Blog:** 5 long-form educational guides with citations and FAQs.
- **FAQs:** 16 structured FAQs across 4 categories (Booking & Timings, Your First Visit, Conditions Treated, Procedures & Follow-up) + 3 booking FAQs on `/book-now` + 6 homepage summary FAQs.
- **Forms on Original Site:** Request a call back / Booking request form (now upgraded to PostgreSQL-backed Appointment Booking & Callback/Inquiry REST APIs).
- **Legal Pages:** Privacy Policy & Terms of Use (Last updated 20 December 2026).

---

## 7. Asset Inventory

### Authentic Assets Preserved Locally (`public/`)
| Local Path | Original Source | Type | Size | Usage |
| --- | --- | --- | --- | --- |
| `public/images/original/dr-pk-asokan.webp` | `/api/site/image?ref=gs://curago-practice-os-videos/...whatsapp-image-2026-12-20-at-6-25-20-pm-1797771444095-bbi7fb.jpeg&w=1920` | WebP | 66,108 bytes | Doctor avatar, hero portrait, about portrait, blog author badge |
| `public/images/original/logo.png` | `https://akhilclinics.com/logo.png` | PNG | 9,351 bytes | Preserved original site mark (CuraGo-supplied green pin icon) |
| `public/favicon.ico` | `https://akhilclinics.com/favicon.ico` | ICO | 3,646 bytes | Site favicon |

### Missing Visual Slots Identified
- **`/gallery`:** Original page had 0 uploaded photos despite copy referencing clinic entrance, waiting area, and consultation room.
- **`/blog` & `/our-expertise`:** No cover thumbnails existed for articles or surgical care categories.
- Note: Any Unsplash royalty-free images added strictly for these missing slots are clearly labeled as illustrative healthcare environment imagery (not claimed as actual Akhil Clinic interior photographs) and logged in `docs/VERIFICATION_REPORT.md`.
