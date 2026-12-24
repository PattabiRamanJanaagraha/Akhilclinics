'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Loader2,
  MessageSquareText,
  RefreshCw,
  TrendingUp,
} from 'lucide-react';

interface AnalyticsData {
  totalBookings: number;
  pendingBookings: number;
  confirmedBookings: number;
  completedVisits: number;
  cancelledBookings: number;
  noShowBookings: number;
  totalInquiries: number;
  pendingInquiries: number;
  convertedInquiries: number;
  bookingCompletionRate: number;
  inquiryConversionRate: number;
  bookingsByService: { service: string; count: number }[];
  dailyTrend: { day: string; bookings: number; inquiries: number }[];
}

export default function AdminOverviewPage() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadAnalytics = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/admin/analytics', { cache: 'no-store' });
      const json = await res.json();
      if (!res.ok || json.error) {
        setErrorMsg(json.error || `Failed to load analytics (HTTP ${res.status}).`);
        return;
      }
      setData(json.data);
    } catch {
      setErrorMsg('Network error while loading dashboard analytics.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadAnalytics();
  }, [loadAnalytics]);

  const maxTrend = Math.max(
    1,
    ...(data?.dailyTrend.flatMap((d) => [d.bookings, d.inquiries]) || [1])
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-ink-primary">
            Clinic Overview
          </h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Live appointment bookings, patient inquiries, and conversion metrics from
            PostgreSQL.
          </p>
        </div>
        <button
          type="button"
          onClick={loadAnalytics}
          disabled={loading}
          className="btn-secondary text-xs"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium text-semantic-error"
        >
          {errorMsg}
        </div>
      )}

      {loading && !data ? (
        <div className="flex min-h-[260px] items-center justify-center rounded-2xl border border-border-subtle bg-white">
          <Loader2 className="h-6 w-6 animate-spin text-brand-primary" />
        </div>
      ) : data ? (
        <>
          {/* KPI Row */}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-2xl border border-border-subtle bg-white p-5 shadow-card">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                  Total Bookings
                </span>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-primary-soft text-brand-primary">
                  <CalendarCheck className="h-4 w-4" />
                </div>
              </div>
              <p className="mt-3 font-heading text-3xl font-extrabold text-ink-primary">
                {data.totalBookings}
              </p>
              <p className="mt-1 text-xs text-ink-secondary">
                {data.pendingBookings} pending · {data.confirmedBookings} confirmed
              </p>
            </div>

            <div className="rounded-2xl border border-border-subtle bg-white p-5 shadow-card">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                  Pending Inquiries
                </span>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-semantic-warning">
                  <MessageSquareText className="h-4 w-4" />
                </div>
              </div>
              <p className="mt-3 font-heading text-3xl font-extrabold text-ink-primary">
                {data.pendingInquiries}
              </p>
              <p className="mt-1 text-xs text-ink-secondary">
                Out of {data.totalInquiries} total inquiries
              </p>
            </div>

            <div className="rounded-2xl border border-border-subtle bg-white p-5 shadow-card">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                  Completed Visits
                </span>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-semantic-success">
                  <CheckCircle2 className="h-4 w-4" />
                </div>
              </div>
              <p className="mt-3 font-heading text-3xl font-extrabold text-ink-primary">
                {data.completedVisits}
              </p>
              <p className="mt-1 text-xs text-ink-secondary">
                Booking completion rate:{' '}
                <strong className="text-semantic-success">
                  {data.bookingCompletionRate}%
                </strong>
              </p>
            </div>

            <div className="rounded-2xl border border-border-subtle bg-white p-5 shadow-card">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                  Inquiry Conversion
                </span>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-semantic-info">
                  <TrendingUp className="h-4 w-4" />
                </div>
              </div>
              <p className="mt-3 font-heading text-3xl font-extrabold text-ink-primary">
                {data.inquiryConversionRate}%
              </p>
              <p className="mt-1 text-xs text-ink-secondary">
                {data.convertedInquiries} converted to appointments
              </p>
            </div>
          </div>

          {/* 14-day Trend CSS Bar Chart + Quick Actions */}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-border-subtle bg-white p-6 shadow-card lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-heading text-lg font-bold text-ink-primary">
                    14-Day Bookings vs. Inquiries
                  </h2>
                  <p className="text-xs text-ink-secondary">
                    Daily submissions recorded over the past two weeks
                  </p>
                </div>
                <div className="flex items-center gap-4 text-xs font-medium">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm bg-brand-primary" />
                    Bookings
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm bg-brand-accent" />
                    Inquiries
                  </span>
                </div>
              </div>

              <div className="mt-6 flex h-56 items-end gap-1.5 overflow-x-auto border-b border-border-subtle pb-2">
                {data.dailyTrend.map((d) => {
                  const bHeight = Math.round((d.bookings / maxTrend) * 100);
                  const iHeight = Math.round((d.inquiries / maxTrend) * 100);
                  const label = d.day.slice(5);
                  return (
                    <div
                      key={d.day}
                      className="flex min-w-[28px] flex-1 flex-col items-center justify-end gap-1"
                      title={`${d.day}: ${d.bookings} bookings, ${d.inquiries} inquiries`}
                    >
                      <div className="flex h-44 w-full items-end justify-center gap-0.5">
                        <div
                          className="w-2.5 rounded-t bg-brand-primary transition-all sm:w-3"
                          style={{ height: `${Math.max(d.bookings > 0 ? 6 : 1, bHeight)}%` }}
                        />
                        <div
                          className="w-2.5 rounded-t bg-brand-accent transition-all sm:w-3"
                          style={{ height: `${Math.max(d.inquiries > 0 ? 6 : 1, iHeight)}%` }}
                        />
                      </div>
                      <span className="text-[10px] font-medium text-ink-secondary">{label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-4 lg:col-span-4">
              <div className="rounded-2xl border border-border-subtle bg-white p-6 shadow-card">
                <h2 className="font-heading text-lg font-bold text-ink-primary">
                  Rate Formulas
                </h2>
                <div className="mt-3 space-y-3 text-xs text-ink-secondary">
                  <div className="rounded-xl bg-surface-soft p-3">
                    <p className="font-semibold text-ink-primary">Booking Completion Rate</p>
                    <p className="mt-0.5">Completed Visits ÷ Total Bookings × 100</p>
                  </div>
                  <div className="rounded-xl bg-surface-soft p-3">
                    <p className="font-semibold text-ink-primary">
                      Inquiry-to-Booking Conversion Rate
                    </p>
                    <p className="mt-0.5">Converted Inquiries ÷ Total Inquiries × 100</p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-brand-primary-100 bg-brand-accent-soft p-6">
                <h2 className="font-heading text-base font-bold text-ink-primary">
                  Quick Management
                </h2>
                <div className="mt-3 flex flex-col gap-2">
                  <Link
                    href="/admin/appointments"
                    className="btn-primary justify-between text-xs"
                  >
                    Manage Appointments
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/admin/inquiries"
                    className="btn-secondary justify-between text-xs"
                  >
                    Review &amp; Convert Inquiries
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Service Demand Table */}
          <div className="overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-card">
            <div className="border-b border-border-subtle px-6 py-4">
              <h2 className="font-heading text-lg font-bold text-ink-primary">
                Service Demand Breakdown
              </h2>
            </div>
            {data.bookingsByService.length === 0 ? (
              <p className="p-6 text-sm text-ink-secondary">
                No appointments recorded yet. Bookings submitted from the public site will
                appear here.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-surface-soft text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                    <tr>
                      <th className="px-6 py-3">Department / Service</th>
                      <th className="px-6 py-3">Bookings</th>
                      <th className="px-6 py-3">Share</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-subtle">
                    {data.bookingsByService.map((row) => {
                      const pct =
                        data.totalBookings > 0
                          ? Math.round((row.count / data.totalBookings) * 100)
                          : 0;
                      return (
                        <tr key={row.service}>
                          <td className="px-6 py-3.5 font-medium text-ink-primary">
                            {row.service}
                          </td>
                          <td className="px-6 py-3.5 font-semibold text-brand-primary">
                            {row.count}
                          </td>
                          <td className="px-6 py-3.5">
                            <div className="flex items-center gap-3">
                              <div className="h-2 w-28 overflow-hidden rounded-full bg-surface-soft">
                                <div
                                  className="h-full rounded-full bg-brand-primary"
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                              <span className="text-xs font-medium text-ink-secondary">
                                {pct}%
                              </span>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      ) : null}
    </div>
  );
}
