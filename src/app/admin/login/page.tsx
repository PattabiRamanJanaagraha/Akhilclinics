'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';
import { ArrowLeft, Loader2, Lock } from 'lucide-react';
import { CLINIC } from '@/data/site-content';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    if (!email.trim() || !password) {
      setErrorMsg('Please enter both your email address and password.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const json = await res.json();
      if (!res.ok || json.error) {
        setErrorMsg(json.error || `Login failed (HTTP ${res.status}).`);
        return;
      }
      router.push('/admin');
      router.refresh();
    } catch {
      setErrorMsg('Network error while contacting the authentication server.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-surface-botanical px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="relative mx-auto h-14 w-14 overflow-hidden rounded-2xl border border-brand-primary-100 bg-white shadow-card">
            <Image
              src={CLINIC.logoMark}
              alt="Akhil Clinic"
              fill
              sizes="56px"
              className="object-contain p-2"
              priority
            />
          </div>
          <h1 className="mt-4 font-heading text-2xl font-extrabold text-ink-primary">
            Akhil Clinic Admin
          </h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Authorized staff sign-in for appointments and inquiry management
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-border-subtle bg-white p-7 shadow-card"
          noValidate
        >
          {errorMsg && (
            <div
              role="alert"
              className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-semantic-error"
            >
              {errorMsg}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label htmlFor="admin-email" className="mb-1.5 block text-xs font-semibold text-ink-primary">
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@akhilclinics.com"
                className="clinical-input"
              />
            </div>

            <div>
              <label htmlFor="admin-password" className="mb-1.5 block text-xs font-semibold text-ink-primary">
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="clinical-input"
              />
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn-primary mt-6 w-full">
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Signing In...
              </>
            ) : (
              <>
                <Lock className="h-4 w-4" aria-hidden="true" />
                Sign In to Dashboard
              </>
            )}
          </button>

          <p className="mt-4 text-center text-xs text-ink-secondary">
            Admin accounts are provisioned securely via the clinic setup API. Public signup is
            disabled.
          </p>
        </form>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-primary hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Return to akhilclinics.com
          </Link>
        </div>
      </div>
    </div>
  );
}
