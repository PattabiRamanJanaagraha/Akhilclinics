import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CLINIC } from '@/data/site-content';

export function ClinicInfoCard({ showMap = false }: { showMap?: boolean }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border-botanical bg-white shadow-card">
      <div className="p-6 sm:p-7">
        <span className="section-eyebrow mb-3">Visit Us</span>
        <h3 className="font-heading text-2xl font-bold text-ink-primary">{CLINIC.name}</h3>
        <p className="mt-1 text-sm font-medium text-brand-primary">
          {CLINIC.doctor.name}, {CLINIC.doctor.qualifications}
        </p>

        <dl className="mt-5 space-y-4 text-sm text-ink-secondary">
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary" aria-hidden="true" />
            <div>
              <dt className="sr-only">Address</dt>
              <dd>
                <p className="font-medium text-ink-primary">{CLINIC.address.line1}</p>
                <p>{CLINIC.address.line2}</p>
                <p className="mt-0.5 text-xs text-ink-secondary">
                  {CLINIC.address.landmark} · {CLINIC.address.note}
                </p>
              </dd>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary" aria-hidden="true" />
            <div>
              <dt className="sr-only">Clinic Timings</dt>
              <dd>
                <p className="font-medium text-ink-primary">{CLINIC.timings.days}</p>
                <p>
                  Morning: {CLINIC.timings.morning} · Evening: {CLINIC.timings.evening}
                </p>
                <p className="mt-0.5 text-xs text-ink-secondary">
                  {CLINIC.timings.walkInNote} {CLINIC.timings.closedBreak}.
                </p>
              </dd>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary" aria-hidden="true" />
            <div>
              <dt className="sr-only">Phone</dt>
              <dd>
                <a
                  href={CLINIC.contact.telHref}
                  className="font-semibold text-ink-primary hover:text-brand-primary hover:underline"
                >
                  {CLINIC.contact.phoneDisplay}
                </a>
                <p className="text-xs text-ink-secondary">Email: {CLINIC.contact.email}</p>
              </dd>
            </div>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap gap-2.5">
          <a href={CLINIC.contact.telHref} className="btn-primary text-xs sm:text-sm">
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call {CLINIC.contact.phoneRaw}
          </a>
          <a
            href={CLINIC.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp text-xs sm:text-sm"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp
          </a>
          <a
            href={CLINIC.address.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary text-xs sm:text-sm"
          >
            Get Directions
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {showMap && (
        <div className="border-t border-border-botanical bg-surface-soft">
          <iframe
            title="Akhil Clinic location map in Anna Nagar East, Chennai"
            src={CLINIC.address.mapsEmbedUrl}
            className="h-72 w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      )}
    </div>
  );
}
