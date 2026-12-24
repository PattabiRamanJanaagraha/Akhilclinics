'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import {
  CalendarCheck,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareText,
  X,
} from 'lucide-react';
import { CLINIC } from '@/data/site-content';

interface AdminUserSummary {
  full_name: string;
  email: string;
  role: string;
}

const SIDEBAR_LINKS = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/admin/appointments', label: 'Appointments', icon: CalendarCheck, exact: false },
  { href: '/admin/inquiries', label: 'Inquiries & Leads', icon: MessageSquareText, exact: false },
];

export function AdminShell({
  user,
  children,
}: {
  user: AdminUserSummary;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch('/api/admin/logout', { method: 'POST' });
    } finally {
      router.push('/admin/login');
      router.refresh();
    }
  }

  return (
    <div className="flex min-h-screen bg-surface-soft text-ink-primary">
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Fixed left sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-border-subtle bg-white transition-transform duration-200 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-border-subtle px-5">
          <Link href="/admin" className="flex items-center gap-2.5">
            <div className="relative h-8 w-8 overflow-hidden rounded-full border border-brand-primary-100 bg-brand-primary-soft">
              <Image
                src={CLINIC.logoMark}
                alt="Akhil Clinic"
                fill
                sizes="32px"
                className="object-contain p-1"
              />
            </div>
            <div className="leading-tight">
              <p className="font-heading text-sm font-bold text-ink-primary">Akhil Clinic</p>
              <p className="text-[11px] font-medium text-brand-primary">Admin Console</p>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
            className="rounded-lg p-1.5 text-ink-secondary hover:bg-surface-soft lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav aria-label="Admin navigation" className="flex-1 space-y-1 p-4">
          {SIDEBAR_LINKS.map((item) => {
            const isActive = item.exact
              ? pathname === item.href
              : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-brand-primary-soft text-brand-primary'
                    : 'text-ink-secondary hover:bg-surface-soft hover:text-ink-primary'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                {item.label}
              </Link>
            );
          })}

          <div className="pt-4">
            <Link
              href="/"
              target="_blank"
              className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-ink-secondary transition-colors hover:bg-surface-soft hover:text-ink-primary"
            >
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              View Public Site
            </Link>
          </div>
        </nav>

        <div className="border-t border-border-subtle p-4">
          <div className="mb-3 rounded-xl bg-surface-soft px-3.5 py-2.5">
            <p className="truncate text-sm font-semibold text-ink-primary">{user.full_name}</p>
            <p className="truncate text-xs text-ink-secondary">{user.email}</p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-border-subtle bg-white px-3.5 py-2 text-xs font-semibold text-ink-primary transition-colors hover:border-red-200 hover:bg-red-50 hover:text-semantic-error disabled:opacity-60"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            {loggingOut ? 'Signing out...' : 'Sign Out'}
          </button>
        </div>
      </aside>

      {/* Main content area */}
      <div className="flex min-w-0 flex-1 flex-col lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-border-subtle bg-white/95 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
              className="rounded-lg border border-border-subtle p-2 text-ink-primary hover:bg-surface-soft lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <span className="font-heading text-sm font-bold text-ink-primary sm:text-base">
              Operations &amp; Analytics
            </span>
          </div>
          <span className="rounded-full bg-brand-primary-soft px-3 py-1 text-xs font-semibold text-brand-primary capitalize">
            {user.role}
          </span>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
