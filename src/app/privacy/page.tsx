import type { Metadata } from 'next';
import { PublicLayout } from '@/components/PublicLayout';
import { CLINIC } from '@/data/site-content';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Privacy Policy | Akhil Clinic, Anna Nagar East, Chennai',
  description:
    'How Akhil Clinic, Anna Nagar East, Chennai, uses the details you share on this site, and who to contact. Covers forms, calls and WhatsApp.',
};

export default function PrivacyPage() {
  return (
    <PublicLayout>
      <section className="border-b border-border-botanical bg-surface-botanical py-12 sm:py-16">
        <div className="container-clinical max-w-3xl">
          <span className="section-eyebrow">Legal</span>
          <h1 className="mt-4 font-heading text-3xl font-extrabold text-ink-primary sm:text-4xl">
            Privacy Policy, Akhil Clinic
          </h1>
          <p className="mt-2 text-sm text-ink-secondary">Last updated: 20 December 2026</p>
        </div>
      </section>

      <article className="container-clinical max-w-3xl space-y-8 py-12 text-sm leading-relaxed text-ink-secondary sm:py-16 sm:text-base">
        <p>
          This website is run by {CLINIC.name}, {CLINIC.address.full}, and {CLINIC.doctor.name},{' '}
          {CLINIC.doctor.qualifications}, {CLINIC.doctor.registration} (&ldquo;we&rdquo;,
          &ldquo;us&rdquo;). This policy explains what we collect through this website and how
          we use it.
        </p>

        <section>
          <h2 className="font-heading text-xl font-bold text-ink-primary">
            Information We Collect
          </h2>
          <p className="mt-2">
            When you use the booking or call-back form, we collect the details you enter: your
            name, phone number, email (if provided), preferred day or time, and a short note
            about your concern. When you call or message us on WhatsApp, we see your phone
            number and what you send. The website may also record basic visit statistics that
            do not identify you.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-ink-primary">How We Use It</h2>
          <p className="mt-2">
            We use your details only to reply to your enquiry, arrange your appointment and
            contact you about your treatment. We do not send mass promotional messages to your
            number and we do not sell your information.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-ink-primary">Sharing</h2>
          <p className="mt-2">
            We share your details only with the services that run this website and our booking
            system, or when the law requires it.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-ink-primary">
            Keeping Your Information Safe
          </h2>
          <p className="mt-2">
            We take reasonable steps to protect your information and keep it only as long as
            needed for these purposes or as the law requires.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-ink-primary">Your Choices</h2>
          <p className="mt-2">
            You can ask what information we hold about you, ask us to correct it, or ask us to
            delete it, subject to legal record-keeping duties.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-ink-primary">Contact</h2>
          <p className="mt-2">
            For any privacy question, contact {CLINIC.name} by email at{' '}
            <a
              href={CLINIC.contact.mailtoHref}
              className="font-semibold text-brand-primary hover:underline"
            >
              {CLINIC.contact.email}
            </a>{' '}
            or by phone on{' '}
            <a
              href={CLINIC.contact.telHref}
              className="font-semibold text-brand-primary hover:underline"
            >
              {CLINIC.contact.phoneRaw}
            </a>
            .
          </p>
        </section>
      </article>
    </PublicLayout>
  );
}
