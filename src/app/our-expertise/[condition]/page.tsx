import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Calendar, ChevronRight } from 'lucide-react';
import { PublicLayout } from '@/components/PublicLayout';
import { AppointmentForm } from '@/components/AppointmentForm';
import { JsonLd } from '@/components/JsonLd';
import { CONDITION_DETAILS_MAP } from '@/data/articles-content';
import { ALL_EXPERTISE_ITEMS, CLINIC } from '@/data/site-content';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return ALL_EXPERTISE_ITEMS.map((item) => ({ condition: item.conditionSlug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ condition: string }>;
}): Promise<Metadata> {
  const { condition } = await params;
  const data = CONDITION_DETAILS_MAP[condition];
  if (!data) return { title: 'Condition Not Found' };
  return {
    title: data.title,
    description: data.description,
  };
}

export default async function ConditionDetailPage({
  params,
}: {
  params: Promise<{ condition: string }>;
}) {
  const { condition } = await params;
  const data = CONDITION_DETAILS_MAP[condition];
  const meta = ALL_EXPERTISE_ITEMS.find((i) => i.conditionSlug === condition);
  if (!data || !meta) notFound();

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: CLINIC.domain },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Our Expertise',
        item: `${CLINIC.domain}/our-expertise`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: meta.conditionName,
        item: `${CLINIC.domain}/our-expertise/${meta.conditionSlug}`,
      },
    ],
  };

  return (
    <PublicLayout>
      <JsonLd data={breadcrumbLd} />

      <section className="border-b border-border-botanical bg-surface-botanical py-12 sm:py-16">
        <div className="container-clinical max-w-5xl">
          <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-ink-secondary">
            <Link href="/" className="hover:text-brand-primary hover:underline">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link href="/our-expertise" className="hover:text-brand-primary hover:underline">
              Our Expertise
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-semibold text-brand-primary">{meta.conditionName}</span>
          </nav>
          <span className="section-eyebrow">{meta.categoryName}</span>
          <h1 className="mt-3 font-heading text-3xl font-extrabold text-ink-primary sm:text-4xl lg:text-5xl">
            {meta.conditionName}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-secondary">
            {data.description}
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="container-clinical grid max-w-6xl items-start gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <div className="rounded-2xl border border-border-subtle bg-white p-6 shadow-card sm:p-8">
              <h2 className="font-heading text-2xl font-bold text-ink-primary">
                About {meta.conditionName}
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {data.paragraphs.length > 0 ? (
                  data.paragraphs.map((p) => <p key={p.slice(0, 40)}>{p}</p>)
                ) : (
                  <p>{meta.shortSummary}</p>
                )}
              </div>
            </div>

            {/* Linked Procedure Card */}
            <div className="rounded-2xl border border-brand-primary-200 bg-brand-accent-soft p-6 sm:p-8">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-primary">
                Treatment &amp; Procedure Guide
              </span>
              <h2 className="mt-2 font-heading text-2xl font-bold text-ink-primary">
                {meta.procedureName}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {meta.shortSummary}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href={`/our-expertise/${meta.conditionSlug}/${meta.procedureSlug}`}
                  className="btn-primary"
                >
                  Read Full Procedure Guide
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link href="/book-now" className="btn-secondary">
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  Book Consultation
                </Link>
              </div>
            </div>

            <Link
              href="/our-expertise"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary hover:underline"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to all expertise
            </Link>
          </div>

          <div className="lg:col-span-5">
            <AppointmentForm
              compact
              sourcePage={`/our-expertise/${meta.conditionSlug}`}
              defaultService={
                meta.conditionName === 'Piles (Haemorrhoids)'
                  ? 'Piles (Haemorrhoids) / Laser Piles Treatment'
                  : 'General Surgical Consultation'
              }
            />
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
