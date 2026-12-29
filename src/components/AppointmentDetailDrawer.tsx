'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  AlertCircle,
  AlertTriangle,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Info,
  Loader2,
  Mail,
  MessageCircle,
  Pencil,
  Phone,
  PhoneCall,
  RefreshCw,
  Trash2,
  X,
} from 'lucide-react';
import { CLINIC } from '@/data/site-content';
import {
  buildOutreachLinks,
  detectMobileBrowser,
  formatAppointmentDate,
  formatStatusLabel,
} from '@/lib/contact';
import { APPOINTMENT_STATUSES, AppointmentStatus } from '@/lib/validation';

export interface AppointmentRecord {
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
  updated_at?: string | null;
}

export const APPOINTMENT_STATUS_BADGES: Record<AppointmentStatus, string> = {
  pending: 'bg-amber-50 text-amber-800 border-amber-200',
  confirmed: 'bg-blue-50 text-blue-800 border-blue-200',
  completed: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  cancelled: 'bg-red-50 text-red-800 border-red-200',
  no_show: 'bg-slate-100 text-slate-700 border-slate-200',
};

type CopyKey = 'id' | 'phone' | 'email';

interface AppointmentDetailDrawerProps {
  appointmentId: string | null;
  initialSummary?: AppointmentRecord | null;
  onClose: () => void;
  onUpdated: (updated: AppointmentRecord) => void;
  onDeleted: (deletedId: string) => void;
  pendingSwitchId?: string | null;
  onConfirmSwitch?: (targetId: string) => void;
  onCancelSwitch?: () => void;
  onDirtyChange?: (isDirty: boolean) => void;
}

function formatDateTime(iso: string | null | undefined): string {
  if (!iso) return '—';
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return iso;
  try {
    return new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(parsed);
  } catch {
    return parsed.toISOString();
  }
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to legacy textarea copy
  }
  try {
    if (typeof document === 'undefined') return false;
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function AppointmentDetailDrawer({
  appointmentId,
  initialSummary = null,
  onClose,
  onUpdated,
  onDeleted,
  pendingSwitchId = null,
  onConfirmSwitch,
  onCancelSwitch,
  onDirtyChange,
}: AppointmentDetailDrawerProps) {
  const router = useRouter();
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);
  const waFallbackCleanupRef = useRef<(() => void) | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  const [isMobile, setIsMobile] = useState(false);
  const [entered, setEntered] = useState(false);

  const [saved, setSaved] = useState<AppointmentRecord | null>(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [fetchError, setFetchError] = useState<{
    message: string;
    notFound: boolean;
  } | null>(null);

  // Status update draft state
  const [draftStatus, setDraftStatus] = useState<AppointmentStatus>('pending');
  const [savingStatus, setSavingStatus] = useState(false);
  const [statusFeedback, setStatusFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  // Details edit mode draft state
  const [isEditing, setIsEditing] = useState(false);
  const [draftDate, setDraftDate] = useState('');
  const [draftTimeSlot, setDraftTimeSlot] = useState('');
  const [draftNotes, setDraftNotes] = useState('');
  const [savingDetails, setSavingDetails] = useState(false);
  const [detailsFeedback, setDetailsFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  // Delete inline confirmation state
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  // Unsaved-changes guard when attempting to close drawer
  const [pendingClose, setPendingClose] = useState(false);

  // Copy feedback
  const [copiedKey, setCopiedKey] = useState<CopyKey | null>(null);

  // Detect mobile browser on client after mount to avoid hydration mismatches
  useEffect(() => {
    setIsMobile(detectMobileBrowser());
  }, []);

  // Cleanup copy timer & mobile WhatsApp fallback timer on unmount
  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      waFallbackCleanupRef.current?.();
    };
  }, []);

  // Slide-in animation, body scroll lock, and focus management
  useEffect(() => {
    if (!appointmentId) {
      setEntered(false);
      return;
    }

    const previousOverflow = document.body.style.overflow;
    if (!restoreFocusRef.current && document.activeElement instanceof HTMLElement) {
      restoreFocusRef.current = document.activeElement;
    }
    document.body.style.overflow = 'hidden';

    const rafId = window.requestAnimationFrame(() => {
      setEntered(true);
      closeButtonRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = previousOverflow;
    };
  }, [appointmentId]);

  // Restore focus to the triggering element when the drawer closes
  useEffect(() => {
    if (!appointmentId && restoreFocusRef.current) {
      const target = restoreFocusRef.current;
      restoreFocusRef.current = null;
      if (target.isConnected) {
        window.requestAnimationFrame(() => {
          target.focus();
        });
      }
    }
  }, [appointmentId]);

  const hydrateFromRecord = useCallback((record: AppointmentRecord) => {
    setSaved(record);
    setDraftStatus(record.status);
    setDraftDate(record.preferred_date);
    setDraftTimeSlot(record.preferred_time_slot);
    setDraftNotes(record.notes ?? '');
  }, []);

  const fetchAppointment = useCallback(
    async (id: string, signal: AbortSignal, isManualRefresh = false) => {
      if (isManualRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setFetchError(null);

      try {
        const res = await fetch(`/api/appointments/${encodeURIComponent(id)}`, {
          cache: 'no-store',
          signal,
        });

        if (signal.aborted) return;

        if (res.status === 401) {
          router.push('/admin/login');
          return;
        }

        const json = await res.json().catch(() => null);
        if (signal.aborted) return;

        if (!res.ok || !json || json.error || !json.data) {
          const notFound = res.status === 404 || res.status === 400;
          setFetchError({
            message:
              json?.error ||
              (notFound
                ? 'This appointment could not be found. It may have been deleted.'
                : `Failed to load appointment details (HTTP ${res.status}).`),
            notFound,
          });
          return;
        }

        const record = json.data as AppointmentRecord;
        hydrateFromRecord(record);
        if (isManualRefresh) {
          setIsEditing(false);
          setStatusFeedback(null);
          setDetailsFeedback(null);
          setPendingClose(false);
        }
      } catch (err) {
        if (signal.aborted || (err instanceof DOMException && err.name === 'AbortError')) {
          return;
        }
        setFetchError({
          message: 'Network error while loading appointment details. Please try again.',
          notFound: false,
        });
      } finally {
        if (!signal.aborted) {
          setLoading(false);
          setRefreshing(false);
        }
      }
    },
    [hydrateFromRecord, router]
  );

  // Reset transient state and fetch fresh record whenever appointmentId changes
  useEffect(() => {
    if (!appointmentId) {
      setSaved(null);
      setFetchError(null);
      setLoading(false);
      setRefreshing(false);
      setIsEditing(false);
      setShowDeleteConfirm(false);
      setDeleteError(null);
      setStatusFeedback(null);
      setDetailsFeedback(null);
      setPendingClose(false);
      setCopiedKey(null);
      return;
    }

    setSaved(null);
    setFetchError(null);
    setIsEditing(false);
    setShowDeleteConfirm(false);
    setDeleteError(null);
    setStatusFeedback(null);
    setDetailsFeedback(null);
    setPendingClose(false);
    setCopiedKey(null);

    const controller = new AbortController();
    void fetchAppointment(appointmentId, controller.signal, false);

    return () => {
      controller.abort();
    };
  }, [appointmentId, fetchAppointment]);

  const activeRefreshControllerRef = useRef<AbortController | null>(null);
  const handleManualRefresh = useCallback(() => {
    if (!appointmentId) return;
    activeRefreshControllerRef.current?.abort();
    const controller = new AbortController();
    activeRefreshControllerRef.current = controller;
    void fetchAppointment(appointmentId, controller.signal, true);
  }, [appointmentId, fetchAppointment]);

  useEffect(() => {
    return () => {
      activeRefreshControllerRef.current?.abort();
    };
  }, []);

  const isStatusDirty = Boolean(saved && draftStatus !== saved.status);
  const isDetailsDirty = Boolean(
    saved &&
      isEditing &&
      (draftDate !== saved.preferred_date ||
        draftTimeSlot !== saved.preferred_time_slot ||
        draftNotes !== (saved.notes ?? ''))
  );
  const isDirty = isStatusDirty || isDetailsDirty;

  useEffect(() => {
    onDirtyChange?.(isDirty);
  }, [isDirty, onDirtyChange]);

  // Warn browser tab close/reload only when unsaved edits exist
  useEffect(() => {
    if (!appointmentId || !isDirty) return;
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [appointmentId, isDirty]);

  const requestClose = useCallback(() => {
    if (deleting || savingStatus || savingDetails) return;
    if (isDirty) {
      setPendingClose(true);
      return;
    }
    onClose();
  }, [deleting, savingStatus, savingDetails, isDirty, onClose]);

  // Escape key handler
  useEffect(() => {
    if (!appointmentId) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (pendingSwitchId) {
          onCancelSwitch?.();
          return;
        }
        if (pendingClose) {
          setPendingClose(false);
          return;
        }
        requestClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [appointmentId, pendingSwitchId, pendingClose, onCancelSwitch, requestClose]);

  const handleDiscardAndContinue = useCallback(() => {
    if (saved) {
      setDraftStatus(saved.status);
      setDraftDate(saved.preferred_date);
      setDraftTimeSlot(saved.preferred_time_slot);
      setDraftNotes(saved.notes ?? '');
    }
    setIsEditing(false);
    setPendingClose(false);

    if (pendingSwitchId && onConfirmSwitch) {
      onConfirmSwitch(pendingSwitchId);
      return;
    }
    onClose();
  }, [saved, pendingSwitchId, onConfirmSwitch, onClose]);

  const handleKeepEditing = useCallback(() => {
    setPendingClose(false);
    if (pendingSwitchId) {
      onCancelSwitch?.();
    }
  }, [pendingSwitchId, onCancelSwitch]);

  const handleCopy = useCallback(async (key: CopyKey, value: string) => {
    const ok = await copyTextToClipboard(value);
    if (!ok) return;
    setCopiedKey(key);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedKey((current) => (current === key ? null : current));
      copyTimerRef.current = null;
    }, 2000);
  }, []);

  const outreach = useMemo(() => {
    if (!saved) return null;
    return buildOutreachLinks(saved, isMobile);
  }, [saved, isMobile]);

  const timeSlotOptions = useMemo(() => {
    const base = [...CLINIC.timeSlots];
    const current = saved?.preferred_time_slot?.trim();
    if (current && !base.includes(current)) {
      base.unshift(current);
    }
    return base;
  }, [saved?.preferred_time_slot]);

  const handleMobileWhatsAppFallback = useCallback(
    (webFallbackUrl: string | null) => {
      if (!isMobile || !webFallbackUrl) return;
      waFallbackCleanupRef.current?.();

      let cancelled = false;
      const cancel = () => {
        cancelled = true;
        window.clearTimeout(timerId);
        document.removeEventListener('visibilitychange', onVisibilityChange);
        window.removeEventListener('pagehide', cancel);
        if (waFallbackCleanupRef.current === cancel) {
          waFallbackCleanupRef.current = null;
        }
      };

      const onVisibilityChange = () => {
        if (document.hidden) {
          cancel();
        }
      };

      const timerId = window.setTimeout(() => {
        if (!cancelled && !document.hidden) {
          window.location.href = webFallbackUrl;
        }
        cancel();
      }, 1400);

      document.addEventListener('visibilitychange', onVisibilityChange);
      window.addEventListener('pagehide', cancel);
      waFallbackCleanupRef.current = cancel;
    },
    [isMobile]
  );

  async function handleUpdateStatus() {
    if (!saved || draftStatus === saved.status || savingStatus) return;
    setSavingStatus(true);
    setStatusFeedback(null);

    try {
      const res = await fetch(`/api/appointments/${encodeURIComponent(saved.id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: draftStatus }),
      });

      if (res.status === 401) {
        router.push('/admin/login');
        return;
      }

      const json = await res.json().catch(() => null);
      if (!res.ok || !json || json.error || !json.data) {
        setStatusFeedback({
          type: 'error',
          message: json?.error || `Could not update status (HTTP ${res.status}).`,
        });
        return;
      }

      const updated = json.data as AppointmentRecord;
      setSaved(updated);
      setDraftStatus(updated.status);
      onUpdated(updated);
      setStatusFeedback({
        type: 'success',
        message: `Status updated to ${formatStatusLabel(updated.status)}.`,
      });
    } catch {
      setStatusFeedback({
        type: 'error',
        message: 'Network error while updating status. Please try again.',
      });
    } finally {
      setSavingStatus(false);
    }
  }

  function enterEditMode() {
    if (!saved) return;
    setDraftDate(saved.preferred_date);
    setDraftTimeSlot(saved.preferred_time_slot);
    setDraftNotes(saved.notes ?? '');
    setDetailsFeedback(null);
    setIsEditing(true);
  }

  function cancelEditMode() {
    if (saved) {
      setDraftDate(saved.preferred_date);
      setDraftTimeSlot(saved.preferred_time_slot);
      setDraftNotes(saved.notes ?? '');
    }
    setDetailsFeedback(null);
    setIsEditing(false);
  }

  async function handleSaveDetails() {
    if (!saved || savingDetails) return;
    const trimmedDate = draftDate.trim();
    const trimmedSlot = draftTimeSlot.trim();
    const trimmedNotes = draftNotes.trim();

    if (!trimmedDate) {
      setDetailsFeedback({
        type: 'error',
        message: 'Preferred date is required.',
      });
      return;
    }
    if (trimmedSlot.length < 2) {
      setDetailsFeedback({
        type: 'error',
        message: 'Preferred time slot cannot be empty.',
      });
      return;
    }

    setSavingDetails(true);
    setDetailsFeedback(null);

    try {
      const res = await fetch(`/api/appointments/${encodeURIComponent(saved.id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          preferred_date: trimmedDate,
          preferred_time_slot: trimmedSlot,
          notes: trimmedNotes ? trimmedNotes : null,
        }),
      });

      if (res.status === 401) {
        router.push('/admin/login');
        return;
      }

      const json = await res.json().catch(() => null);
      if (!res.ok || !json || json.error || !json.data) {
        setDetailsFeedback({
          type: 'error',
          message: json?.error || `Could not save changes (HTTP ${res.status}).`,
        });
        return;
      }

      const updated = json.data as AppointmentRecord;
      hydrateFromRecord(updated);
      setIsEditing(false);
      onUpdated(updated);
      setDetailsFeedback({
        type: 'success',
        message: 'Appointment details saved.',
      });
    } catch {
      setDetailsFeedback({
        type: 'error',
        message: 'Network error while saving changes. Please try again.',
      });
    } finally {
      setSavingDetails(false);
    }
  }

  async function handleConfirmDelete() {
    if (!saved || deleting) return;
    setDeleting(true);
    setDeleteError(null);

    try {
      const res = await fetch(`/api/appointments/${encodeURIComponent(saved.id)}`, {
        method: 'DELETE',
      });

      if (res.status === 401) {
        router.push('/admin/login');
        return;
      }

      const json = await res.json().catch(() => null);
      if (!res.ok || !json || json.error) {
        setDeleteError(json?.error || `Failed to delete appointment (HTTP ${res.status}).`);
        return;
      }

      onDirtyChange?.(false);
      onDeleted(saved.id);
    } catch {
      setDeleteError('Network error while deleting appointment. Please try again.');
    } finally {
      setDeleting(false);
    }
  }

  if (!appointmentId) {
    return null;
  }

  const headerRecord = saved ?? (initialSummary?.id === appointmentId ? initialSummary : null);
  const shortId =
    appointmentId.length > 13
      ? `${appointmentId.slice(0, 8)}…${appointmentId.slice(-4)}`
      : appointmentId;
  const showDiscardGuard = Boolean(pendingClose || pendingSwitchId);
  const hasDetailChanges = Boolean(
    saved &&
      (draftDate !== saved.preferred_date ||
        draftTimeSlot !== saved.preferred_time_slot ||
        draftNotes !== (saved.notes ?? ''))
  );
  const showRawPhoneNote = Boolean(
    outreach?.phoneInfo.isValid &&
      outreach.phoneInfo.raw &&
      outreach.phoneInfo.raw.replace(/\s+/g, '') !==
        outreach.phoneInfo.display.replace(/\s+/g, '')
  );

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" aria-live="off">
      {/* Scrim backdrop */}
      <div
        className={`fixed inset-0 bg-slate-900/35 transition-opacity duration-200 ease-out motion-reduce:transition-none ${
          entered ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={requestClose}
        aria-hidden="true"
      />

      {/* Slide-over drawer / mobile full-height sheet */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="appointment-drawer-title"
        className={`fixed inset-y-0 right-0 flex h-[100dvh] w-full max-w-[100vw] flex-col border-l border-border-subtle bg-white shadow-2xl transition-transform duration-200 ease-out motion-reduce:transition-none sm:w-[500px] lg:w-[520px] ${
          entered ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* 1. Sticky Header */}
        <header className="sticky top-0 z-20 border-b border-border-subtle bg-white px-4 py-4 sm:px-6">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-primary">
                  Appointment Details
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-border-subtle bg-surface-soft px-2 py-0.5 font-mono text-[11px] text-ink-secondary">
                  <span>{shortId}</span>
                  <button
                    type="button"
                    onClick={() => void handleCopy('id', appointmentId)}
                    aria-label="Copy appointment reference ID"
                    className="rounded p-0.5 text-ink-secondary transition-colors hover:text-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
                  >
                    {copiedKey === 'id' ? (
                      <Check className="h-3 w-3 text-semantic-success" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3 w-3" aria-hidden="true" />
                    )}
                  </button>
                </span>
                {copiedKey === 'id' && (
                  <span
                    className="text-[11px] font-medium text-semantic-success"
                    aria-live="polite"
                  >
                    Copied!
                  </span>
                )}
              </div>

              <div className="mt-1.5 flex flex-wrap items-center gap-2.5">
                <h2
                  id="appointment-drawer-title"
                  className="font-heading text-xl font-bold text-ink-primary break-words"
                >
                  {headerRecord ? headerRecord.patient_name : 'Loading appointment...'}
                </h2>
                {headerRecord && (
                  <span
                    className={`inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                      APPOINTMENT_STATUS_BADGES[headerRecord.status]
                    }`}
                  >
                    {formatStatusLabel(headerRecord.status)}
                  </span>
                )}
              </div>

              {headerRecord && (
                <p className="mt-1 text-xs text-ink-secondary">
                  {headerRecord.department_or_service}
                  {headerRecord.doctor_name?.trim() ? ` · ${headerRecord.doctor_name.trim()}` : ''}
                </p>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={handleManualRefresh}
                disabled={loading || refreshing}
                aria-label="Refresh appointment details"
                title="Refresh"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border-subtle bg-white text-ink-secondary transition-colors hover:border-brand-primary/40 hover:bg-brand-primary-soft hover:text-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary disabled:opacity-50 sm:h-9 sm:w-9"
              >
                <RefreshCw
                  className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
              </button>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={requestClose}
                aria-label="Close appointment details"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border-subtle bg-white text-ink-secondary transition-colors hover:border-border-subtle hover:bg-surface-soft hover:text-ink-primary focus:outline-none focus:ring-2 focus:ring-brand-primary sm:h-9 sm:w-9"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Sticky Unsaved-Changes Discard Guard */}
          {showDiscardGuard && (
            <div
              role="alert"
              className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900"
            >
              <div className="flex items-start gap-2">
                <AlertTriangle
                  className="mt-0.5 h-4 w-4 shrink-0 text-semantic-warning"
                  aria-hidden="true"
                />
                <div className="flex-1">
                  <p className="font-semibold">
                    You have unsaved changes. Discard them and continue?
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleKeepEditing}
                      className="inline-flex min-h-[36px] items-center justify-center rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs font-semibold text-amber-900 transition-colors hover:bg-amber-100 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                    >
                      Keep Editing
                    </button>
                    <button
                      type="button"
                      onClick={handleDiscardAndContinue}
                      className="inline-flex min-h-[36px] items-center justify-center rounded-lg bg-semantic-warning px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                    >
                      Discard Changes
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 space-y-5 overflow-y-auto px-4 py-5 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6">
          {loading && !saved ? (
            <div className="space-y-4" aria-busy="true" aria-label="Loading appointment details">
              <div className="h-44 animate-pulse rounded-2xl border border-border-subtle bg-surface-botanical" />
              <div className="h-32 animate-pulse rounded-2xl border border-border-subtle bg-surface-soft" />
              <div className="h-56 animate-pulse rounded-2xl border border-border-subtle bg-surface-soft" />
            </div>
          ) : fetchError ? (
            <div
              role="alert"
              className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center"
            >
              <AlertCircle
                className="mx-auto h-8 w-8 text-semantic-error"
                aria-hidden="true"
              />
              <h3 className="mt-3 font-heading text-base font-bold text-ink-primary">
                {fetchError.notFound ? 'Appointment Not Found' : 'Unable to Load Details'}
              </h3>
              <p className="mt-1.5 text-sm text-ink-secondary">{fetchError.message}</p>
              <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                {!fetchError.notFound && (
                  <button
                    type="button"
                    onClick={handleManualRefresh}
                    className="btn-primary min-h-[44px] text-xs"
                  >
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    Retry
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-secondary min-h-[44px] text-xs"
                >
                  Close
                </button>
              </div>
            </div>
          ) : saved && outreach ? (
            <>
              {/* 2. Contact Details & Outreach CTAs Card */}
              <section
                aria-labelledby="drawer-contact-heading"
                className="rounded-2xl border border-border-subtle bg-surface-botanical p-4 sm:p-5"
              >
                <h3
                  id="drawer-contact-heading"
                  className="font-heading text-sm font-bold text-ink-primary"
                >
                  Contact &amp; Quick Outreach
                </h3>

                <div className="mt-3 space-y-2.5 text-sm">
                  {/* Phone row */}
                  <div className="flex items-start justify-between gap-2 rounded-xl border border-border-subtle bg-white px-3 py-2.5">
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium uppercase tracking-wide text-ink-secondary">
                        Phone Number
                      </p>
                      <p className="mt-0.5 font-semibold text-ink-primary break-all">
                        {outreach.phoneInfo.display}
                      </p>
                      {showRawPhoneNote && (
                        <p className="mt-0.5 text-[11px] text-ink-secondary">
                          Recorded as: {outreach.phoneInfo.raw}
                        </p>
                      )}
                      {!outreach.phoneInfo.isValid && (
                        <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-semantic-error">
                          <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          Phone number appears invalid — outreach links are disabled.
                        </p>
                      )}
                    </div>
                    {outreach.phoneInfo.isValid && outreach.phoneInfo.e164 && (
                      <button
                        type="button"
                        onClick={() => void handleCopy('phone', outreach.phoneInfo.e164!)}
                        aria-label="Copy phone number"
                        className="inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-lg border border-border-subtle bg-surface-soft px-2.5 py-1 text-xs font-medium text-ink-secondary transition-colors hover:border-brand-primary/40 hover:bg-brand-primary-soft hover:text-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
                      >
                        {copiedKey === 'phone' ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-semantic-success" aria-hidden="true" />
                            <span className="text-semantic-success" aria-live="polite">
                              Copied!
                            </span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span className="hidden sm:inline">Copy</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  {/* Email row */}
                  <div className="flex items-start justify-between gap-2 rounded-xl border border-border-subtle bg-white px-3 py-2.5">
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium uppercase tracking-wide text-ink-secondary">
                        Email Address
                      </p>
                      {outreach.email && outreach.mailtoHref ? (
                        <a
                          href={outreach.mailtoHref}
                          className="mt-0.5 inline-flex items-center gap-1.5 font-medium text-brand-primary hover:underline break-all"
                        >
                          <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{outreach.email}</span>
                        </a>
                      ) : (
                        <p className="mt-0.5 text-xs text-ink-secondary">Not provided</p>
                      )}
                    </div>
                    {outreach.email && (
                      <button
                        type="button"
                        onClick={() => void handleCopy('email', outreach.email!)}
                        aria-label="Copy email address"
                        className="inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-lg border border-border-subtle bg-surface-soft px-2.5 py-1 text-xs font-medium text-ink-secondary transition-colors hover:border-brand-primary/40 hover:bg-brand-primary-soft hover:text-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
                      >
                        {copiedKey === 'email' ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-semantic-success" aria-hidden="true" />
                            <span className="text-semantic-success" aria-live="polite">
                              Copied!
                            </span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span className="hidden sm:inline">Copy</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>

                {/* 3-Button Outreach Bar (Strictly Brand Greens) */}
                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {/* Call on Phone */}
                  {outreach.telHref ? (
                    <a
                      href={outreach.telHref}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-brand-primary px-3 py-2 text-center text-xs font-semibold text-white shadow-sm transition-colors hover:bg-brand-primary-hover focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2"
                    >
                      <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Call on Phone</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="inline-flex min-h-[44px] cursor-not-allowed items-center justify-center gap-1.5 rounded-lg bg-brand-primary/40 px-3 py-2 text-center text-xs font-semibold text-white opacity-70"
                    >
                      <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Call on Phone</span>
                    </button>
                  )}

                  {/* Chat on WhatsApp */}
                  {outreach.waChatHref ? (
                    <a
                      href={outreach.waChatHref}
                      target={isMobile ? undefined : '_blank'}
                      rel={isMobile ? undefined : 'noopener noreferrer'}
                      onClick={() => handleMobileWhatsAppFallback(outreach.waChatWebHref)}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-brand-accent bg-brand-primary-soft px-3 py-2 text-center text-xs font-semibold text-brand-primary-deep transition-colors hover:bg-[#D5ECD9] focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Chat on WhatsApp</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="inline-flex min-h-[44px] cursor-not-allowed items-center justify-center gap-1.5 rounded-lg border border-brand-accent/40 bg-brand-primary-soft/60 px-3 py-2 text-center text-xs font-semibold text-brand-primary-deep/60 opacity-70"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Chat on WhatsApp</span>
                    </button>
                  )}

                  {/* Call on WhatsApp */}
                  {outreach.waCallHref ? (
                    <a
                      href={outreach.waCallHref}
                      target={isMobile ? undefined : '_blank'}
                      rel={isMobile ? undefined : 'noopener noreferrer'}
                      onClick={() => handleMobileWhatsAppFallback(outreach.waCallWebHref)}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-brand-primary/35 bg-brand-accent-soft px-3 py-2 text-center text-xs font-semibold text-brand-primary-deep transition-colors hover:bg-brand-primary-soft focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2"
                    >
                      <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Call on WhatsApp</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="inline-flex min-h-[44px] cursor-not-allowed items-center justify-center gap-1.5 rounded-lg border border-brand-primary/20 bg-brand-accent-soft/60 px-3 py-2 text-center text-xs font-semibold text-brand-primary-deep/60 opacity-70"
                    >
                      <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Call on WhatsApp</span>
                    </button>
                  )}
                </div>

                {/* Device-aware helper note */}
                <p className="mt-3 flex items-start gap-1.5 text-[11px] leading-relaxed text-ink-secondary">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-primary" aria-hidden="true" />
                  <span>
                    {isMobile ? (
                      <>
                        Opens the WhatsApp app directly; tap the voice call icon inside the chat to
                        start the call.{' '}
                        {outreach.waCallWebHref && (
                          <a
                            href={outreach.waCallWebHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-brand-primary underline underline-offset-2"
                          >
                            Open web link instead
                          </a>
                        )}
                      </>
                    ) : (
                      'WhatsApp Call opens the chat — tap the voice call icon inside WhatsApp to start the call.'
                    )}
                  </span>
                </p>

                {/* Native disclosure preview for prefilled WhatsApp message */}
                <details className="mt-3 rounded-lg border border-border-subtle bg-white px-3 py-2">
                  <summary className="cursor-pointer select-none text-xs font-medium text-brand-primary hover:text-brand-primary-hover focus:outline-none">
                    Preview WhatsApp message
                  </summary>
                  <p className="mt-2 whitespace-pre-wrap border-t border-border-subtle pt-2 text-xs leading-relaxed text-ink-secondary">
                    {outreach.message}
                  </p>
                </details>
              </section>

              {/* 3. Dedicated Status Update Card */}
              <section
                aria-labelledby="drawer-status-heading"
                className="rounded-2xl border border-border-subtle bg-white p-4 sm:p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3
                    id="drawer-status-heading"
                    className="font-heading text-sm font-bold text-ink-primary"
                  >
                    Appointment Status
                  </h3>
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                      APPOINTMENT_STATUS_BADGES[saved.status]
                    }`}
                  >
                    {formatStatusLabel(saved.status)}
                  </span>
                </div>

                <div className="mt-3 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                  <select
                    value={draftStatus}
                    disabled={savingStatus}
                    onChange={(e) => {
                      setDraftStatus(e.target.value as AppointmentStatus);
                      setStatusFeedback(null);
                    }}
                    aria-label="Select appointment status"
                    className="clinical-input min-h-[44px] flex-1"
                  >
                    {APPOINTMENT_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {formatStatusLabel(s)}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => void handleUpdateStatus()}
                    disabled={!isStatusDirty || savingStatus}
                    className="btn-primary min-h-[44px] shrink-0 text-xs"
                  >
                    {savingStatus ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                        Updating...
                      </>
                    ) : (
                      'Update Status'
                    )}
                  </button>
                </div>

                {statusFeedback && (
                  <div
                    role={statusFeedback.type === 'error' ? 'alert' : 'status'}
                    aria-live="polite"
                    className={`mt-3 flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium ${
                      statusFeedback.type === 'success'
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                        : 'border-red-200 bg-red-50 text-semantic-error'
                    }`}
                  >
                    {statusFeedback.type === 'success' ? (
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-semantic-success" aria-hidden="true" />
                    ) : (
                      <AlertCircle className="h-3.5 w-3.5 shrink-0 text-semantic-error" aria-hidden="true" />
                    )}
                    <span>{statusFeedback.message}</span>
                  </div>
                )}
              </section>

              {/* 4. Appointment Details & Edit Toggle Card */}
              <section
                aria-labelledby="drawer-details-heading"
                className="rounded-2xl border border-border-subtle bg-white p-4 sm:p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3
                    id="drawer-details-heading"
                    className="font-heading text-sm font-bold text-ink-primary"
                  >
                    Appointment Details
                  </h3>
                  {!isEditing && (
                    <button
                      type="button"
                      onClick={enterEditMode}
                      disabled={savingDetails || deleting}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-border-subtle bg-white px-3 py-1.5 text-xs font-semibold text-brand-primary transition-colors hover:border-brand-primary/40 hover:bg-brand-primary-soft focus:outline-none focus:ring-2 focus:ring-brand-primary/30 disabled:opacity-50"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      Edit
                    </button>
                  )}
                </div>

                {detailsFeedback && (
                  <div
                    role={detailsFeedback.type === 'error' ? 'alert' : 'status'}
                    aria-live="polite"
                    className={`mt-3 flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium ${
                      detailsFeedback.type === 'success'
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                        : 'border-red-200 bg-red-50 text-semantic-error'
                    }`}
                  >
                    {detailsFeedback.type === 'success' ? (
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-semantic-success" aria-hidden="true" />
                    ) : (
                      <AlertCircle className="h-3.5 w-3.5 shrink-0 text-semantic-error" aria-hidden="true" />
                    )}
                    <span>{detailsFeedback.message}</span>
                  </div>
                )}

                {isEditing ? (
                  <div className="mt-4 space-y-4">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="drawer-edit-date"
                          className="mb-1.5 block text-xs font-semibold text-ink-primary"
                        >
                          Preferred Date <span className="text-semantic-error">*</span>
                        </label>
                        <input
                          id="drawer-edit-date"
                          type="date"
                          required
                          value={draftDate}
                          disabled={savingDetails}
                          onChange={(e) => {
                            setDraftDate(e.target.value);
                            setDetailsFeedback(null);
                          }}
                          className="clinical-input min-h-[44px]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="drawer-edit-slot"
                          className="mb-1.5 block text-xs font-semibold text-ink-primary"
                        >
                          Preferred Time Slot <span className="text-semantic-error">*</span>
                        </label>
                        <select
                          id="drawer-edit-slot"
                          value={draftTimeSlot}
                          disabled={savingDetails}
                          onChange={(e) => {
                            setDraftTimeSlot(e.target.value);
                            setDetailsFeedback(null);
                          }}
                          className="clinical-input min-h-[44px]"
                        >
                          {timeSlotOptions.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="drawer-edit-notes"
                        className="mb-1.5 block text-xs font-semibold text-ink-primary"
                      >
                        Notes
                      </label>
                      <textarea
                        id="drawer-edit-notes"
                        rows={4}
                        maxLength={2000}
                        value={draftNotes}
                        disabled={savingDetails}
                        onChange={(e) => {
                          setDraftNotes(e.target.value);
                          setDetailsFeedback(null);
                        }}
                        placeholder="Add follow-up context or scheduling notes..."
                        className="clinical-input resize-y"
                      />
                    </div>

                    {/* Read-only metadata summary inside edit mode */}
                    <dl className="grid grid-cols-1 gap-2 rounded-xl border border-border-subtle bg-surface-soft p-3 text-xs sm:grid-cols-2">
                      <div>
                        <dt className="text-[11px] font-medium text-ink-secondary">
                          Department / Service
                        </dt>
                        <dd className="mt-0.5 font-medium text-ink-primary">
                          {saved.department_or_service}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-medium text-ink-secondary">Doctor</dt>
                        <dd className="mt-0.5 font-medium text-ink-primary">
                          {saved.doctor_name?.trim() || '—'}
                        </dd>
                      </div>
                    </dl>

                    <div className="flex flex-wrap items-center justify-end gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={cancelEditMode}
                        disabled={savingDetails}
                        className="btn-secondary min-h-[44px] text-xs"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleSaveDetails()}
                        disabled={!hasDetailChanges || savingDetails}
                        className="btn-primary min-h-[44px] text-xs"
                      >
                        {savingDetails ? (
                          <>
                            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                            Saving...
                          </>
                        ) : (
                          'Save Changes'
                        )}
                      </button>
                    </div>
                  </div>
                ) : (
                  <dl className="mt-4 grid grid-cols-1 gap-x-4 gap-y-4 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-[11px] font-medium uppercase tracking-wide text-ink-secondary">
                        Department / Service
                      </dt>
                      <dd className="mt-0.5 font-medium text-ink-primary">
                        {saved.department_or_service}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] font-medium uppercase tracking-wide text-ink-secondary">
                        Doctor
                      </dt>
                      <dd className="mt-0.5 font-medium text-ink-primary">
                        {saved.doctor_name?.trim() || '—'}
                      </dd>
                    </div>
                    <div>
                      <dt className="inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-wide text-ink-secondary">
                        <Calendar className="h-3 w-3" aria-hidden="true" />
                        Preferred Date
                      </dt>
                      <dd className="mt-0.5 font-semibold text-ink-primary">
                        {formatAppointmentDate(saved.preferred_date)}
                      </dd>
                    </div>
                    <div>
                      <dt className="inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-wide text-ink-secondary">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        Preferred Time Slot
                      </dt>
                      <dd className="mt-0.5 font-medium text-ink-primary">
                        {saved.preferred_time_slot}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-[11px] font-medium uppercase tracking-wide text-ink-secondary">
                        Notes
                      </dt>
                      <dd className="mt-1 rounded-xl border border-border-subtle bg-surface-soft px-3 py-2.5 text-xs leading-relaxed text-ink-primary">
                        {saved.notes?.trim() ? (
                          <span className="whitespace-pre-wrap">{saved.notes}</span>
                        ) : (
                          <span className="italic text-ink-secondary">No notes recorded</span>
                        )}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] font-medium uppercase tracking-wide text-ink-secondary">
                        Source Page
                      </dt>
                      <dd className="mt-0.5">
                        <code className="rounded bg-surface-soft px-2 py-0.5 text-[11px] text-ink-secondary">
                          {saved.source_page}
                        </code>
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] font-medium uppercase tracking-wide text-ink-secondary">
                        Created At
                      </dt>
                      <dd className="mt-0.5 text-xs text-ink-secondary">
                        {formatDateTime(saved.created_at)}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-[11px] font-medium uppercase tracking-wide text-ink-secondary">
                        Last Updated
                      </dt>
                      <dd className="mt-0.5 text-xs text-ink-secondary">
                        {formatDateTime(saved.updated_at)}
                      </dd>
                    </div>
                  </dl>
                )}
              </section>

              {/* 5. Danger Zone Footer */}
              <section
                aria-label="Danger zone"
                className="rounded-2xl border border-border-subtle bg-surface-soft p-4"
              >
                {!showDeleteConfirm ? (
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-ink-primary">Delete Record</p>
                      <p className="text-[11px] text-ink-secondary">
                        Permanently remove this appointment from the database.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setDeleteError(null);
                        setShowDeleteConfirm(true);
                      }}
                      disabled={savingStatus || savingDetails}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3.5 py-2 text-xs font-semibold text-semantic-error transition-colors hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-400/40 disabled:opacity-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Delete Appointment
                    </button>
                  </div>
                ) : (
                  <div role="alert" className="space-y-3">
                    <p className="text-xs leading-relaxed text-ink-primary">
                      Permanently delete this appointment for{' '}
                      <strong>{saved.patient_name}</strong>? This cannot be undone.
                    </p>
                    {deleteError && (
                      <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-semantic-error">
                        {deleteError}
                      </p>
                    )}
                    <div className="flex flex-wrap justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setShowDeleteConfirm(false);
                          setDeleteError(null);
                        }}
                        disabled={deleting}
                        className="btn-secondary min-h-[40px] text-xs"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleConfirmDelete()}
                        disabled={deleting}
                        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-semantic-error px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500/40 disabled:opacity-60"
                      >
                        {deleting ? (
                          <>
                            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                            Deleting...
                          </>
                        ) : (
                          'Confirm Delete'
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </section>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
