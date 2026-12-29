'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

const TURNSTILE_SCRIPT_URL =
  'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

type TurnstileWidgetId = string;

interface TurnstileRenderOptions {
  sitekey: string;
  action?: string;
  theme?: 'light' | 'dark' | 'auto';
  size?: 'normal' | 'compact' | 'flexible';
  retry?: 'auto' | 'never';
  callback?: (token: string) => void;
  'expired-callback'?: () => void;
  'timeout-callback'?: () => void;
  'error-callback'?: (errorCode?: string) => void;
}

interface TurnstileInstance {
  render: (container: HTMLElement, options: TurnstileRenderOptions) => TurnstileWidgetId;
  reset: (widgetId?: TurnstileWidgetId) => void;
  remove: (widgetId?: TurnstileWidgetId) => void;
  getResponse: (widgetId?: TurnstileWidgetId) => string | undefined;
}

declare global {
  interface Window {
    turnstile?: TurnstileInstance;
  }
}

let turnstileScriptPromise: Promise<void> | null = null;

function loadTurnstileScript(): Promise<void> {
  if (typeof window === 'undefined') {
    return Promise.resolve();
  }
  if (window.turnstile) {
    return Promise.resolve();
  }
  if (turnstileScriptPromise) {
    return turnstileScriptPromise;
  }

  turnstileScriptPromise = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${TURNSTILE_SCRIPT_URL}"]`
    );

    if (existing) {
      if (window.turnstile) {
        resolve();
        return;
      }
      const handleLoad = () => resolve();
      const handleError = () => {
        turnstileScriptPromise = null;
        reject(new Error('Failed to load Cloudflare Turnstile script.'));
      };
      existing.addEventListener('load', handleLoad, { once: true });
      existing.addEventListener('error', handleError, { once: true });
      return;
    }

    const script = document.createElement('script');
    script.src = TURNSTILE_SCRIPT_URL;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => {
      turnstileScriptPromise = null;
      script.remove();
      reject(new Error('Failed to load Cloudflare Turnstile script.'));
    };
    document.head.appendChild(script);
  });

  return turnstileScriptPromise;
}

export interface CaptchaWidgetProps {
  action: 'admin_login' | 'book_appointment';
  onVerify: (token: string) => void;
  onExpire?: () => void;
  onError?: (message: string) => void;
  resetTrigger?: number;
  className?: string;
}

export function CaptchaWidget({
  action,
  onVerify,
  onExpire,
  onError,
  resetTrigger = 0,
  className = '',
}: CaptchaWidgetProps) {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || '';

  const containerRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<TurnstileWidgetId | null>(null);
  const onVerifyRef = useRef(onVerify);
  const onExpireRef = useRef(onExpire);
  const onErrorRef = useRef(onError);
  const lastResetTriggerRef = useRef(resetTrigger);

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [reloadNonce, setReloadNonce] = useState(0);

  useEffect(() => {
    onVerifyRef.current = onVerify;
  }, [onVerify]);

  useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  useEffect(() => {
    onErrorRef.current = onError;
  }, [onError]);

  useEffect(() => {
    if (!siteKey) {
      onVerifyRef.current('');
      onErrorRef.current?.('Security verification is not configured.');
      return;
    }

    let cancelled = false;
    setErrorMsg(null);

    const mountWidget = async () => {
      try {
        await loadTurnstileScript();
        if (cancelled || !containerRef.current || !window.turnstile) return;

        // Clean any prior widget instance before rendering (React Strict Mode safety)
        if (widgetIdRef.current !== null) {
          try {
            window.turnstile.remove(widgetIdRef.current);
          } catch {
            // Ignore stale widget removal errors
          }
          widgetIdRef.current = null;
        }
        containerRef.current.innerHTML = '';

        widgetIdRef.current = window.turnstile.render(containerRef.current, {
          sitekey: siteKey,
          action,
          theme: 'light',
          size: 'flexible',
          retry: 'auto',
          callback: (token: string) => {
            if (cancelled) return;
            setErrorMsg(null);
            onVerifyRef.current(token);
          },
          'expired-callback': () => {
            if (cancelled) return;
            onVerifyRef.current('');
            onExpireRef.current?.();
            setErrorMsg('Verification expired. Please complete it again.');
          },
          'timeout-callback': () => {
            if (cancelled) return;
            onVerifyRef.current('');
            onExpireRef.current?.();
            setErrorMsg('Verification timed out. Please retry.');
          },
          'error-callback': (code?: string) => {
            if (cancelled) return;
            onVerifyRef.current('');
            setErrorMsg('Security check could not load. Disable ad-blockers or retry.');
            onErrorRef.current?.(String(code || 'widget-error'));
          },
        });
      } catch {
        if (cancelled) return;
        onVerifyRef.current('');
        setErrorMsg('Security check could not load. Disable ad-blockers or retry.');
        onErrorRef.current?.('script-load-failed');
      }
    };

    void mountWidget();

    return () => {
      cancelled = true;
      if (widgetIdRef.current !== null && window.turnstile) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          // Ignore removal errors during unmount
        }
        widgetIdRef.current = null;
      }
    };
  }, [siteKey, action, reloadNonce]);

  useEffect(() => {
    if (resetTrigger > 0 && resetTrigger !== lastResetTriggerRef.current) {
      lastResetTriggerRef.current = resetTrigger;
      onVerifyRef.current('');
      setErrorMsg(null);
      if (widgetIdRef.current !== null && window.turnstile) {
        try {
          window.turnstile.reset(widgetIdRef.current);
        } catch {
          setReloadNonce((n) => n + 1);
        }
      }
    }
  }, [resetTrigger]);

  const handleManualRetry = useCallback(() => {
    onVerifyRef.current('');
    setErrorMsg(null);
    if (widgetIdRef.current !== null && window.turnstile) {
      try {
        window.turnstile.reset(widgetIdRef.current);
        return;
      } catch {
        // Fall through to full remount
      }
    }
    setReloadNonce((n) => n + 1);
  }, []);

  if (!siteKey) {
    return (
      <div
        role="alert"
        className={`flex min-h-[65px] items-center gap-2.5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs font-medium text-amber-900 ${className}`}
      >
        <AlertCircle className="h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
        <span>Security verification is not configured.</span>
      </div>
    );
  }

  return (
    <div className={`w-full min-w-0 ${className}`}>
      <div
        ref={containerRef}
        className="flex min-h-[65px] w-full max-w-full items-center overflow-hidden"
        aria-label="Cloudflare Turnstile security verification"
      />
      {errorMsg && (
        <div
          role="alert"
          className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900"
        >
          <span className="flex items-center gap-1.5 font-medium">
            <AlertCircle className="h-3.5 w-3.5 shrink-0 text-amber-700" aria-hidden="true" />
            {errorMsg}
          </span>
          <button
            type="button"
            onClick={handleManualRetry}
            className="inline-flex items-center gap-1 rounded-md border border-amber-300 bg-white px-2 py-1 text-[11px] font-semibold text-amber-900 transition hover:bg-amber-100"
          >
            <RefreshCw className="h-3 w-3" aria-hidden="true" />
            Retry check
          </button>
        </div>
      )}
    </div>
  );
}
