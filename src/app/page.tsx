import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Calendar,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import { PublicLayout } from '@/components/PublicLayout';
import { ClinicInfoCard } from '@/components/ClinicInfoCard';
import { InquiryForm } from '@/components/InquiryForm';
import { FaqAccordion } from '@/components/FaqAccordion';
import { JsonLd } from '@/components/JsonLd';
import {
  ALL_EXPERTISE_ITEMS,
  BLOG_CARDS,
  CLINIC,
  HOME_FAQS,
  WHY_CHOOSE_ITEMS,
} from '@/data/site-content';

export const dynamic = 'force-static';

const iconMap = {
  award: Award,
  shield: ShieldCheck,
  clock: Clock,
  stethoscope: Stethoscope,
};

const physicianJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Physician',
      '@id': `${CLINIC.domain}/#physician`,
      name: CLINIC.doctor.name,
      url: CLINIC.domain,
      legalName: 'AKHIL CLINIC',
      image: `${CLINIC.domain}${CLINIC.doctor.portrait}`,
      description: CLINIC.doctor.bioShort,
      medicalSpecialty: 'General Surgery',
      telephone: '+919443461752',
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'IN',
        streetAddress: CLINIC.address.line1,
        addressLocality: 'Chennai',
        addressRegion: 'Tamil Nadu',
        postalCode: '600102',
      },
      hasCredential: {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'degree',
        name: 'MBBS, MS (General Surgery)',
      },
    },
    {
      '@type': 'MedicalClinic',
      '@id': `${CLINIC.domain}/#clinic`,
      name: CLINIC.name,
      url: CLINIC.domain,
      telephone: '+919443461752',
      parentOrganization: { '@id': `${CLINIC.domain}/#physician` },
    },
  ],
};

export default function HomePage() {
  return (
    <PublicLayout>
      <JsonLd data={physicianJsonLd} />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-border-botanical bg-gradient-to-br from-surface-botanical via-white to-brand-accent-soft/60">
        <div className="container-clinical py-14 sm:py-20 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="section-eyebrow">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {CLINIC.doctor.shortReg} · Anna Nagar East, Chennai
              </div>

              <h1 className="mt-5 font-heading text-3xl font-extrabold leading-[1.12] tracking-tight text-ink-primary sm:text-5xl lg:text-[52px]">
                Dr. P.K. Asokan,{' '}
                <span className="text-brand-primary">Piles &amp; Hernia Surgeon</span> in Anna
                Nagar East, Chennai
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
                {CLINIC.doctor.name}, {CLINIC.doctor.qualifications}. General and laparoscopic
                surgeon at {CLINIC.name}, near Chinthamani Junction. 31 years of surgical
                experience — clear explanations in Tamil and English. Walk in or book a visit,
                Monday to Saturday.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href="/book-now" className="btn-primary px-6 py-3 text-sm sm:text-base">
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  Book Your Consultation
                </Link>
                <a
                  href={CLINIC.contact.telHref}
                  className="btn-secondary px-5 py-3 text-sm sm:text-base"
                >
                  <Phone className="h-4 w-4 text-brand-primary" aria-hidden="true" />
                  Call {CLINIC.contact.phoneRaw}
                </a>
                <a
                  href={CLINIC.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp px-5 py-3 text-sm sm:text-base"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>

              {/* Compact verified credentials strip */}
              <dl className="mt-10 grid grid-cols-2 gap-4 border-t border-border-botanical pt-7 sm:grid-cols-3">
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wider text-ink-secondary">
                    Experience
                  </dt>
                  <dd className="mt-1 font-heading text-2xl font-extrabold text-brand-primary">
                    31 Years
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wider text-ink-secondary">
                    Languages
                  </dt>
                  <dd className="mt-1 font-heading text-xl font-bold text-ink-primary">
                    Tamil &amp; English
                  </dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="text-xs font-medium uppercase tracking-wider text-ink-secondary">
                    Walk-ins &amp; Slots
                  </dt>
                  <dd className="mt-1 font-heading text-xl font-bold text-ink-primary">
                    Mon – Sat
                  </dd>
                </div>
              </dl>
            </div>

            {/* Authentic Doctor Portrait Card */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md overflow-hidden rounded-3xl border border-brand-primary-100 bg-white p-3 shadow-elevated">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-brand-primary-soft sm:aspect-[5/4]">
                  <Image
                    src={CLINIC.doctor.portrait}
                    alt="Dr. P.K. Asokan, General and Laparoscopic Surgeon at Akhil Clinic"
                    fill
                    sizes="(max-width: 1024px) 100vw, 440px"
                    className="object-cover object-top"
                    priority
                  />
                </div>
                <div className="p-4 sm:p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="font-heading text-lg font-bold text-ink-primary">
                        {CLINIC.doctor.name}
                      </h2>
                      <p className="text-xs font-semibold text-brand-primary">
                        {CLINIC.doctor.qualifications}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-brand-primary-soft px-2.5 py-1 text-[11px] font-semibold text-brand-primary">
                      Verified
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-ink-secondary">
                    Former Chief Civil Surgeon (TN Gov.) · Former Medical Superintendent, ESI
                    Hospital, Ayanavaram
                  </p>
                  <div className="mt-3.5 flex items-center gap-2 border-t border-border-subtle pt-3 text-xs text-ink-secondary">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-brand-primary" aria-hidden="true" />
                    <span>{CLINIC.timings.summary}</span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-2 text-xs text-ink-secondary">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-brand-primary" aria-hidden="true" />
                    <span>{CLINIC.address.landmark}, Anna Nagar East</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONDITIONS & TREATMENTS */}
      <section className="py-16 sm:py-20">
        <div className="container-clinical">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="section-eyebrow">Our Expertise</span>
              <h2 className="mt-3 font-heading text-2xl font-extrabold text-ink-primary sm:text-4xl">
                Conditions Dr. P.K. Asokan Treats
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                Surgical consultation and treatment for anal, abdominal wall, hernia,
                gallbladder, appendix, breast, and wound problems.
              </p>
            </div>
            <Link
              href="/our-expertise"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand-primary hover:text-brand-primary-hover hover:underline"
            >
              See all treatments
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ALL_EXPERTISE_ITEMS.map((item) => (
              <Link
                key={item.procedureSlug}
                href={`/our-expertise/${item.conditionSlug}/${item.procedureSlug}`}
                className="group clinical-card flex flex-col justify-between border-border-botanical hover:border-brand-accent hover:shadow-elevated"
              >
                <div>
                  <span className="inline-block rounded-full bg-brand-primary-soft px-2.5 py-0.5 text-[11px] font-semibold text-brand-primary">
                    {item.categoryName}
                  </span>
                  <h3 className="mt-3 font-heading text-lg font-bold text-ink-primary transition-colors group-hover:text-brand-primary">
                    {item.procedureName}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {item.shortSummary}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-primary">
                  Learn about {item.conditionName}
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE DR. P.K. ASOKAN */}
      <section className="border-y border-border-botanical bg-surface-botanical py-16 sm:py-20">
        <div className="container-clinical">
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-eyebrow">Why Us</span>
            <h2 className="mt-3 font-heading text-2xl font-extrabold text-ink-primary sm:text-4xl">
              Why Choose Dr. P.K. Asokan
            </h2>
            <p className="mt-3 text-sm text-ink-secondary sm:text-base">
              Verified facts about the surgeon, hospital leadership background, and clinic
              accessibility.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = iconMap[item.icon as keyof typeof iconMap] || Award;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-border-botanical bg-white p-6 shadow-card"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-primary-soft text-brand-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-heading text-base font-bold text-ink-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="py-16 sm:py-20">
        <div className="container-clinical">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border-botanical bg-brand-primary-soft shadow-card">
                <Image
                  src={CLINIC.doctor.portrait}
                  alt={`About ${CLINIC.doctor.name}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover object-top"
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <span className="section-eyebrow">About the Surgeon</span>
              <h2 className="mt-3 font-heading text-2xl font-extrabold text-ink-primary sm:text-4xl">
                About {CLINIC.doctor.name}
              </h2>
              <p className="mt-1.5 text-sm font-semibold text-brand-primary">
                {CLINIC.doctor.qualifications} · {CLINIC.doctor.shortReg}
              </p>
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {CLINIC.doctor.bioParagraphs.slice(0, 3).map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/about" className="btn-primary">
                  View Full Profile &amp; Timeline
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link href="/book-now" className="btn-secondary">
                  View Consultation Fees
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VISIT US & REQUEST A CALL BACK */}
      <section className="border-y border-border-botanical bg-surface-soft py-16 sm:py-20">
        <div className="container-clinical">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <ClinicInfoCard showMap />
            </div>
            <div className="lg:col-span-6">
              <InquiryForm
                sourcePage="/"
                title="Request a Call Back"
                subtitle="Leave your details and Akhil Clinic will call you back to help plan your visit."
              />

              {/* Transparent fee summary card */}
              <div className="mt-6 rounded-2xl border border-brand-primary-100 bg-brand-accent-soft/70 p-6">
                <h3 className="font-heading text-base font-bold text-ink-primary">
                  Consultation Fees
                </h3>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {CLINIC.fees.map((fee) => (
                    <div
                      key={fee.label}
                      className="flex items-center justify-between rounded-xl border border-brand-primary-100 bg-white px-4 py-3"
                    >
                      <div>
                        <p className="text-xs font-semibold text-ink-primary">{fee.label}</p>
                        <p className="text-[11px] text-ink-secondary">{fee.note}</p>
                      </div>
                      <span className="font-heading text-base font-extrabold text-brand-primary">
                        {fee.amount}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOG / RESOURCES */}
      <section className="py-16 sm:py-20">
        <div className="container-clinical">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="section-eyebrow">Resources</span>
              <h2 className="mt-3 font-heading text-2xl font-extrabold text-ink-primary sm:text-4xl">
                Patient Guides from the Blog
              </h2>
              <p className="mt-2 text-sm text-ink-secondary sm:text-base">
                Evidence-informed guides and answers to common surgical questions.
              </p>
            </div>
            <Link
              href="/blog"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand-primary hover:underline"
            >
              See all articles
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {BLOG_CARDS.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-card transition-all hover:border-brand-accent hover:shadow-elevated"
              >
                <div className="relative h-44 w-full overflow-hidden bg-surface-soft">
                  <Image
                    src={post.imageUrl}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-primary">
                    {post.category} · {post.readMinutes} min read
                  </span>
                  <h3 className="mt-2 font-heading text-lg font-bold text-ink-primary group-hover:text-brand-primary">
                    {post.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-secondary">
                    {post.summary}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-primary">
                    Read guide
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="border-t border-border-botanical bg-surface-botanical py-16 sm:py-20">
        <div className="container-clinical max-w-4xl">
          <div className="text-center">
            <span className="section-eyebrow">FAQ</span>
            <h2 className="mt-3 font-heading text-2xl font-extrabold text-ink-primary sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-sm text-ink-secondary sm:text-base">
              Quick answers about walk-ins, timings, first visits, and surgical consultations.
            </p>
          </div>
          <div className="mt-9">
            <FaqAccordion items={HOME_FAQS} />
          </div>
          <div className="mt-7 text-center">
            <Link href="/faq" className="btn-secondary">
              See all 16 questions
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
