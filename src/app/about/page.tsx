import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Award, Calendar, MessageCircle, Phone } from 'lucide-react';
import { PublicLayout } from '@/components/PublicLayout';
import { ClinicInfoCard } from '@/components/ClinicInfoCard';
import { InquiryForm } from '@/components/InquiryForm';
import { JsonLd } from '@/components/JsonLd';
import { ALL_EXPERTISE_ITEMS, CLINIC } from '@/data/site-content';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'About Dr. P.K. Asokan, General Surgeon, Anna Nagar East',
  description:
    'Dr. P.K. Asokan, M.B.B.S., M.S. (General Surgery), TNMC Reg. No. 45565, has 31 years in surgery. Akhil Clinic, Anna Nagar East, Chennai.',
};

const breadcrumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: CLINIC.domain },
    { '@type': 'ListItem', position: 2, name: 'About Us', item: `${CLINIC.domain}/about` },
  ],
};

export default function AboutPage() {
  return (
    <PublicLayout>
      <JsonLd data={breadcrumbLd} />

      <section className="border-b border-border-botanical bg-surface-botanical py-14 sm:py-16">
        <div className="container-clinical">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="section-eyebrow">About Us</span>
              <h1 className="mt-4 font-heading text-3xl font-extrabold text-ink-primary sm:text-4xl lg:text-5xl">
                About Dr. P.K. Asokan, General &amp; Laparoscopic Surgeon
              </h1>
              <p className="mt-4 text-base leading-relaxed text-ink-secondary">
                {CLINIC.doctor.name}, {CLINIC.doctor.qualifications},{' '}
                {CLINIC.doctor.registration}. Founder and consultant surgeon, {CLINIC.name},
                Anna Nagar East, Chennai.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/book-now" className="btn-primary">
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  Book Your Consultation
                </Link>
                <a href={CLINIC.contact.telHref} className="btn-secondary">
                  <Phone className="h-4 w-4 text-brand-primary" aria-hidden="true" />
                  Call {CLINIC.contact.phoneRaw}
                </a>
                <a
                  href={CLINIC.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative mx-auto aspect-[4/3] max-w-md overflow-hidden rounded-3xl border border-brand-primary-100 bg-white p-2 shadow-elevated">
                <div className="relative h-full w-full overflow-hidden rounded-2xl">
                  <Image
                    src={CLINIC.doctor.portrait}
                    alt={CLINIC.doctor.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-cover object-top"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="container-clinical grid gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-7">
            <div>
              <h2 className="font-heading text-2xl font-bold text-ink-primary">
                About {CLINIC.name}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {CLINIC.doctor.name} founded {CLINIC.name} in Anna Nagar East, Chennai, near
                Chinthamani Junction. The clinic provides surgical consultations and minor
                procedures. It runs two sessions, Monday to Saturday: 9:30 AM to 1:00 PM and
                5:30 PM to 8:30 PM. Walk-ins and appointments are both welcome.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-bold text-ink-primary">
                Qualifications &amp; Training
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {CLINIC.doctor.qualificationsList.map((q) => (
                  <div
                    key={q.label}
                    className="rounded-xl border border-border-subtle bg-surface-soft p-4"
                  >
                    <div className="flex items-center gap-2 text-brand-primary">
                      <Award className="h-4 w-4" aria-hidden="true" />
                      <span className="font-heading text-sm font-bold">{q.label}</span>
                    </div>
                    <p className="mt-1.5 text-sm text-ink-secondary">{q.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-bold text-ink-primary">
                Journey of {CLINIC.doctor.name}
              </h2>
              <ol className="mt-5 space-y-4 border-l-2 border-brand-primary-100 pl-6">
                {CLINIC.doctor.journey.map((step) => (
                  <li key={step.title} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[31px] top-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-brand-primary"
                    />
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-primary">
                      {step.year}
                    </span>
                    <h3 className="font-heading text-base font-bold text-ink-primary">
                      {step.title}
                    </h3>
                    <p className="text-sm text-ink-secondary">{step.detail}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-bold text-ink-primary">
                How He Works &amp; What He Treats
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {CLINIC.doctor.bioParagraphs[3]}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {ALL_EXPERTISE_ITEMS.map((item) => (
                  <Link
                    key={item.conditionSlug}
                    href={`/our-expertise/${item.conditionSlug}`}
                    className="rounded-full border border-brand-primary-100 bg-brand-primary-soft px-3.5 py-1.5 text-xs font-semibold text-brand-primary transition-colors hover:bg-brand-primary hover:text-white"
                  >
                    {item.conditionName}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <ClinicInfoCard />
            <InquiryForm sourcePage="/about" />
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
