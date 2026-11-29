/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        aurora: {
          bg: 'var(--bg)',
          surface: 'var(--surface)',
          text: 'var(--text)',
          muted: 'var(--muted)',
          border: 'var(--border)',
          primary: '#4f46e5',
          cyan: '#06b6d4',
        },
        status: {
          normal: '#16a34a',
          'normal-bg': 'rgba(22, 163, 74, 0.10)',
          attention: '#f59e0b',
          'attention-bg': 'rgba(245, 158, 11, 0.12)',
          critical: '#ef4444',
          'critical-bg': 'rgba(239, 68, 68, 0.12)',
        },
      },
      borderRadius: {
        xl: '12px',
        '2xl': '16px',
        '3xl': '20px',
      },
      boxShadow: {
        soft: '0 4px 16px -4px rgba(15, 23, 42, 0.08)',
        card: 'none',
      },
    },
  },
  plugins: [],
};
