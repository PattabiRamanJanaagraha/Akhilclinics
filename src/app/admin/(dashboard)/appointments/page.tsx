'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Eye, Loader2, RefreshCw, Search, X } from 'lucide-react';
import {
  APPOINTMENT_STATUS_BADGES,
  AppointmentDetailDrawer,
  AppointmentRecord,
} from '@/components/AppointmentDetailDrawer';
import { formatStatusLabel } from '@/lib/contact';
import { APPOINTMENT_STATUSES } from '@/lib/validation';

function syncAppointmentUrl(id: string | null) {
  if (typeof window === 'undefined') return;
  const url = new URL(window.location.href);
  if (id) {
    url.searchParams.set('appointment', id);
  } else {
    url.searchParams.delete('appointment');
  }
  const next = `${url.pathname}${url.search}${url.hash}`;
  window.history.replaceState(window.history.state, '', next);
}

export default function AdminAppointmentsPage() {
  const [items, setItems] = useState<AppointmentRecord[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Drawer & URL sync state
  const [selectedAppointmentId, setSelectedAppointmentId] = useState<string | null>(null);
  const [pendingSwitchId, setPendingSwitchId] = useState<string | null>(null);
  const [isDrawerDirty, setIsDrawerDirty] = useState(false);

  // Restore open drawer from ?appointment=<id> on initial mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const idFromUrl = params.get('appointment')?.trim();
    if (idFromUrl) {
      setSelectedAppointmentId(idFromUrl);
    }
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMsg(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
      toastTimerRef.current = null;
    }, 5000);
  }, []);

  const fetchAppointments = useCallback(
    async (options?: { silent?: boolean; targetPage?: number }) => {
      const silent = options?.silent ?? false;
      const effectivePage = options?.targetPage ?? page;
      if (!silent) {
        setLoading(true);
      }
      setErrorMsg(null);
      const params = new URLSearchParams();
      if (statusFilter !== 'all') params.set('status', statusFilter);
      if (search.trim()) params.set('search', search.trim());
      if (fromDate) params.set('fromDate', fromDate);
      if (toDate) params.set('toDate', toDate);
      params.set('page', String(effectivePage));
      params.set('limit', '20');

      try {
        const res = await fetch(`/api/appointments?${params.toString()}`, {
          cache: 'no-store',
        });
        const json = await res.json();
        if (!res.ok || json.error) {
          setErrorMsg(json.error || `Failed to load appointments (HTTP ${res.status}).`);
          return;
        }
        setItems(json.data.items);
        setTotal(json.data.pagination.total);
        setTotalPages(json.data.pagination.totalPages);
      } catch {
        setErrorMsg('Network error while loading appointments.');
      } finally {
        if (!silent) {
          setLoading(false);
        }
      }
    },
    [statusFilter, search, fromDate, toDate, page]
  );

  useEffect(() => {
    void fetchAppointments();
  }, [fetchAppointments]);

  const requestOpenAppointment = useCallback(
    (id: string) => {
      if (selectedAppointmentId === id) return;
      if (selectedAppointmentId && isDrawerDirty) {
        setPendingSwitchId(id);
        return;
      }
      setPendingSwitchId(null);
      setSelectedAppointmentId(id);
      syncAppointmentUrl(id);
    },
    [selectedAppointmentId, isDrawerDirty]
  );

  const handleCloseDrawer = useCallback(() => {
    setSelectedAppointmentId(null);
    setPendingSwitchId(null);
    setIsDrawerDirty(false);
    syncAppointmentUrl(null);
  }, []);

  const handleConfirmSwitch = useCallback((targetId: string) => {
    setPendingSwitchId(null);
    setIsDrawerDirty(false);
    setSelectedAppointmentId(targetId);
    syncAppointmentUrl(targetId);
  }, []);

  const handleCancelSwitch = useCallback(() => {
    setPendingSwitchId(null);
  }, []);

  const handleAppointmentUpdated = useCallback((updated: AppointmentRecord) => {
    setItems((prev) => prev.map((row) => (row.id === updated.id ? updated : row)));
  }, []);

  const handleAppointmentDeleted = useCallback(
    (deletedId: string) => {
      const wasLastOnPage = items.length === 1 && items[0]?.id === deletedId && page > 1;
      setSelectedAppointmentId(null);
      setPendingSwitchId(null);
      setIsDrawerDirty(false);
      syncAppointmentUrl(null);
      showToast('Appointment deleted.');

      setItems((prev) => prev.filter((row) => row.id !== deletedId));
      setTotal((prev) => Math.max(0, prev - 1));

      if (wasLastOnPage) {
        setPage((prev) => Math.max(1, prev - 1));
      } else {
        void fetchAppointments({ silent: true });
      }
    },
    [items, page, showToast, fetchAppointments]
  );

  const handleRowClick = useCallback(
    (e: React.MouseEvent<HTMLTableRowElement>, id: string) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('a, button, input, select, textarea, [data-no-row-click]')) {
        return;
      }
      const selection = window.getSelection()?.toString();
      if (selection && selection.trim().length > 0) {
        return;
      }
      requestOpenAppointment(id);
    },
    [requestOpenAppointment]
  );

  const handleRowKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTableRowElement>, id: string) => {
      if (e.target !== e.currentTarget) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        requestOpenAppointment(id);
      }
    },
    [requestOpenAppointment]
  );

  const initialSummary = useMemo(
    () =>
      selectedAppointmentId
        ? items.find((row) => row.id === selectedAppointmentId) ?? null
        : null,
    [items, selectedAppointmentId]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-ink-primary">
            Appointments Manager
          </h1>
          <p className="mt-1 text-sm text-ink-secondary">
            {total} total appointment record{total === 1 ? '' : 's'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => void fetchAppointments()}
          disabled={loading}
          className="btn-secondary text-xs"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {/* Filters */}
      <div className="grid gap-3 rounded-2xl border border-border-subtle bg-white p-4 shadow-card sm:grid-cols-2 lg:grid-cols-5">
        <div className="relative lg:col-span-2">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setPage(1);
              setSearch(e.target.value);
            }}
            placeholder="Search name, phone, email, service..."
            className="clinical-input pl-9"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => {
            setPage(1);
            setStatusFilter(e.target.value);
          }}
          className="clinical-input"
          aria-label="Filter by status"
        >
          <option value="all">All Statuses</option>
          {APPOINTMENT_STATUSES.map((s) => (
            <option key={s} value={s}>
              {formatStatusLabel(s)}
            </option>
          ))}
        </select>
        <input
          type="date"
          value={fromDate}
          onChange={(e) => {
            setPage(1);
            setFromDate(e.target.value);
          }}
          aria-label="From date"
          className="clinical-input"
        />
        <input
          type="date"
          value={toDate}
          onChange={(e) => {
            setPage(1);
            setToDate(e.target.value);
          }}
          aria-label="To date"
          className="clinical-input"
        />
      </div>

      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800"
        >
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-semantic-success" aria-hidden="true" />
            {toastMsg}
          </span>
          <button
            type="button"
            onClick={() => setToastMsg(null)}
            aria-label="Dismiss notification"
            className="rounded p-1 text-emerald-700 hover:bg-emerald-100"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {errorMsg && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-semantic-error"
        >
          {errorMsg}
        </div>
      )}

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-card">
        {loading ? (
          <div className="flex min-h-[200px] items-center justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-brand-primary" />
          </div>
        ) : items.length === 0 ? (
          <div className="p-10 text-center text-sm text-ink-secondary">
            No appointments match the current filters.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead className="bg-surface-soft text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                <tr>
                  <th className="px-5 py-3.5">Patient</th>
                  <th className="px-5 py-3.5">Service</th>
                  <th className="px-5 py-3.5">Preferred Slot</th>
                  <th className="px-5 py-3.5">Source</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {items.map((row) => {
                  const isActive = selectedAppointmentId === row.id;
                  return (
                    <tr
                      key={row.id}
                      tabIndex={0}
                      onClick={(e) => handleRowClick(e, row.id)}
                      onKeyDown={(e) => handleRowKeyDown(e, row.id)}
                      aria-selected={isActive}
                      className={`cursor-pointer align-top transition-colors focus:outline-none focus:ring-2 focus:ring-inset focus:ring-brand-primary/40 ${
                        isActive
                          ? 'border-l-4 border-l-brand-primary bg-brand-primary-soft/75'
                          : 'border-l-4 border-l-transparent hover:bg-brand-accent-soft'
                      }`}
                    >
                      <td className="px-5 py-4">
                        <p className="font-semibold text-ink-primary">{row.patient_name}</p>
                        <p className="text-xs text-ink-secondary">{row.phone}</p>
                        {row.email && <p className="text-xs text-slate-500">{row.email}</p>}
                        {row.notes && (
                          <p className="mt-1.5 max-w-xs truncate rounded bg-surface-soft px-2 py-1 text-xs text-ink-secondary">
                            {row.notes}
                          </p>
                        )}
                      </td>
                      <td className="px-5 py-4 text-xs font-medium text-ink-primary">
                        {row.department_or_service}
                      </td>
                      <td className="px-5 py-4 text-xs">
                        <p className="font-semibold text-ink-primary">{row.preferred_date}</p>
                        <p className="text-ink-secondary">{row.preferred_time_slot}</p>
                      </td>
                      <td className="px-5 py-4">
                        <code className="rounded bg-surface-soft px-2 py-0.5 text-[11px] text-ink-secondary">
                          {row.source_page}
                        </code>
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${
                            APPOINTMENT_STATUS_BADGES[row.status]
                          }`}
                        >
                          {formatStatusLabel(row.status)}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            requestOpenAppointment(row.id);
                          }}
                          aria-label={`View details for ${row.patient_name}`}
                          className={`inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-1 ${
                            isActive
                              ? 'border-brand-primary bg-brand-primary text-white hover:bg-brand-primary-hover'
                              : 'border-brand-primary/40 bg-white text-brand-primary hover:border-brand-primary hover:bg-brand-primary-soft'
                          }`}
                        >
                          <Eye className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>View</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-border-subtle px-5 py-3 text-xs text-ink-secondary">
            <span>
              Page {page} of {totalPages}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
                className="btn-secondary px-3 py-1.5 text-xs"
              >
                Previous
              </button>
              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="btn-secondary px-3 py-1.5 text-xs"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Right-hand slide-over detail drawer */}
      <AppointmentDetailDrawer
        appointmentId={selectedAppointmentId}
        initialSummary={initialSummary}
        onClose={handleCloseDrawer}
        onUpdated={handleAppointmentUpdated}
        onDeleted={handleAppointmentDeleted}
        pendingSwitchId={pendingSwitchId}
        onConfirmSwitch={handleConfirmSwitch}
        onCancelSwitch={handleCancelSwitch}
        onDirtyChange={setIsDrawerDirty}
      />
    </div>
  );
}
