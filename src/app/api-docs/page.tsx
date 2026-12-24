import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Download, FileJson } from 'lucide-react';
import { SwaggerViewer } from '@/components/SwaggerViewer';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'REST API Documentation (Swagger) | Akhil Clinic',
  description:
    'Interactive OpenAPI 3.0.3 Swagger UI for the Akhil Clinic portable PostgreSQL REST API.',
  robots: { index: false, follow: false },
};

export default function ApiDocsPage() {
  return (
    <div className="min-h-screen bg-surface-soft text-ink-primary">
      <header className="border-b border-border-subtle bg-white">
        <div className="container-clinical flex flex-wrap items-center justify-between gap-4 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-primary-soft text-brand-primary">
              <FileJson className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h1 className="font-heading text-lg font-extrabold text-ink-primary sm:text-xl">
                Akhil Clinic REST API — Swagger UI
              </h1>
              <p className="text-xs text-ink-secondary">
                OpenAPI 3.0.3 specification · Portable PostgreSQL (`pg`) API collection
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="/api/openapi.json"
              download="akhilclinics-openapi.json"
              className="btn-primary px-4 py-2 text-xs"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download OpenAPI JSON
            </a>
            <Link href="/" className="btn-secondary px-4 py-2 text-xs">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to Site
            </Link>
          </div>
        </div>
      </header>

      <main className="container-clinical py-8">
        <div className="mb-5 rounded-xl border border-brand-primary-100 bg-brand-accent-soft px-4 py-3 text-xs text-ink-secondary sm:text-sm">
          <strong className="text-brand-primary">Import Anywhere:</strong> Use{' '}
          <a
            href="/api/openapi.json"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono font-semibold text-brand-primary underline"
          >
            /api/openapi.json
          </a>{' '}
          or <code className="font-mono">docs/openapi.json</code> directly in Postman,
          Insomnia, Bruno, or Swagger Editor.
        </div>

        <SwaggerViewer specUrl="/api/openapi.json" />
      </main>
    </div>
  );
}
