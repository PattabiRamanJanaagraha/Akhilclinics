import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import { PublicLayout } from '@/components/PublicLayout';
import { BLOG_CARDS, CLINIC } from '@/data/site-content';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Resources — Patient Health Guides | Dr. P.K. Asokan',
  description:
    'Evidence-informed articles and surgical health resources from Dr. P.K. Asokan at Akhil Clinic, Anna Nagar East, Chennai.',
};

export default function BlogIndexPage() {
  return (
    <PublicLayout>
      <section className="border-b border-border-botanical bg-surface-botanical py-14 sm:py-16">
        <div className="container-clinical max-w-4xl text-center">
          <span className="section-eyebrow">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Patient Resources
          </span>
          <h1 className="mt-4 font-heading text-3xl font-extrabold text-ink-primary sm:text-4xl lg:text-5xl">
            Articles &amp; Health Resources
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
            Clear, plain-language surgical guides reviewed for patients of {CLINIC.name} by{' '}
            {CLINIC.doctor.name}, {CLINIC.doctor.qualifications}.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="container-clinical">
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {BLOG_CARDS.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-card transition-all hover:border-brand-accent hover:shadow-elevated"
              >
                <div className="relative h-48 w-full overflow-hidden bg-surface-soft">
                  <Image
                    src={post.imageUrl}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-primary">
                    {post.category} · {post.readMinutes} min read
                  </span>
                  <h2 className="mt-2 font-heading text-xl font-bold text-ink-primary transition-colors group-hover:text-brand-primary">
                    {post.title}
                  </h2>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-secondary">
                    {post.summary}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-border-subtle pt-4 text-xs">
                    <span className="text-ink-secondary">{post.datePublished}</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-brand-primary">
                      Read article
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
