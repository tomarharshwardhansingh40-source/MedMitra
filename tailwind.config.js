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
          violet: '#7c3aed',
          cyan: '#06b6d4',
          pink: '#ec4899',
        },
        status: {
          normal: '#16a34a',
          'normal-bg': 'rgba(22, 163, 74, 0.12)',
          attention: '#f59e0b',
          'attention-bg': 'rgba(245, 158, 11, 0.14)',
          critical: '#ef4444',
          'critical-bg': 'rgba(239, 68, 68, 0.14)',
        },
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '24px',
      },
      boxShadow: {
        soft: '0 14px 36px -12px rgba(79, 70, 229, 0.22), 0 4px 14px -4px rgba(15, 23, 42, 0.06)',
        card: '0 10px 28px -8px rgba(15, 23, 42, 0.08), 0 2px 8px -2px rgba(79, 70, 229, 0.07)',
        'glow-indigo': '0 0 28px -6px rgba(79, 70, 229, 0.38)',
        'glow-cyan': '0 0 28px -6px rgba(6, 182, 212, 0.35)',
        'glow-normal': '0 0 24px -4px rgba(22, 163, 74, 0.25)',
        'glow-attention': '0 0 24px -4px rgba(245, 158, 11, 0.26)',
        'glow-critical': '0 0 26px -4px rgba(239, 68, 68, 0.30)',
      },
    },
  },
  plugins: [],
};
