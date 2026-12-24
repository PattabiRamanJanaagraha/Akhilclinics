import type { Metadata } from 'next';
import { PublicLayout } from '@/components/PublicLayout';
import { CLINIC } from '@/data/site-content';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Terms of Use | Akhil Clinic, Anna Nagar East, Chennai',
  description:
    'Terms for using the Akhil Clinic website, Anna Nagar East, Chennai. Health pages are for education and do not replace a consultation.',
};

export default function TermsPage() {
  return (
    <PublicLayout>
      <section className="border-b border-border-botanical bg-surface-botanical py-12 sm:py-16">
        <div className="container-clinical max-w-3xl">
          <span className="section-eyebrow">Legal</span>
          <h1 className="mt-4 font-heading text-3xl font-extrabold text-ink-primary sm:text-4xl">
            Terms of Use, Akhil Clinic
          </h1>
          <p className="mt-2 text-sm text-ink-secondary">Last updated: 20 December 2026</p>
        </div>
      </section>

      <article className="container-clinical max-w-3xl space-y-8 py-12 text-sm leading-relaxed text-ink-secondary sm:py-16 sm:text-base">
        <p>
          These terms apply to your use of this website, run by {CLINIC.name},{' '}
          {CLINIC.address.full}, and {CLINIC.doctor.name}, {CLINIC.doctor.qualifications},{' '}
          {CLINIC.doctor.registration}.
        </p>

        <section>
          <h2 className="font-heading text-xl font-bold text-ink-primary">
            Health Information Is for Education
          </h2>
          <p className="mt-2">
            The pages on this website are for education. They do not replace a consultation with
            a qualified doctor, and they cannot diagnose or treat you. In an emergency, go to
            the nearest hospital emergency department.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-ink-primary">Appointments</h2>
          <p className="mt-2">
            Sending the booking or call-back form is a request for an appointment. It is
            confirmed only when the clinic contacts you. Walk-in patients are also seen during
            clinic hours.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-ink-primary">Fees</h2>
          <p className="mt-2">
            Consultation fees are those charged at the clinic on the day of your visit. The cost
            of a procedure depends on your condition and is explained at the consultation.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-ink-primary">
            No Promise of Results
          </h2>
          <p className="mt-2">
            Every patient is different. We do not promise any particular result from a
            consultation, test or procedure.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-ink-primary">
            Content Ownership
          </h2>
          <p className="mt-2">
            The text and images on this website belong to {CLINIC.name} and may not be copied or
            reused without permission.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-ink-primary">Changes</h2>
          <p className="mt-2">
            We may update these terms. The date at the top shows the latest version.
          </p>
        </section>
      </article>
    </PublicLayout>
  );
}
