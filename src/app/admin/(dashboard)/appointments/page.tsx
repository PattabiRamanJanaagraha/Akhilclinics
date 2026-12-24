'use client';

import { useCallback, useEffect, useState } from 'react';
import { Loader2, RefreshCw, Search, Trash2 } from 'lucide-react';
import { APPOINTMENT_STATUSES, AppointmentStatus } from '@/lib/validation';

interface AppointmentRow {
  id: string;
  patient_name: string;
  phone: string;
  email: string | null;
  department_or_service: string;
  doctor_name: string | null;
  preferred_date: string;
  preferred_time_slot: string;
  source_page: string;
  notes: string | null;
  status: AppointmentStatus;
  created_at: string;
}

const STATUS_BADGES: Record<AppointmentStatus, string> = {
  pending: 'bg-amber-50 text-amber-800 border-amber-200',
  confirmed: 'bg-blue-50 text-blue-800 border-blue-200',
  completed: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  cancelled: 'bg-red-50 text-red-800 border-red-200',
  no_show: 'bg-slate-100 text-slate-700 border-slate-200',
};

export default function AdminAppointmentsPage() {
  const [items, setItems] = useState<AppointmentRow[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AppointmentRow | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const fetchAppointments = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    const params = new URLSearchParams();
    if (statusFilter !== 'all') params.set('status', statusFilter);
    if (search.trim()) params.set('search', search.trim());
    if (fromDate) params.set('fromDate', fromDate);
    if (toDate) params.set('toDate', toDate);
    params.set('page', String(page));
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
      setLoading(false);
    }
  }, [statusFilter, search, fromDate, toDate, page]);

  useEffect(() => {
    void fetchAppointments();
  }, [fetchAppointments]);

  async function handleStatusChange(id: string, nextStatus: AppointmentStatus) {
    setUpdatingId(id);
    setErrorMsg(null);
    try {
      const res = await fetch(`/api/appointments/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });
      const json = await res.json();
      if (!res.ok || json.error) {
        setErrorMsg(json.error || 'Could not update status.');
        return;
      }
      setItems((prev) =>
        prev.map((row) => (row.id === id ? { ...row, status: json.data.status } : row))
      );
    } catch {
      setErrorMsg('Network error while updating appointment status.');
    } finally {
      setUpdatingId(null);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    setUpdatingId(deleteTarget.id);
    setErrorMsg(null);
    try {
      const res = await fetch(`/api/appointments/${deleteTarget.id}`, {
        method: 'DELETE',
      });
      const json = await res.json();
      if (!res.ok || json.error) {
        setErrorMsg(json.error || 'Failed to delete appointment.');
        return;
      }
      setDeleteTarget(null);
      await fetchAppointments();
    } catch {
      setErrorMsg('Network error while deleting appointment.');
    } finally {
      setUpdatingId(null);
    }
  }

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
          onClick={fetchAppointments}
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
            <option key={s} value={s} className="capitalize">
              {s.replace('_', ' ')}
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
                {items.map((row) => (
                  <tr key={row.id} className="align-top hover:bg-surface-soft/50">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-ink-primary">{row.patient_name}</p>
                      <p className="text-xs text-ink-secondary">{row.phone}</p>
                      {row.email && <p className="text-xs text-slate-400">{row.email}</p>}
                      {row.notes && (
                        <p className="mt-1.5 max-w-xs rounded bg-surface-soft px-2 py-1 text-xs text-ink-secondary">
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
                      <select
                        value={row.status}
                        disabled={updatingId === row.id}
                        onChange={(e) =>
                          handleStatusChange(row.id, e.target.value as AppointmentStatus)
                        }
                        aria-label={`Update status for ${row.patient_name}`}
                        className={`rounded-full border px-2.5 py-1 text-xs font-semibold capitalize focus:outline-none focus:ring-2 focus:ring-brand-primary/30 ${
                          STATUS_BADGES[row.status]
                        }`}
                      >
                        {APPOINTMENT_STATUSES.map((s) => (
                          <option key={s} value={s} className="bg-white text-ink-primary">
                            {s.replace('_', ' ')}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(row)}
                        aria-label={`Delete appointment for ${row.patient_name}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle text-slate-400 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-semantic-error"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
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

      {/* Delete confirmation modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-sm rounded-2xl border border-border-subtle bg-white p-6 shadow-xl">
            <h2 className="font-heading text-lg font-bold text-ink-primary">
              Delete Appointment?
            </h2>
            <p className="mt-2 text-sm text-ink-secondary">
              Remove appointment record for <strong>{deleteTarget.patient_name}</strong> (
              {deleteTarget.preferred_date})? This cannot be undone.
            </p>
            <div className="mt-5 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="btn-secondary text-xs"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                disabled={updatingId === deleteTarget.id}
                className="inline-flex items-center justify-center rounded-lg bg-semantic-error px-4 py-2 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-60"
              >
                {updatingId === deleteTarget.id ? 'Deleting...' : 'Delete Record'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
