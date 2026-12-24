'use client';

import { FormEvent, useCallback, useEffect, useState } from 'react';
import { CalendarPlus, Loader2, RefreshCw, Search } from 'lucide-react';
import { CLINIC, SERVICE_DROPDOWN_OPTIONS } from '@/data/site-content';
import { INQUIRY_STATUSES, InquiryStatus } from '@/lib/validation';

interface InquiryRow {
  id: string;
  full_name: string;
  phone: string;
  email: string | null;
  subject: string | null;
  message: string;
  source_page: string;
  status: InquiryStatus;
  converted_appointment_id: string | null;
  created_at: string;
}

const STATUS_BADGES: Record<InquiryStatus, string> = {
  new: 'bg-blue-50 text-blue-800 border-blue-200',
  contacted: 'bg-amber-50 text-amber-800 border-amber-200',
  converted: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  closed: 'bg-slate-100 text-slate-700 border-slate-200',
};

export default function AdminInquiriesPage() {
  const [items, setItems] = useState<InquiryRow[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Convert modal state
  const [convertTarget, setConvertTarget] = useState<InquiryRow | null>(null);
  const [convertDate, setConvertDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [convertSlot, setConvertSlot] = useState(CLINIC.timeSlots[0]);
  const [convertService, setConvertService] = useState(SERVICE_DROPDOWN_OPTIONS[0]);
  const [converting, setConverting] = useState(false);

  const fetchInquiries = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    const params = new URLSearchParams();
    if (statusFilter !== 'all') params.set('status', statusFilter);
    if (search.trim()) params.set('search', search.trim());
    params.set('page', String(page));
    params.set('limit', '20');

    try {
      const res = await fetch(`/api/inquiries?${params.toString()}`, { cache: 'no-store' });
      const json = await res.json();
      if (!res.ok || json.error) {
        setErrorMsg(json.error || `Failed to load inquiries (HTTP ${res.status}).`);
        return;
      }
      setItems(json.data.items);
      setTotal(json.data.pagination.total);
      setTotalPages(json.data.pagination.totalPages);
    } catch {
      setErrorMsg('Network error while loading inquiries.');
    } finally {
      setLoading(false);
    }
  }, [statusFilter, search, page]);

  useEffect(() => {
    void fetchInquiries();
  }, [fetchInquiries]);

  async function handleStatusChange(id: string, nextStatus: InquiryStatus) {
    setUpdatingId(id);
    setErrorMsg(null);
    try {
      const res = await fetch(`/api/inquiries/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });
      const json = await res.json();
      if (!res.ok || json.error) {
        setErrorMsg(json.error || 'Could not update inquiry status.');
        return;
      }
      setItems((prev) =>
        prev.map((row) => (row.id === id ? { ...row, status: json.data.status } : row))
      );
    } catch {
      setErrorMsg('Network error while updating inquiry.');
    } finally {
      setUpdatingId(null);
    }
  }

  async function handleConvertSubmit(e: FormEvent) {
    e.preventDefault();
    if (!convertTarget) return;
    setConverting(true);
    setErrorMsg(null);

    try {
      // 1. Create appointment record
      const apptRes = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patient_name: convertTarget.full_name,
          phone: convertTarget.phone,
          email: convertTarget.email || undefined,
          department_or_service: convertService,
          doctor_name: CLINIC.doctor.name,
          preferred_date: convertDate,
          preferred_time_slot: convertSlot,
          source_page: `${convertTarget.source_page} (converted)`,
          notes: `Converted from inquiry: ${convertTarget.message}`,
        }),
      });
      const apptJson = await apptRes.json();
      if (!apptRes.ok || apptJson.error) {
        setErrorMsg(apptJson.error || 'Failed to create appointment.');
        return;
      }

      // 2. Link converted_appointment_id on inquiry
      const inqRes = await fetch(`/api/inquiries/${convertTarget.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: 'converted',
          converted_appointment_id: apptJson.data.id,
        }),
      });
      const inqJson = await inqRes.json();
      if (!inqRes.ok || inqJson.error) {
        setErrorMsg(inqJson.error || 'Appointment created, but failed to link inquiry.');
        return;
      }

      setConvertTarget(null);
      await fetchInquiries();
    } catch {
      setErrorMsg('Network error during conversion.');
    } finally {
      setConverting(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-ink-primary">
            Inquiries &amp; Conversions
          </h1>
          <p className="mt-1 text-sm text-ink-secondary">
            {total} total call-back &amp; inquiry record{total === 1 ? '' : 's'}
          </p>
        </div>
        <button
          type="button"
          onClick={fetchInquiries}
          disabled={loading}
          className="btn-secondary text-xs"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {/* Filters */}
      <div className="grid gap-3 rounded-2xl border border-border-subtle bg-white p-4 shadow-card sm:grid-cols-3">
        <div className="relative sm:col-span-2">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setPage(1);
              setSearch(e.target.value);
            }}
            placeholder="Search name, phone, subject, message..."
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
          aria-label="Filter inquiries by status"
        >
          <option value="all">All Statuses</option>
          {INQUIRY_STATUSES.map((s) => (
            <option key={s} value={s} className="capitalize">
              {s}
            </option>
          ))}
        </select>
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
            No inquiries match the current filters.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead className="bg-surface-soft text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                <tr>
                  <th className="px-5 py-3.5">Contact</th>
                  <th className="px-5 py-3.5">Topic &amp; Message</th>
                  <th className="px-5 py-3.5">Source</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Conversion</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {items.map((row) => (
                  <tr key={row.id} className="align-top hover:bg-surface-soft/50">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-ink-primary">{row.full_name}</p>
                      <p className="text-xs text-ink-secondary">{row.phone}</p>
                      {row.email && <p className="text-xs text-slate-400">{row.email}</p>}
                    </td>
                    <td className="max-w-sm px-5 py-4">
                      <p className="text-xs font-semibold text-ink-primary">
                        {row.subject || 'Call-back Request'}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                        {row.message}
                      </p>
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
                          handleStatusChange(row.id, e.target.value as InquiryStatus)
                        }
                        aria-label={`Update inquiry status for ${row.full_name}`}
                        className={`rounded-full border px-2.5 py-1 text-xs font-semibold capitalize focus:outline-none focus:ring-2 focus:ring-brand-primary/30 ${
                          STATUS_BADGES[row.status]
                        }`}
                      >
                        {INQUIRY_STATUSES.map((s) => (
                          <option key={s} value={s} className="bg-white text-ink-primary">
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-5 py-4 text-right">
                      {row.converted_appointment_id ? (
                        <span className="inline-flex items-center rounded-full bg-brand-primary-soft px-2.5 py-1 text-[11px] font-semibold text-brand-primary">
                          Converted
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConvertTarget(row)}
                          className="btn-secondary px-3 py-1.5 text-xs"
                        >
                          <CalendarPlus className="h-3.5 w-3.5 text-brand-primary" />
                          Convert to Appointment
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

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

      {/* Convert to Appointment Modal */}
      {convertTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <form
            onSubmit={handleConvertSubmit}
            className="w-full max-w-md rounded-2xl border border-border-subtle bg-white p-6 shadow-xl"
          >
            <h2 className="font-heading text-lg font-bold text-ink-primary">
              Convert Inquiry to Appointment
            </h2>
            <p className="mt-1 text-xs text-ink-secondary">
              Creates a linked appointment for <strong>{convertTarget.full_name}</strong> (
              {convertTarget.phone}).
            </p>

            <div className="mt-4 space-y-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-ink-primary">
                  Service
                </label>
                <select
                  value={convertService}
                  onChange={(e) => setConvertService(e.target.value)}
                  className="clinical-input"
                >
                  {SERVICE_DROPDOWN_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-ink-primary">
                  Appointment Date
                </label>
                <input
                  type="date"
                  required
                  value={convertDate}
                  onChange={(e) => setConvertDate(e.target.value)}
                  className="clinical-input"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-ink-primary">
                  Time Slot
                </label>
                <select
                  value={convertSlot}
                  onChange={(e) => setConvertSlot(e.target.value)}
                  className="clinical-input"
                >
                  {CLINIC.timeSlots.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConvertTarget(null)}
                className="btn-secondary text-xs"
              >
                Cancel
              </button>
              <button type="submit" disabled={converting} className="btn-primary text-xs">
                {converting ? 'Converting...' : 'Create & Link Appointment'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
