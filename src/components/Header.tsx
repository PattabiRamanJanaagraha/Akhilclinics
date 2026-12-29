'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Calendar, Menu, Phone, X } from 'lucide-react';
import { CLINIC, NAV_LINKS } from '@/data/site-content';

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border-botanical bg-white/95 backdrop-blur-md">
      {/* Subtle top utility bar */}
      <div className="hidden border-b border-border-botanical/70 bg-surface-botanical sm:block">
        <div className="container-clinical flex h-9 items-center justify-between text-xs text-ink-secondary">
          <div className="flex items-center gap-4">
            <span className="font-medium text-brand-primary-deep">
              {CLINIC.timings.summary}
            </span>
            <span aria-hidden="true" className="text-border-subtle">
              |
            </span>
            <span>{CLINIC.address.landmark}, Anna Nagar East, Chennai</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={CLINIC.contact.telHref}
              className="inline-flex items-center gap-1.5 font-semibold text-brand-primary hover:text-brand-primary-hover"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              {CLINIC.contact.phoneDisplay}
            </a>
            <span className="text-ink-secondary">TNMC Reg. No. 45565</span>
          </div>
        </div>
      </div>

      {/* Main sticky nav bar */}
      <div className="container-clinical flex h-16 items-center justify-between gap-4 md:h-[72px]">
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-3 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2 rounded-lg"
        >
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-[#F7FCFC] p-1 ring-2 ring-brand-primary-100 transition-transform group-hover:scale-105 md:h-11 md:w-11">
            <div className="relative h-full w-full">
              <Image
                src={CLINIC.logoMark}
                alt={`${CLINIC.name} logo`}
                fill
                sizes="44px"
                className="object-contain"
                priority
              />
            </div>
          </div>
          <div className="min-w-0 leading-tight">
            <div className="truncate font-heading text-base font-bold text-ink-primary md:text-lg">
              {CLINIC.name}
            </div>
            <div className="truncate text-[11px] font-medium text-brand-primary md:text-xs">
              {CLINIC.doctor.name}, M.S. (Gen. Surgery)
            </div>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${isActive
                  ? 'bg-brand-primary-soft text-brand-primary'
                  : 'text-ink-secondary hover:bg-surface-botanical hover:text-ink-primary'
                  }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Primary CTA + mobile toggle */}
        <div className="flex items-center gap-2.5">
          <a
            href={CLINIC.contact.telHref}
            aria-label={`Call ${CLINIC.contact.phoneDisplay}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle text-brand-primary transition-colors hover:bg-brand-primary-soft md:hidden"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
          </a>
          <Link href="/book-now" className="btn-primary hidden sm:inline-flex">
            <Calendar className="h-4 w-4" aria-hidden="true" />
            Book Appointment
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle text-ink-primary transition-colors hover:bg-surface-soft lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu drawer */}
      {mobileOpen && (
        <div className="border-t border-border-subtle bg-white lg:hidden">
          <nav aria-label="Mobile navigation" className="container-clinical flex flex-col gap-1 py-4">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${isActive
                    ? 'bg-brand-primary-soft text-brand-primary'
                    : 'text-ink-primary hover:bg-surface-soft'
                    }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="mt-3 flex flex-col gap-2 border-t border-border-subtle pt-3">
              <Link
                href="/book-now"
                onClick={() => setMobileOpen(false)}
                className="btn-primary w-full"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Book Appointment
              </Link>
              <div className="grid grid-cols-2 gap-2">
                <a href={CLINIC.contact.telHref} className="btn-secondary w-full text-xs">
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  Call Clinic
                </a>
                <a
                  href={CLINIC.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp w-full text-xs"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
