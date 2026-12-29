/**
 * Pure, zero-dependency contact normalization and device-aware outreach link utility.
 */

export interface NormalizedPhone {
  isValid: boolean;
  raw: string;
  e164: string | null;
  display: string;
  telHref: string | null;
  waDigits: string | null;
  isIndian: boolean;
}

export interface AppointmentContactInput {
  patient_name: string;
  phone: string;
  email?: string | null;
  department_or_service: string;
  doctor_name?: string | null;
  preferred_date: string;
  preferred_time_slot?: string | null;
  status: string;
}

export interface OutreachLinks {
  phoneInfo: NormalizedPhone;
  email: string | null;
  message: string;
  telHref: string | null;
  mailtoHref: string | null;
  waChatWebHref: string | null;
  waChatMobileHref: string | null;
  waCallWebHref: string | null;
  waCallMobileHref: string | null;
  waChatHref: string | null;
  waCallHref: string | null;
  isMobile: boolean;
}

const SHORT_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

const STATUS_LABELS: Record<string, string> = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  completed: 'Completed',
  cancelled: 'Cancelled',
  no_show: 'No Show',
};

const BASIC_EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function invalidPhone(raw: string): NormalizedPhone {
  return {
    isValid: false,
    raw,
    e164: null,
    display: raw || 'Not provided',
    telHref: null,
    waDigits: null,
    isIndian: false,
  };
}

function formatIndianDisplay(tenDigits: string): string {
  return `+91 ${tenDigits.slice(0, 5)} ${tenDigits.slice(5)}`;
}

/**
 * Normalizes phone numbers for tel: and WhatsApp outreach links.
 * - 10-digit Indian, 11-digit leading 0, and 12-digit 91/+91 -> +91 E.164
 * - Explicit international numbers (+ followed by non-91 country code, 8–15 digits) -> preserved
 * - Leading 00 is converted to +
 */
export function normalizePhoneNumber(rawPhone: string | null | undefined): NormalizedPhone {
  const raw = typeof rawPhone === 'string' ? rawPhone.trim() : '';
  if (!raw) {
    return invalidPhone('');
  }

  // Strip spaces, hyphens, parentheses, and dots
  let compact = raw.replace(/[\s().-]/g, '');
  if (!compact) {
    return invalidPhone(raw);
  }

  // Reject unexpected non-digit / non-leading-plus characters
  if (/[^+\d]/.test(compact)) {
    return invalidPhone(raw);
  }
  if (compact.indexOf('+', 1) !== -1) {
    return invalidPhone(raw);
  }

  // Convert leading international dial prefix 00 to +
  if (compact.startsWith('00')) {
    compact = `+${compact.slice(2)}`;
  }

  const hasPlus = compact.startsWith('+');
  const digits = hasPlus ? compact.slice(1) : compact;

  if (!digits || !/^\d+$/.test(digits)) {
    return invalidPhone(raw);
  }

  if (hasPlus) {
    // Explicit +91 Indian number must have exactly 12 digits (91 + 10-digit subscriber)
    if (digits.startsWith('91')) {
      if (digits.length !== 12) {
        return invalidPhone(raw);
      }
      const e164 = `+${digits}`;
      return {
        isValid: true,
        raw,
        e164,
        display: formatIndianDisplay(digits.slice(2)),
        telHref: `tel:${e164}`,
        waDigits: digits,
        isIndian: true,
      };
    }

    // Explicit non-91 international number: 8–15 digits total
    if (digits.length < 8 || digits.length > 15) {
      return invalidPhone(raw);
    }
    const e164 = `+${digits}`;
    return {
      isValid: true,
      raw,
      e164,
      display: e164,
      telHref: `tel:${e164}`,
      waDigits: digits,
      isIndian: false,
    };
  }

  // No + prefix: auto-normalize Indian patterns first
  if (digits.length === 10) {
    const waDigits = `91${digits}`;
    const e164 = `+${waDigits}`;
    return {
      isValid: true,
      raw,
      e164,
      display: formatIndianDisplay(digits),
      telHref: `tel:${e164}`,
      waDigits,
      isIndian: true,
    };
  }

  if (digits.length === 11 && digits.startsWith('0')) {
    const local = digits.slice(1);
    const waDigits = `91${local}`;
    const e164 = `+${waDigits}`;
    return {
      isValid: true,
      raw,
      e164,
      display: formatIndianDisplay(local),
      telHref: `tel:${e164}`,
      waDigits,
      isIndian: true,
    };
  }

  if (digits.length === 12 && digits.startsWith('91')) {
    const e164 = `+${digits}`;
    return {
      isValid: true,
      raw,
      e164,
      display: formatIndianDisplay(digits.slice(2)),
      telHref: `tel:${e164}`,
      waDigits: digits,
      isIndian: true,
    };
  }

  // Generic length guard for non-standard numbers without +
  if (digits.length < 7 || digits.length > 15) {
    return invalidPhone(raw);
  }

  const e164 = `+${digits}`;
  return {
    isValid: true,
    raw,
    e164,
    display: e164,
    telHref: `tel:${e164}`,
    waDigits: digits,
    isIndian: false,
  };
}

/**
 * Formats a YYYY-MM-DD date string without timezone shifts (e.g. "29 Dec 2026").
 */
export function formatAppointmentDate(dateStr: string | null | undefined): string {
  const trimmed = typeof dateStr === 'string' ? dateStr.trim() : '';
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(trimmed);
  if (!match) {
    return trimmed || '—';
  }

  const year = Number.parseInt(match[1], 10);
  const month = Number.parseInt(match[2], 10);
  const day = Number.parseInt(match[3], 10);

  if (month < 1 || month > 12 || day < 1 || day > 31) {
    return trimmed;
  }

  const check = new Date(Date.UTC(year, month - 1, day));
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day
  ) {
    return trimmed;
  }

  return `${day} ${SHORT_MONTHS[month - 1]} ${year}`;
}

/**
 * Maps stored appointment status keys to readable labels.
 */
export function formatStatusLabel(status: string): string {
  if (Object.prototype.hasOwnProperty.call(STATUS_LABELS, status)) {
    return STATUS_LABELS[status];
  }
  const cleaned = status.trim().replace(/_/g, ' ');
  if (!cleaned) return 'Unknown';
  return cleaned.replace(/\b\w/g, (ch) => ch.toUpperCase());
}

/**
 * Builds the default prefilled clinic WhatsApp message for an appointment.
 */
export function buildAppointmentWhatsAppMessage(
  appointment: AppointmentContactInput
): string {
  const patientName = appointment.patient_name.trim() || 'Patient';
  const service = appointment.department_or_service.trim() || 'clinic';
  const doctorName =
    typeof appointment.doctor_name === 'string' ? appointment.doctor_name.trim() : '';
  const formattedDate = formatAppointmentDate(appointment.preferred_date);
  const timeSlot =
    typeof appointment.preferred_time_slot === 'string'
      ? appointment.preferred_time_slot.trim()
      : '';
  const statusLabel = formatStatusLabel(appointment.status);

  const doctorClause = doctorName ? ` with ${doctorName}` : '';
  const slotClause = timeSlot ? ` (${timeSlot})` : '';

  return (
    `Hello ${patientName}, this is Akhil Clinic (Anna Nagar East). ` +
    `We are reaching out regarding your ${service} appointment${doctorClause} ` +
    `scheduled for ${formattedDate}${slotClause}. ` +
    `Current status: ${statusLabel}. ` +
    `Please let us know if you have any questions.`
  )
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Detects mobile/tablet browsers safely on the client.
 * Always returns false during SSR to prevent hydration mismatches.
 */
export function detectMobileBrowser(): boolean {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return false;
  }

  const uaData = (navigator as Navigator & { userAgentData?: { mobile?: boolean } })
    .userAgentData;
  if (uaData && typeof uaData.mobile === 'boolean') {
    return uaData.mobile;
  }

  if (/Android|iPhone|iPad|iPod|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
    return true;
  }

  // iPadOS Safari desktop-mode user agent detection
  if (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) {
    return true;
  }

  return false;
}

/**
 * Builds device-aware phone, email, and WhatsApp outreach URLs for an appointment.
 * Desktop uses https://wa.me/ (Option A); mobile uses whatsapp://send? (Option C)
 * alongside wa.me fallback URLs.
 */
export function buildOutreachLinks(
  appointment: AppointmentContactInput,
  isMobile: boolean
): OutreachLinks {
  const phoneInfo = normalizePhoneNumber(appointment.phone);
  const rawEmail = typeof appointment.email === 'string' ? appointment.email.trim() : '';
  const email = rawEmail && BASIC_EMAIL_REGEX.test(rawEmail) ? rawEmail : null;
  const message = buildAppointmentWhatsAppMessage(appointment);
  const encodedMessage = encodeURIComponent(message);

  const waChatWebHref = phoneInfo.waDigits
    ? `https://wa.me/${phoneInfo.waDigits}?text=${encodedMessage}`
    : null;
  const waChatMobileHref = phoneInfo.waDigits
    ? `whatsapp://send?phone=${phoneInfo.waDigits}&text=${encodedMessage}`
    : null;
  const waCallWebHref = phoneInfo.waDigits ? `https://wa.me/${phoneInfo.waDigits}` : null;
  const waCallMobileHref = phoneInfo.waDigits
    ? `whatsapp://send?phone=${phoneInfo.waDigits}`
    : null;

  return {
    phoneInfo,
    email,
    message,
    telHref: phoneInfo.telHref,
    mailtoHref: email ? `mailto:${email}` : null,
    waChatWebHref,
    waChatMobileHref,
    waCallWebHref,
    waCallMobileHref,
    waChatHref: isMobile ? waChatMobileHref : waChatWebHref,
    waCallHref: isMobile ? waCallMobileHref : waCallWebHref,
    isMobile,
  };
}
