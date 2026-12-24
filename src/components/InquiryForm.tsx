'use client';

import { FormEvent, useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';

interface InquiryFormProps {
  sourcePage?: string;
  title?: string;
  subtitle?: string;
}

export function InquiryForm({
  sourcePage = '/',
  title = 'Request a Call Back',
  subtitle = 'Leave your details and Akhil Clinic will call you back during clinic hours.',
}: InquiryFormProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    if (fullName.trim().length < 2) {
      setErrorMsg('Please enter your name.');
      return;
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 8 || digits.length > 15) {
      setErrorMsg('Please enter a valid phone number.');
      return;
    }
    if (message.trim().length < 5) {
      setErrorMsg('Please share a brief note about your question or concern.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: fullName.trim(),
          phone: phone.trim(),
          email: email.trim() || undefined,
          subject: subject.trim() || 'Call-back Request',
          message: message.trim(),
          source_page: sourcePage,
        }),
      });
      const json = await res.json();
      if (!res.ok || json.error) {
        setErrorMsg(json.error || `Unable to send inquiry (HTTP ${res.status}).`);
        return;
      }
      setSubmittedRef(json.data.id);
      setFullName('');
      setPhone('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setErrorMsg('Network error while sending your message. Please call +91 94434 61752.');
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedRef) {
    return (
      <div className="rounded-2xl border border-brand-primary-200 bg-brand-accent-soft p-6">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-semantic-success" />
          <div>
            <h3 className="font-heading text-lg font-bold text-ink-primary">
              Call-back Request Sent
            </h3>
            <p className="mt-1 text-sm text-ink-secondary">
              Our clinic team has received your inquiry and will reach out shortly.
            </p>
            <p className="mt-3 rounded-lg border border-brand-primary-100 bg-white px-3 py-2 font-mono text-xs text-brand-primary">
              Ref ID: {submittedRef}
            </p>
            <button
              type="button"
              onClick={() => setSubmittedRef(null)}
              className="btn-secondary mt-4 text-xs"
            >
              Send another message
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
      <h3 className="font-heading text-xl font-bold text-ink-primary">{title}</h3>
      <p className="mt-1 text-sm text-ink-secondary">{subtitle}</p>

      {errorMsg && (
        <div
          role="alert"
          className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-semantic-error"
        >
          {errorMsg}
        </div>
      )}

      <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
        <div>
          <label htmlFor="inq-name" className="mb-1 block text-xs font-semibold text-ink-primary">
            Your Name <span className="text-semantic-error">*</span>
          </label>
          <input
            id="inq-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Full name"
            className="clinical-input"
          />
        </div>
        <div>
          <label htmlFor="inq-phone" className="mb-1 block text-xs font-semibold text-ink-primary">
            Phone Number <span className="text-semantic-error">*</span>
          </label>
          <input
            id="inq-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 9XXXXXXXXX"
            className="clinical-input"
          />
        </div>
        <div>
          <label htmlFor="inq-email" className="mb-1 block text-xs font-semibold text-ink-primary">
            Email <span className="font-normal text-ink-secondary">(optional)</span>
          </label>
          <input
            id="inq-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="clinical-input"
          />
        </div>
        <div>
          <label htmlFor="inq-subject" className="mb-1 block text-xs font-semibold text-ink-primary">
            Topic <span className="font-normal text-ink-secondary">(optional)</span>
          </label>
          <input
            id="inq-subject"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="e.g., Consultation timing"
            className="clinical-input"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="inq-message" className="mb-1 block text-xs font-semibold text-ink-primary">
            Message / Question <span className="text-semantic-error">*</span>
          </label>
          <textarea
            id="inq-message"
            rows={3}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us how the clinic can help you."
            className="clinical-input resize-none"
          />
        </div>
      </div>

      <button type="submit" disabled={submitting} className="btn-primary mt-5 w-full">
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending...
          </>
        ) : (
          'Send My Details'
        )}
      </button>
    </form>
  );
}
