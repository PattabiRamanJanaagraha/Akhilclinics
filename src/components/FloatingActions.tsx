import { MessageCircle, Phone } from 'lucide-react';
import { CLINIC } from '@/data/site-content';

export function FloatingActions() {
  return (
    <div className="no-print fixed bottom-5 right-4 z-30 flex flex-col gap-2.5 sm:bottom-6 sm:right-6">
      <a
        href={CLINIC.contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Akhil Clinic"
        className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#168A41] text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#127035] focus:outline-none focus:ring-2 focus:ring-[#168A41] focus:ring-offset-2 sm:h-auto sm:w-auto sm:gap-2 sm:px-4 sm:py-3"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span className="hidden text-sm font-semibold sm:inline">WhatsApp</span>
      </a>
      <a
        href={CLINIC.contact.telHref}
        aria-label={`Call ${CLINIC.contact.phoneDisplay}`}
        className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-primary text-white shadow-lg transition-transform hover:scale-105 hover:bg-brand-primary-hover focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2 sm:h-auto sm:w-auto sm:gap-2 sm:px-4 sm:py-3"
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
        <span className="hidden text-sm font-semibold sm:inline">Call Now</span>
      </a>
    </div>
  );
}
