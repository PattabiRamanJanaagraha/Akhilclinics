import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Calendar } from 'lucide-react';
import { PublicLayout } from '@/components/PublicLayout';
import { ClinicInfoCard } from '@/components/ClinicInfoCard';
import { CLINIC, EXPERTISE_CATEGORIES } from '@/data/site-content';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: "Dr. P.K. Asokan's Expertise — Conditions & Procedures",
  description:
    'The conditions Dr. P.K. Asokan treats at Akhil Clinic, Anna Nagar East, Chennai — browse by category and open a condition or procedure to learn more.',
};

export default function OurExpertisePage() {
  return (
    <PublicLayout>
      <section className="border-b border-border-botanical bg-surface-botanical py-14 sm:py-16">
        <div className="container-clinical max-w-4xl text-center">
          <span className="section-eyebrow">Our Expertise</span>
          <h1 className="mt-4 font-heading text-3xl font-extrabold text-ink-primary sm:text-4xl lg:text-5xl">
            Surgical Conditions &amp; Treatments
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
            Browse all 10 conditions and surgical procedures offered under {CLINIC.doctor.name}
            , {CLINIC.doctor.qualifications}, at {CLINIC.name}, Chennai.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="container-clinical space-y-14">
          {EXPERTISE_CATEGORIES.map((category) => (
            <div
              key={category.id}
              className="overflow-hidden rounded-3xl border border-border-botanical bg-white shadow-card"
            >
              <div className="grid gap-0 lg:grid-cols-12">
                <div className="relative min-h-[220px] bg-brand-primary-soft lg:col-span-4">
                  <Image
                    src={category.imageUrl}
                    alt={`${category.name} care at Akhil Clinic`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-primary-dark/80 via-brand-primary-dark/30 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <h2 className="font-heading text-2xl font-extrabold text-white">
                      {category.name}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-emerald-50/90 sm:text-sm">
                      {category.description}
                    </p>
                  </div>
                </div>

                <div className="grid gap-4 p-6 sm:grid-cols-2 lg:col-span-8 lg:p-8">
                  {category.items.map((item) => (
                    <div
                      key={item.conditionSlug}
                      className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface-soft p-5 transition-colors hover:border-brand-accent hover:bg-brand-accent-soft/40"
                    >
                      <div>
                        <Link
                          href={`/our-expertise/${item.conditionSlug}`}
                          className="text-xs font-semibold uppercase tracking-wider text-brand-primary hover:underline"
                        >
                          {item.conditionName}
                        </Link>
                        <h3 className="mt-1.5 font-heading text-lg font-bold text-ink-primary">
                          <Link
                            href={`/our-expertise/${item.conditionSlug}/${item.procedureSlug}`}
                            className="hover:text-brand-primary"
                          >
                            {item.procedureName}
                          </Link>
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                          {item.shortSummary}
                        </p>
                      </div>
                      <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold">
                        <Link
                          href={`/our-expertise/${item.conditionSlug}`}
                          className="inline-flex items-center gap-1 text-ink-secondary hover:text-brand-primary hover:underline"
                        >
                          Condition guide
                        </Link>
                        <Link
                          href={`/our-expertise/${item.conditionSlug}/${item.procedureSlug}`}
                          className="inline-flex items-center gap-1 text-brand-primary hover:underline"
                        >
                          Procedure details
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}

          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="rounded-2xl border border-brand-primary-100 bg-brand-accent-soft p-7 lg:col-span-5">
              <h2 className="font-heading text-2xl font-bold text-ink-primary">
                Unsure Which Consultation You Need?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                Dr. P.K. Asokan examines you carefully and explains all non-surgical and
                surgical options in plain words (Tamil and English) before any decision.
              </p>
              <Link href="/book-now" className="btn-primary mt-5">
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Book a General Consultation
              </Link>
            </div>
            <div className="lg:col-span-7">
              <ClinicInfoCard />
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
