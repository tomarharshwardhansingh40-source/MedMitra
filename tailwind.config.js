/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          teal: '#0d9488',
          'teal-dark': '#0f766e',
          'teal-light': '#14b8a6',
          'neon-teal': '#2dd4bf',
          mint: '#ccfbf1',
          'mint-soft': '#f0fdfa',
          emerald: '#10b981',
          violet: '#7c3aed',
          'violet-light': '#a78bfa',
          coral: '#fb7185',
        },
        mint: '#ccfbf1',
        status: {
          normal: '#16a34a',
          'normal-bg': '#dcfce7',
          attention: '#d97706',
          'attention-bg': '#fef3c7',
          critical: '#dc2626',
          'critical-bg': '#fee2e2',
        },
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(13, 148, 136, 0.18), 0 4px 12px -4px rgba(15, 23, 42, 0.06)',
        card: '0 8px 24px -6px rgba(15, 23, 42, 0.07), 0 2px 6px -2px rgba(13, 148, 136, 0.08)',
        'glow-normal': '0 0 24px -4px rgba(22, 163, 74, 0.25)',
        'glow-attention': '0 0 24px -4px rgba(217, 119, 6, 0.25)',
        'glow-critical': '0 0 26px -4px rgba(220, 38, 38, 0.30)',
        'glow-teal': '0 0 28px -6px rgba(45, 212, 191, 0.35)',
      },
    },
  },
  plugins: [],
};
