import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { CLINIC } from '@/data/site-content';

const plusJakartaSans = localFont({
  src: './fonts/plus-jakarta-sans-latin.woff2',
  weight: '600 800',
  style: 'normal',
  variable: '--font-plus-jakarta-sans',
  display: 'swap',
});

const inter = localFont({
  src: './fonts/inter-latin.woff2',
  weight: '400 600',
  style: 'normal',
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(CLINIC.domain),
  title: {
    default: 'Dr. P.K. Asokan, General Surgeon in Anna Nagar East, Chennai | Akhil Clinic',
    template: '%s | Akhil Clinic, Chennai',
  },
  description:
    'General and laparoscopic surgeon in Anna Nagar East, Chennai, for piles, fistula, hernia, appendicitis and gallstones at Akhil Clinic. Walk-ins Mon to Sat.',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: CLINIC.domain,
    siteName: CLINIC.name,
    title: 'Dr. P.K. Asokan, General Surgeon in Anna Nagar East, Chennai',
    description:
      '31 years of surgical experience. Consultations for piles, fistula, fissure, hernia, gallstones, breast lumps and diabetic foot ulcers in Tamil and English.',
    images: [{ url: CLINIC.doctor.portrait, alt: CLINIC.doctor.name }],
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-surface-page font-sans text-ink-primary antialiased">
        {children}
      </body>
    </html>
  );
}
