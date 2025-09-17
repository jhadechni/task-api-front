/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'handwritten': ['Shadows Into Light', 'cursive'],
        'handwritten-alt': ['Caveat', 'cursive'],
        'sans': ['Poppins', 'system-ui', 'sans-serif'],
      },
      colors: {
        'mint': {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
        },
        'peach': {
          50: '#fef7ed',
          100: '#fdedd3',
          200: '#fbd9a5',
          300: '#f8c06d',
          400: '#f59e0b',
          500: '#d97706',
          600: '#b45309',
          700: '#92400e',
          800: '#78350f',
          900: '#451a03',
        },
        'lavender': {
          50: '#faf5ff',
          100: '#f3e8ff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#a855f7',
          600: '#9333ea',
          700: '#7c3aed',
          800: '#6b21a8',
          900: '#581c87',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        'slide-up': 'slideInUp 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
        'float': 'stickyFloat 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        'wiggle': 'noteWiggle 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
        'bounce-gentle': 'gentleBounce 0.8s ease-in-out',
        'shimmer': 'shimmer 2s infinite',
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'sticky': '0 4px 12px rgba(0, 0, 0, 0.08), 0 8px 24px rgba(0, 0, 0, 0.12)',
        'sticky-hover': '0 8px 20px rgba(0, 0, 0, 0.12), 0 16px 40px rgba(0, 0, 0, 0.16)',
        'sticky-intense': '0 12px 28px rgba(0, 0, 0, 0.16), 0 20px 48px rgba(0, 0, 0, 0.24)',
      },
    },
  },
  plugins: [],
}