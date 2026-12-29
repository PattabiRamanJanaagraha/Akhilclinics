'use client';

import { FormEvent, useCallback, useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { CaptchaWidget } from '@/components/CaptchaWidget';
import { CLINIC, SERVICE_DROPDOWN_OPTIONS } from '@/data/site-content';

interface AppointmentFormProps {
  sourcePage?: string;
  defaultService?: string;
  compact?: boolean;
}

export function AppointmentForm({
  sourcePage = '/book-now',
  defaultService = 'General Surgical Consultation',
  compact = false,
}: AppointmentFormProps) {
  const today = new Date().toISOString().slice(0, 10);

  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(defaultService);
  const [preferredDate, setPreferredDate] = useState(today);
  const [timeSlot, setTimeSlot] = useState(CLINIC.timeSlots[0]);
  const [notes, setNotes] = useState('');
  const [captchaToken, setCaptchaToken] = useState('');
  const [captchaResetTrigger, setCaptchaResetTrigger] = useState(0);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    id: string;
    patient_name: string;
    preferred_date: string;
    preferred_time_slot: string;
    department_or_service: string;
  } | null>(null);

  const handleCaptchaVerify = useCallback((token: string) => {
    setCaptchaToken(token);
  }, []);

  const resetCaptcha = useCallback(() => {
    setCaptchaToken('');
    setCaptchaResetTrigger((n) => n + 1);
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    const cleanName = patientName.trim();
    const digits = phone.replace(/\D/g, '');
    if (cleanName.length < 2) {
      setErrorMsg('Please enter the patient name.');
      return;
    }
    if (digits.length < 8 || digits.length > 15) {
      setErrorMsg('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!preferredDate) {
      setErrorMsg('Please select a preferred visit date.');
      return;
    }
    if (!captchaToken) {
      setErrorMsg('Please complete the security verification before submitting.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patient_name: cleanName,
          phone: phone.trim(),
          email: email.trim() || undefined,
          department_or_service: service,
          doctor_name: CLINIC.doctor.name,
          preferred_date: preferredDate,
          preferred_time_slot: timeSlot,
          source_page: sourcePage,
          notes: notes.trim() || undefined,
          captchaToken,
        }),
      });

      const json = await res.json();
      if (!res.ok || json.error) {
        setErrorMsg(json.error || `Unable to submit request (HTTP ${res.status}).`);
        return;
      }

      setConfirmation(json.data);
      setPatientName('');
      setPhone('');
      setEmail('');
      setNotes('');
    } catch {
      setErrorMsg(
        'Network error while submitting your booking request. Please try again or call +91 94434 61752.'
      );
    } finally {
      resetCaptcha();
      setSubmitting(false);
    }
  }

  if (confirmation) {
    return (
      <div className="rounded-2xl border border-brand-primary-200 bg-brand-accent-soft p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-semantic-success" />
          <div>
            <h3 className="font-heading text-xl font-bold text-ink-primary">
              Appointment Request Received
            </h3>
            <p className="mt-1 text-sm text-ink-secondary">
              Thank you, <strong>{confirmation.patient_name}</strong>. The clinic will contact
              you on your phone number to confirm your exact consultation time.
            </p>
            <dl className="mt-4 grid gap-2 rounded-xl border border-brand-primary-100 bg-white p-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-ink-secondary">
                  Reference ID
                </dt>
                <dd className="mt-0.5 font-mono text-xs font-semibold text-brand-primary">
                  {confirmation.id}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-ink-secondary">
                  Concern / Service
                </dt>
                <dd className="mt-0.5 font-medium text-ink-primary">
                  {confirmation.department_or_service}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-ink-secondary">
                  Preferred Date
                </dt>
                <dd className="mt-0.5 font-medium text-ink-primary">
                  {confirmation.preferred_date}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-ink-secondary">
                  Preferred Session
                </dt>
                <dd className="mt-0.5 font-medium text-ink-primary">
                  {confirmation.preferred_time_slot}
                </dd>
              </div>
            </dl>
            <button
              type="button"
              onClick={() => setConfirmation(null)}
              className="btn-secondary mt-5 text-xs"
            >
              Book another appointment
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border-botanical bg-white p-6 shadow-card sm:p-7"
      noValidate
    >
      <div className="mb-5">
        <h3 className="font-heading text-xl font-bold text-ink-primary">
          Request an Appointment
        </h3>
        <p className="mt-1 text-sm text-ink-secondary">
          Walk-ins are welcome Mon–Sat. Booking ahead helps the clinic set aside your slot.
        </p>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-semantic-error"
        >
          {errorMsg}
        </div>
      )}

      <div className={`grid gap-4 ${compact ? 'grid-cols-1' : 'sm:grid-cols-2'}`}>
        <div>
          <label htmlFor="appt-name" className="mb-1.5 block text-xs font-semibold text-ink-primary">
            Patient Name <span className="text-semantic-error">*</span>
          </label>
          <input
            id="appt-name"
            type="text"
            required
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            placeholder="Full name"
            className="clinical-input"
          />
        </div>

        <div>
          <label htmlFor="appt-phone" className="mb-1.5 block text-xs font-semibold text-ink-primary">
            Phone Number <span className="text-semantic-error">*</span>
          </label>
          <input
            id="appt-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 9XXXXXXXXX"
            className="clinical-input"
          />
        </div>

        <div className={compact ? '' : 'sm:col-span-2'}>
          <label htmlFor="appt-service" className="mb-1.5 block text-xs font-semibold text-ink-primary">
            Condition / Consultation Type <span className="text-semantic-error">*</span>
          </label>
          <select
            id="appt-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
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
          <label htmlFor="appt-date" className="mb-1.5 block text-xs font-semibold text-ink-primary">
            Preferred Date <span className="text-semantic-error">*</span>
          </label>
          <input
            id="appt-date"
            type="date"
            required
            min={today}
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="clinical-input"
          />
        </div>

        <div>
          <label htmlFor="appt-slot" className="mb-1.5 block text-xs font-semibold text-ink-primary">
            Preferred Time Slot <span className="text-semantic-error">*</span>
          </label>
          <select
            id="appt-slot"
            value={timeSlot}
            onChange={(e) => setTimeSlot(e.target.value)}
            className="clinical-input"
          >
            {CLINIC.timeSlots.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>

        <div className={compact ? '' : 'sm:col-span-2'}>
          <label htmlFor="appt-email" className="mb-1.5 block text-xs font-semibold text-ink-primary">
            Email <span className="font-normal text-ink-secondary">(optional)</span>
          </label>
          <input
            id="appt-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="clinical-input"
          />
        </div>

        <div className={compact ? '' : 'sm:col-span-2'}>
          <label htmlFor="appt-notes" className="mb-1.5 block text-xs font-semibold text-ink-primary">
            Brief Notes About Your Concern{' '}
            <span className="font-normal text-ink-secondary">(optional)</span>
          </label>
          <textarea
            id="appt-notes"
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Share main symptoms, duration, or whether this is a follow-up / second opinion."
            className="clinical-input resize-none"
          />
        </div>
      </div>

      <div className="mt-5">
        <CaptchaWidget
          action="book_appointment"
          onVerify={handleCaptchaVerify}
          resetTrigger={captchaResetTrigger}
        />
      </div>

      <button
        type="submit"
        disabled={submitting || !captchaToken}
        className="btn-primary mt-4 w-full disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Submitting Request...
          </>
        ) : (
          'Request Appointment'
        )}
      </button>

      {!captchaToken && !submitting && (
        <p className="mt-2 text-center text-xs text-ink-secondary">
          Complete the security check above to enable booking submission.
        </p>
      )}

      <p className="mt-3 text-center text-xs text-ink-secondary">
        Sending this form is a request — confirmed once the clinic calls you back.
      </p>
    </form>
  );
}
