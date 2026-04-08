import type { Config } from 'tailwindcss'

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
          green:   '#0F7B6C',
          'green-d': '#0a5c51',
          'green-l': '#e8f5f3',
          'green-m': '#c5e8e3',
          orange:  '#F59E0B',
          'orange-d': '#d97706',
          bg:      '#fafaf9',
          text:    '#1a1a1a',
          muted:   '#6b7280',
          border:  '#e5e7eb',
          card:    '#ffffff',
          dark:    '#111111',
        },
      },
      fontFamily: {
        sans:    ['var(--font-bevietnam)', 'sans-serif'],
        display: ['var(--font-instrument)', 'serif'],
      },
      spacing: {
        page: 'var(--px-page)',
        section: 'var(--py-section)',
        'section-half': 'var(--py-half)',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulse: {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0.4' },
        },
        bob: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(6px)' },
        },
        micPulse: {
          '0%, 100%': { boxShadow: '0 0 0 8px rgba(15,123,108,0.15), 0 0 0 16px rgba(15,123,108,0.05)' },
          '50%':      { boxShadow: '0 0 0 14px rgba(15,123,108,0.08), 0 0 0 26px rgba(15,123,108,0.02)' },
        },
      },
      animation: {
        'fade-up':   'fadeUp 0.7s ease forwards',
        'fade-up-1': 'fadeUp 0.7s ease 0.1s forwards',
        'fade-up-2': 'fadeUp 0.7s ease 0.2s forwards',
        'fade-up-3': 'fadeUp 0.7s ease 0.35s forwards',
        'pulse-dot': 'pulse 2s infinite',
        'bob':       'bob 2s ease-in-out infinite',
        'mic-pulse': 'micPulse 2.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
export default config
