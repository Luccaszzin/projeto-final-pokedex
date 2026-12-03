/** @type {import('tailwindcss').Config} */
export default {
  // O tema escuro é controlado por classe no <html>, aplicada pelo ThemeContext.
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
      },
      keyframes: {
        aparecer: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        flutuar: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulsar: {
          '0%, 100%': { opacity: '0.35' },
          '50%': { opacity: '0.7' },
        },
      },
      animation: {
        aparecer: 'aparecer 0.35s ease-out both',
        flutuar: 'flutuar 6s ease-in-out infinite',
        pulsar: 'pulsar 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
