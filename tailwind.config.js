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
          mint: '#ccfbf1',
          'mint-soft': '#f0fdfa',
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
        soft: '0 10px 30px -10px rgba(13, 148, 136, 0.12), 0 4px 12px -4px rgba(15, 23, 42, 0.05)',
        card: '0 8px 24px -6px rgba(15, 23, 42, 0.06), 0 2px 6px -2px rgba(13, 148, 136, 0.06)',
      },
    },
  },
  plugins: [],
};
