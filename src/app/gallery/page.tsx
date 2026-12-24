import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, Info } from 'lucide-react';
import { PublicLayout } from '@/components/PublicLayout';
import { ClinicInfoCard } from '@/components/ClinicInfoCard';
import { CLINIC, GALLERY_ITEMS } from '@/data/site-content';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Gallery, Akhil Clinic, Anna Nagar East, Chennai',
  description:
    'Clinic entrance, waiting area, and consultation environment overview for Akhil Clinic, Anna Nagar East, Chennai.',
};

export default function GalleryPage() {
  return (
    <PublicLayout>
      <section className="border-b border-border-botanical bg-surface-botanical py-14 sm:py-16">
        <div className="container-clinical max-w-4xl text-center">
          <span className="section-eyebrow">Gallery</span>
          <h1 className="mt-4 font-heading text-3xl font-extrabold text-ink-primary sm:text-4xl lg:text-5xl">
            Akhil Clinic Gallery, Anna Nagar East
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
            Overview of the clinic entrance, waiting area, and consultation environment. No
            patients are shown.
          </p>
          <div className="mx-auto mt-5 inline-flex max-w-2xl items-start gap-2 rounded-xl border border-brand-primary-100 bg-white px-4 py-3 text-left text-xs text-ink-secondary">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
            <span>
              Notice: Original photos of Akhil Clinic’s interior have not yet been uploaded to{' '}
              <code>akhilclinics.com/gallery</code>. Below are verified royalty-free
              illustrative medical environment images from Unsplash alongside Dr. P.K.
              Asokan’s authentic portrait.
            </span>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="container-clinical">
          {/* Authentic Doctor Feature */}
          <div className="mb-10 overflow-hidden rounded-3xl border border-brand-primary-100 bg-brand-accent-soft/50 shadow-card">
            <div className="grid items-center gap-6 md:grid-cols-12">
              <div className="relative aspect-[4/3] w-full md:col-span-5 md:aspect-auto md:h-full md:min-h-[280px]">
                <Image
                  src={CLINIC.doctor.portrait}
                  alt={CLINIC.doctor.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 42vw"
                  className="object-cover object-top"
                  priority
                />
              </div>
              <div className="p-6 sm:p-8 md:col-span-7">
                <span className="inline-block rounded-full bg-brand-primary px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                  Authentic Clinic Portrait
                </span>
                <h2 className="mt-3 font-heading text-2xl font-bold text-ink-primary">
                  {CLINIC.doctor.name} — Consultation Desk
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary sm:text-base">
                  Original verified photograph sourced from Akhil Clinic.{' '}
                  {CLINIC.doctor.qualifications}, {CLINIC.doctor.registration}. Consultations
                  Monday to Saturday in Tamil and English.
                </p>
                <Link href="/book-now" className="btn-primary mt-5">
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  Schedule a Visit
                </Link>
              </div>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY_ITEMS.map((item) => (
              <figure
                key={item.title}
                className="overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-card"
              >
                <div className="relative h-56 w-full bg-surface-soft">
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="p-5">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-primary">
                    {item.category}
                  </span>
                  <h3 className="mt-1 font-heading text-base font-bold text-ink-primary">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-ink-secondary">{item.description}</p>
                  <p className="mt-2 text-[11px] text-slate-400">{item.source}</p>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-12">
            <ClinicInfoCard showMap />
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
