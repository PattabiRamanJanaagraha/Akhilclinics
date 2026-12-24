import Link from 'next/link';
import { ArrowLeft, Calendar } from 'lucide-react';
import { PublicLayout } from '@/components/PublicLayout';

export default function NotFound() {
  return (
    <PublicLayout>
      <section className="container-clinical flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <span className="section-eyebrow">404 · Page Not Found</span>
        <h1 className="mt-4 font-heading text-3xl font-extrabold text-ink-primary sm:text-4xl">
          We couldn&apos;t find that page
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-secondary sm:text-base">
          The page you are looking for may have moved or does not exist. Use the links below
          to return home or book a visit with Dr. P.K. Asokan.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <Link href="/book-now" className="btn-secondary">
            <Calendar className="h-4 w-4" />
            Book Appointment
          </Link>
        </div>
      </section>
    </PublicLayout>
  );
}
