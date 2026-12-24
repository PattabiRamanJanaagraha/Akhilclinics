import type { Metadata } from 'next';
import Link from 'next/link';
import { Calendar } from 'lucide-react';
import { PublicLayout } from '@/components/PublicLayout';
import { FaqAccordion } from '@/components/FaqAccordion';
import { ClinicInfoCard } from '@/components/ClinicInfoCard';
import { JsonLd } from '@/components/JsonLd';
import { CLINIC, FAQ_CATEGORIES } from '@/data/site-content';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'FAQs: Timings, Visits and Surgery | Dr. P.K. Asokan',
  description:
    'Answers on timings, walk-ins, first visits and surgery at Akhil Clinic, Anna Nagar East, Chennai. Piles, hernia, gallstones and follow-up.',
};

const faqLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: CLINIC.domain },
        { '@type': 'ListItem', position: 2, name: 'FAQ', item: `${CLINIC.domain}/faq` },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQ_CATEGORIES.flatMap((cat) =>
        cat.items.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        }))
      ),
    },
  ],
};

export default function FaqPage() {
  return (
    <PublicLayout>
      <JsonLd data={faqLd} />

      <section className="border-b border-border-botanical bg-surface-botanical py-14 sm:py-16">
        <div className="container-clinical max-w-4xl text-center">
          <span className="section-eyebrow">Patient FAQ</span>
          <h1 className="mt-4 font-heading text-3xl font-extrabold text-ink-primary sm:text-4xl lg:text-5xl">
            Questions About Visits &amp; Surgery at Akhil Clinic
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
            Clear answers on clinic timings, walk-ins, first visits, conditions treated, and
            post-procedure follow-up in Anna Nagar East, Chennai.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="container-clinical grid gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            {FAQ_CATEGORIES.map((category) => (
              <div key={category.title}>
                <h2 className="mb-4 font-heading text-2xl font-bold text-ink-primary">
                  {category.title}
                </h2>
                <FaqAccordion items={category.items} />
              </div>
            ))}
          </div>
          <div className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-brand-primary-100 bg-brand-accent-soft p-6">
              <h3 className="font-heading text-lg font-bold text-ink-primary">
                Still have questions?
              </h3>
              <p className="mt-2 text-sm text-ink-secondary">
                Reach out by phone or WhatsApp, or book an in-clinic consultation with Dr.
                P.K. Asokan.
              </p>
              <Link href="/book-now" className="btn-primary mt-4 w-full">
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Book Appointment
              </Link>
            </div>
            <ClinicInfoCard />
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
