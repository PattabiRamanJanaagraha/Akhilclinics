import type { Metadata } from 'next';
import { ClipboardCheck, Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { PublicLayout } from '@/components/PublicLayout';
import { AppointmentForm } from '@/components/AppointmentForm';
import { ClinicInfoCard } from '@/components/ClinicInfoCard';
import { FaqAccordion } from '@/components/FaqAccordion';
import { JsonLd } from '@/components/JsonLd';
import { BOOKING_FAQS, CLINIC } from '@/data/site-content';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Book an Appointment, Akhil Clinic, Anna Nagar East, Chennai',
  description:
    'Book a visit with Dr. P.K. Asokan at Akhil Clinic, Anna Nagar East, Chennai, or walk in Mon to Sat. Timings, consultation fees, address and landmark.',
};

const clinicLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: CLINIC.domain },
        { '@type': 'ListItem', position: 2, name: 'Book Now', item: `${CLINIC.domain}/book-now` },
      ],
    },
    {
      '@type': 'MedicalClinic',
      '@id': `${CLINIC.domain}/book-now#clinic`,
      name: 'AKHIL CLINIC',
      url: `${CLINIC.domain}/book-now`,
      telephone: '+919443461752',
      address: {
        '@type': 'PostalAddress',
        streetAddress: CLINIC.address.line1,
        addressLocality: 'Chennai',
        addressRegion: 'Tamil Nadu',
        postalCode: '600102',
        addressCountry: 'IN',
      },
    },
  ],
};

export default function BookNowPage() {
  return (
    <PublicLayout>
      <JsonLd data={clinicLd} />

      <section className="border-b border-border-botanical bg-surface-botanical py-12 sm:py-16">
        <div className="container-clinical max-w-4xl text-center">
          <span className="section-eyebrow">Appointments &amp; Walk-ins</span>
          <h1 className="mt-4 font-heading text-3xl font-extrabold text-ink-primary sm:text-4xl lg:text-5xl">
            Book an Appointment with Dr. P.K. Asokan
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
            {CLINIC.doctor.qualifications} · {CLINIC.doctor.shortReg}. Akhil Clinic, Anna
            Nagar East, Chennai. Walk in or request a time, Monday to Saturday.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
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
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="container-clinical grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <AppointmentForm sourcePage="/book-now" />

            {/* Professional Consultation Fees */}
            <div className="mt-8 rounded-2xl border border-border-botanical bg-surface-soft p-6 sm:p-7">
              <span className="section-eyebrow">Fees</span>
              <h2 className="mt-3 font-heading text-2xl font-bold text-ink-primary">
                Professional Consultation Fees
              </h2>
              <p className="mt-2 text-sm text-ink-secondary">
                A new consultation fee covers 3 days and a follow-up fee covers 7 days. A
                second opinion is Rs 700, and a review of reports alone is Rs 400.
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {CLINIC.fees.map((fee) => (
                  <div
                    key={fee.label}
                    className="flex items-center justify-between rounded-xl border border-border-subtle bg-white p-4"
                  >
                    <div>
                      <p className="text-sm font-semibold text-ink-primary">{fee.label}</p>
                      <p className="text-xs text-ink-secondary">{fee.note}</p>
                    </div>
                    <span className="font-heading text-lg font-extrabold text-brand-primary">
                      {fee.amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <ClinicInfoCard showMap />

            <div className="rounded-2xl border border-brand-primary-100 bg-brand-accent-soft/70 p-6">
              <div className="flex items-center gap-2 text-brand-primary">
                <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
                <h2 className="font-heading text-lg font-bold text-ink-primary">
                  Before You Come
                </h2>
              </div>
              <ul className="mt-3 space-y-2 text-sm text-ink-secondary">
                <li>• Earlier prescriptions and discharge summaries</li>
                <li>• Ultrasound, CT, blood test, or biopsy reports</li>
                <li>• List of medicines you take (especially blood thinners)</li>
                <li>• Family members are welcome to join the consultation</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-border-subtle bg-white p-6 text-sm text-ink-secondary">
              <div className="flex items-center gap-2 font-semibold text-ink-primary">
                <Clock className="h-4 w-4 text-brand-primary" aria-hidden="true" />
                Sunday &amp; Holidays
              </div>
              <p className="mt-1.5">{CLINIC.timings.sundayNote}</p>
              <div className="mt-3 flex items-center gap-2 font-semibold text-ink-primary">
                <MapPin className="h-4 w-4 text-brand-primary" aria-hidden="true" />
                Landmark &amp; Parking
              </div>
              <p className="mt-1.5">
                {CLINIC.address.landmark}, Anna Nagar East. {CLINIC.address.note}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border-botanical bg-surface-botanical py-14">
        <div className="container-clinical max-w-4xl">
          <h2 className="text-center font-heading text-2xl font-bold text-ink-primary sm:text-3xl">
            Booking Questions
          </h2>
          <div className="mt-8">
            <FaqAccordion items={BOOKING_FAQS} />
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
