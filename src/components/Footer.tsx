import Image from 'next/image';
import Link from 'next/link';
import { Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { CLINIC, FOOTER_LINKS } from '@/data/site-content';

export function Footer() {
  return (
    <footer className="border-t border-border-botanical bg-brand-primary-dark text-white">
      <div className="container-clinical py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Credentials */}
          <div className="space-y-4 lg:col-span-1">
            <div className="flex items-center gap-3">
              <div className="relative h-11 w-11 overflow-hidden rounded-full bg-white p-0.5">
                <Image
                  src={CLINIC.logoMark}
                  alt={`${CLINIC.name} mark`}
                  fill
                  sizes="44px"
                  className="object-contain p-1"
                />
              </div>
              <div>
                <p className="font-heading text-lg font-bold text-white">{CLINIC.name}</p>
                <p className="text-xs text-brand-primary-200">{CLINIC.doctor.name}</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-emerald-100/90">
              {CLINIC.doctor.name}, {CLINIC.doctor.qualifications}.{' '}
              {CLINIC.doctor.registration}. General and laparoscopic surgical consultations
              in Tamil and English.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-emerald-50">
              <span>{CLINIC.doctor.experienceYears} Years in Surgery</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-heading text-sm font-bold uppercase tracking-wider text-brand-primary-200">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-emerald-50/90 transition-colors hover:text-white hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Timings & Visit */}
          <div>
            <h3 className="mb-4 font-heading text-sm font-bold uppercase tracking-wider text-brand-primary-200">
              Clinic Timings
            </h3>
            <div className="space-y-2.5 text-sm text-emerald-50/90">
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">{CLINIC.timings.days}</p>
                  <p>Morning: {CLINIC.timings.morning}</p>
                  <p>Evening: {CLINIC.timings.evening}</p>
                  <p className="mt-1 text-xs text-emerald-200/80">
                    {CLINIC.timings.closedBreak}
                  </p>
                </div>
              </div>
              <p className="pt-1 text-xs text-emerald-200/80">
                Walk-ins and appointments welcome. Please call before visiting on Sundays or
                public holidays.
              </p>
            </div>
          </div>

          {/* Address & Contact */}
          <div>
            <h3 className="mb-4 font-heading text-sm font-bold uppercase tracking-wider text-brand-primary-200">
              Contact & Location
            </h3>
            <ul className="space-y-3 text-sm text-emerald-50/90">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" aria-hidden="true" />
                <div>
                  <p>{CLINIC.address.line1}</p>
                  <p>{CLINIC.address.line2}</p>
                  <p className="text-xs text-emerald-200/80">{CLINIC.address.landmark}</p>
                  <a
                    href={CLINIC.address.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-brand-primary-200 hover:text-white hover:underline"
                  >
                    Get directions
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-brand-accent" aria-hidden="true" />
                <a
                  href={CLINIC.contact.telHref}
                  className="font-medium text-white hover:underline"
                >
                  {CLINIC.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-brand-accent" aria-hidden="true" />
                <a
                  href={CLINIC.contact.mailtoHref}
                  className="break-all hover:text-white hover:underline"
                >
                  {CLINIC.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-emerald-200/80 sm:flex-row">
          <p>© {new Date().getFullYear()} {CLINIC.doctor.name} · {CLINIC.name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-white hover:underline">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white hover:underline">
              Terms of Use
            </Link>
            <Link href="/admin/login" className="hover:text-white hover:underline">
              Staff Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
