import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ChevronRight, Phone, ShieldCheck } from 'lucide-react';
import { PublicLayout } from '@/components/PublicLayout';
import { AppointmentForm } from '@/components/AppointmentForm';
import { JsonLd } from '@/components/JsonLd';
import { PROCEDURE_DETAILS_MAP } from '@/data/articles-content';
import { ALL_EXPERTISE_ITEMS, CLINIC } from '@/data/site-content';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return ALL_EXPERTISE_ITEMS.map((item) => ({
    condition: item.conditionSlug,
    procedure: item.procedureSlug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ condition: string; procedure: string }>;
}): Promise<Metadata> {
  const { condition, procedure } = await params;
  const data = PROCEDURE_DETAILS_MAP[`${condition}/${procedure}`];
  if (!data) return { title: 'Procedure Not Found' };
  return {
    title: data.title,
    description: data.description,
  };
}

export default async function ProcedureDetailPage({
  params,
}: {
  params: Promise<{ condition: string; procedure: string }>;
}) {
  const { condition, procedure } = await params;
  const data = PROCEDURE_DETAILS_MAP[`${condition}/${procedure}`];
  const meta = ALL_EXPERTISE_ITEMS.find(
    (i) => i.conditionSlug === condition && i.procedureSlug === procedure
  );
  if (!data || !meta) notFound();

  const cleanHeading = data.title.replace(/\s*\|\s*Dr\. P\.K\. Asokan$/i, '').trim();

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
      {
        '@type': 'ListItem',
        position: 4,
        name: cleanHeading,
        item: `${CLINIC.domain}/our-expertise/${meta.conditionSlug}/${meta.procedureSlug}`,
      },
    ],
  };

  return (
    <PublicLayout>
      <JsonLd data={breadcrumbLd} />

      <section className="border-b border-border-botanical bg-surface-botanical py-12 sm:py-16">
        <div className="container-clinical max-w-6xl">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-ink-secondary"
          >
            <Link href="/" className="hover:text-brand-primary hover:underline">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link href="/our-expertise" className="hover:text-brand-primary hover:underline">
              Our Expertise
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link
              href={`/our-expertise/${meta.conditionSlug}`}
              className="hover:text-brand-primary hover:underline"
            >
              {meta.conditionName}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-semibold text-brand-primary">{meta.procedureName}</span>
          </nav>

          <span className="section-eyebrow">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            {meta.categoryName} · {CLINIC.doctor.name}
          </span>
          <h1 className="mt-3 font-heading text-3xl font-extrabold text-ink-primary sm:text-4xl lg:text-5xl">
            {cleanHeading}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-secondary">
            {data.description}
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="container-clinical grid max-w-6xl items-start gap-10 lg:grid-cols-12">
          <article className="space-y-8 lg:col-span-7">
            {data.sections.map((section, idx) => (
              <div
                key={`${section.heading}-${idx}`}
                className="rounded-2xl border border-border-subtle bg-white p-6 shadow-card sm:p-7"
              >
                {section.heading && (
                  <h2 className="font-heading text-xl font-bold text-ink-primary sm:text-2xl">
                    {section.heading}
                  </h2>
                )}
                <div className="mt-3 space-y-3.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
                  {section.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>
                {section.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2 text-sm text-ink-secondary sm:text-base">
                    {section.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-primary"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

            <div className="rounded-2xl border border-brand-primary-100 bg-brand-accent-soft p-6 text-sm text-ink-secondary">
              <p className="font-semibold text-ink-primary">Medical Education Notice</p>
              <p className="mt-1">
                This guide is for patient education and does not replace an in-person
                examination by a qualified surgeon. In a surgical emergency, proceed directly
                to the nearest hospital emergency department.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href={CLINIC.contact.telHref} className="btn-secondary text-xs">
                  <Phone className="h-3.5 w-3.5 text-brand-primary" aria-hidden="true" />
                  Call {CLINIC.contact.phoneDisplay}
                </a>
                <Link
                  href={`/our-expertise/${meta.conditionSlug}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-brand-primary hover:underline"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  About {meta.conditionName}
                </Link>
              </div>
            </div>
          </article>

          <aside className="lg:sticky lg:top-28 lg:col-span-5">
            <AppointmentForm
              compact
              sourcePage={`/our-expertise/${meta.conditionSlug}/${meta.procedureSlug}`}
            />
          </aside>
        </div>
      </section>
    </PublicLayout>
  );
}
