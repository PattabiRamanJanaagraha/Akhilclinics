import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, ChevronRight } from 'lucide-react';
import { PublicLayout } from '@/components/PublicLayout';
import { FaqAccordion } from '@/components/FaqAccordion';
import { JsonLd } from '@/components/JsonLd';
import { BLOG_ARTICLES_MAP } from '@/data/articles-content';
import { BLOG_CARDS, CLINIC } from '@/data/site-content';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return BLOG_CARDS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = BLOG_ARTICLES_MAP[slug];
  if (!data) return { title: 'Article Not Found' };
  return {
    title: data.title,
    description: data.description,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = BLOG_ARTICLES_MAP[slug];
  const card = BLOG_CARDS.find((c) => c.slug === slug);
  if (!article || !card) notFound();

  const related = BLOG_CARDS.filter((c) => c.slug !== slug).slice(0, 3);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: article.title,
        description: article.description,
        datePublished: article.datePublished,
        author: { '@type': 'Person', name: CLINIC.doctor.name, url: CLINIC.domain },
      },
      ...(article.faqs.length > 0
        ? [
            {
              '@type': 'FAQPage',
              mainEntity: article.faqs.map((f) => ({
                '@type': 'Question',
                name: f.question,
                acceptedAnswer: { '@type': 'Answer', text: f.answer },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <PublicLayout>
      <JsonLd data={jsonLd} />

      <section className="border-b border-border-botanical bg-surface-botanical py-12 sm:py-16">
        <div className="container-clinical max-w-4xl">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-ink-secondary"
          >
            <Link href="/" className="hover:text-brand-primary hover:underline">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link href="/blog" className="hover:text-brand-primary hover:underline">
              Resources
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="truncate font-semibold text-brand-primary">{article.title}</span>
          </nav>

          <span className="section-eyebrow">
            {card.category} · {card.readMinutes} min read
          </span>
          <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-ink-primary sm:text-4xl lg:text-[42px]">
            {article.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-secondary">
            {article.description}
          </p>

          <div className="mt-6 flex items-center gap-3">
            <div className="relative h-10 w-10 overflow-hidden rounded-full ring-2 ring-brand-primary-100">
              <Image
                src={CLINIC.doctor.portrait}
                alt={CLINIC.doctor.name}
                fill
                sizes="40px"
                className="object-cover object-top"
              />
            </div>
            <div className="text-xs">
              <p className="font-semibold text-ink-primary">
                {CLINIC.doctor.name}, {CLINIC.doctor.qualifications}
              </p>
              <p className="text-ink-secondary">
                Published {article.datePublished} · Health education
              </p>
            </div>
          </div>
        </div>
      </section>

      <article className="container-clinical max-w-4xl py-12 sm:py-16">
        <div className="relative mb-10 h-64 w-full overflow-hidden rounded-3xl border border-border-subtle bg-surface-soft sm:h-80">
          <Image
            src={card.imageUrl}
            alt={article.title}
            fill
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover"
            priority
          />
        </div>

        <div className="space-y-9">
          {article.sections.map((section, idx) => (
            <section key={`${section.heading}-${idx}`} className="space-y-3.5">
              {section.heading && (
                <h2 className="font-heading text-2xl font-bold text-ink-primary">
                  {section.heading}
                </h2>
              )}
              {section.paragraphs.map((p, pIdx) => (
                <p
                  key={pIdx}
                  className="text-sm leading-relaxed text-ink-secondary sm:text-base sm:leading-7"
                >
                  {p}
                </p>
              ))}
              {section.bullets.length > 0 && (
                <ul className="space-y-2 rounded-2xl border border-border-botanical bg-surface-botanical p-5 text-sm text-ink-secondary sm:text-base">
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
            </section>
          ))}

          {article.sources.length > 0 && (
            <section className="rounded-2xl border border-border-subtle bg-surface-soft p-6">
              <h2 className="font-heading text-lg font-bold text-ink-primary">Sources</h2>
              <ol className="mt-3 space-y-1.5 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                {article.sources.map((src, i) => (
                  <li key={i}>{src}</li>
                ))}
              </ol>
            </section>
          )}

          {article.faqs.length > 0 && (
            <section className="pt-2">
              <h2 className="mb-4 font-heading text-2xl font-bold text-ink-primary">
                Frequently Asked Questions
              </h2>
              <FaqAccordion
                items={article.faqs.map((f) => ({ q: f.question, a: f.answer }))}
              />
            </section>
          )}

          <div className="rounded-2xl border border-brand-primary-200 bg-brand-accent-soft p-6 sm:p-8">
            <h2 className="font-heading text-xl font-bold text-ink-primary">
              Visit Akhil Clinic, Anna Nagar East
            </h2>
            <p className="mt-2 text-sm text-ink-secondary">
              {CLINIC.address.full} ({CLINIC.address.landmark}). {CLINIC.timings.summary}.{' '}
              {CLINIC.doctor.name}, {CLINIC.doctor.qualifications}, {CLINIC.doctor.shortReg}.
              This article is for education and does not replace a consultation.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/book-now" className="btn-primary">
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Book a Consultation
              </Link>
              <Link href="/blog" className="btn-secondary">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to all resources
              </Link>
            </div>
          </div>
        </div>

        {/* Related articles */}
        <section className="mt-14 border-t border-border-subtle pt-10">
          <h2 className="font-heading text-xl font-bold text-ink-primary">More Patient Guides</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/blog/${r.slug}`}
                className="rounded-xl border border-border-subtle bg-white p-4 shadow-card transition-colors hover:border-brand-accent"
              >
                <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-primary">
                  {r.category}
                </p>
                <h3 className="mt-1.5 font-heading text-sm font-bold text-ink-primary">
                  {r.title}
                </h3>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </PublicLayout>
  );
}
