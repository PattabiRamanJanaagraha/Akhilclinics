import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#096B17',
          'primary-hover': '#075713',
          'primary-deep': '#05430F',
          'primary-dark': '#032F0B',
          'primary-soft': '#E6F4E9',
          'primary-100': '#C0E5C8',
          'primary-200': '#99D5A6',
          secondary: '#26A742',
          'secondary-light': '#4CB663',
          accent: '#4BB86D',
          'accent-hover': '#3C9557',
          'accent-deep': '#2D7141',
          'accent-soft': '#F0FAF3',
          'accent-100': '#D9F2E2',
          whatsapp: '#25D366',
        },
        surface: {
          page: '#FFFFFF',
          soft: '#F8FAFC',
          botanical: '#F7F9F5',
          beige: '#FFFEF5',
        },
        border: {
          subtle: '#E2E8F0',
          botanical: '#E5E9E3',
        },
        ink: {
          primary: '#0F172A',
          secondary: '#475569',
        },
        semantic: {
          success: '#059669',
          warning: '#D97706',
          error: '#DC2626',
          info: '#2563EB',
        },
      },
      fontFamily: {
        heading: ['var(--font-plus-jakarta-sans)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(15, 23, 42, 0.04), 0 1px 2px rgba(15, 23, 42, 0.03)',
        elevated: '0 12px 32px -12px rgba(9, 107, 23, 0.12), 0 4px 12px -4px rgba(15, 23, 42, 0.06)',
      },
    },
  },
  plugins: [],
};

export default config;
