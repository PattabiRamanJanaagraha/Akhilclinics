'use client';

import { useEffect, useRef, useState } from 'react';

declare global {
  interface Window {
    SwaggerUIBundle?: (opts: Record<string, unknown>) => unknown;
    SwaggerUIStandalonePreset?: unknown;
  }
}

export function SwaggerViewer({ specUrl }: { specUrl: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const cssId = 'swagger-ui-css';
    if (!document.getElementById(cssId)) {
      const link = document.createElement('link');
      link.id = cssId;
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/swagger-ui-dist@5.17.14/swagger-ui.css';
      document.head.appendChild(link);
    }

    const initSwagger = () => {
      if (!window.SwaggerUIBundle || !containerRef.current) return;
      containerRef.current.innerHTML = '';
      window.SwaggerUIBundle({
        url: specUrl,
        dom_id: '#swagger-ui-root',
        deepLinking: true,
        docExpansion: 'list',
        filter: true,
        withCredentials: true,
        tryItOutEnabled: true,
        presets: [
          (window.SwaggerUIBundle as unknown as { presets: { apis: unknown } }).presets.apis,
          window.SwaggerUIStandalonePreset,
        ],
        layout: 'BaseLayout',
      });
    };

    const loadScript = (id: string, src: string) =>
      new Promise<void>((resolve, reject) => {
        const existing = document.getElementById(id) as HTMLScriptElement | null;
        if (existing) {
          if (existing.dataset.loaded === 'true') return resolve();
          existing.addEventListener('load', () => resolve(), { once: true });
          existing.addEventListener('error', () => reject(new Error(`Failed to load ${src}`)), {
            once: true,
          });
          return;
        }
        const script = document.createElement('script');
        script.id = id;
        script.src = src;
        script.async = true;
        script.onload = () => {
          script.dataset.loaded = 'true';
          resolve();
        };
        script.onerror = () => reject(new Error(`Failed to load ${src}`));
        document.body.appendChild(script);
      });

    Promise.all([
      loadScript('swagger-ui-bundle', 'https://unpkg.com/swagger-ui-dist@5.17.14/swagger-ui-bundle.js'),
      loadScript('swagger-ui-preset', 'https://unpkg.com/swagger-ui-dist@5.17.14/swagger-ui-standalone-preset.js'),
    ])
      .then(initSwagger)
      .catch(() => {
        setError(
          'Unable to load interactive Swagger UI assets from CDN. You can still download the OpenAPI 3.0.3 JSON spec directly above.'
        );
      });
  }, [specUrl]);

  if (error) {
    return (
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900">
        {error}
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-border-subtle bg-white p-2 shadow-card sm:p-4">
      <div id="swagger-ui-root" ref={containerRef} />
    </div>
  );
}
