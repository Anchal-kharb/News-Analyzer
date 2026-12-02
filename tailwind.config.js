/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Theme-driven via CSS variables (RGB channels) — supports Day / Dark / Eye-Protection
        paper: 'rgb(var(--nm-paper) / <alpha-value>)',
        surface: 'rgb(var(--nm-surface) / <alpha-value>)',
        offwhite: 'rgb(var(--nm-offwhite) / <alpha-value>)',
        ink: 'rgb(var(--nm-ink) / <alpha-value>)',
        charcoal: 'rgb(var(--nm-charcoal) / <alpha-value>)',
        smoke: 'rgb(var(--nm-smoke) / <alpha-value>)',
        mist: 'rgb(var(--nm-mist) / <alpha-value>)',
        line: 'rgb(var(--nm-line) / <alpha-value>)',
        accent: 'rgb(var(--nm-accent) / <alpha-value>)',
        'accent-bright': 'rgb(var(--nm-accent-bright) / <alpha-value>)',
        'accent-soft': 'rgb(var(--nm-accent-soft) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['Inter', 'Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Source Serif 4"', 'Georgia', 'serif'],
      },
      borderRadius: {
        xl2: '14px',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(23,23,23,0.04), 0 4px 12px rgba(23,23,23,0.05)',
        card: '0 1px 3px rgba(23,23,23,0.05), 0 10px 30px rgba(23,23,23,0.06)',
        lift: '0 4px 6px rgba(23,23,23,0.05), 0 20px 40px rgba(23,23,23,0.10)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s ease-out both',
        'fade-in': 'fade-in 0.4s ease-out both',
        'pulse-soft': 'pulse-soft 1.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
