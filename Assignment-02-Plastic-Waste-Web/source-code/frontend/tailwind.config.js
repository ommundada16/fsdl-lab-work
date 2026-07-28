/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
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
        eco: {
          green: '#2D7A3A',
          light: '#4CAF50',
          dark: '#1B5E20',
          bg: '#F1F8F2',
          yellow: '#FFF9C4',
          gold: '#F9A825',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'coin-pop': 'coinPop 0.6s ease-out',
        'pulse-green': 'pulseGreen 2s infinite',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        slideUp: { '0%': { transform: 'translateY(20px)', opacity: 0 }, '100%': { transform: 'translateY(0)', opacity: 1 } },
        coinPop: { '0%': { transform: 'scale(0) rotate(-10deg)' }, '60%': { transform: 'scale(1.2) rotate(5deg)' }, '100%': { transform: 'scale(1) rotate(0deg)' } },
        pulseGreen: { '0%, 100%': { boxShadow: '0 0 0 0 rgba(34, 197, 94, 0.4)' }, '50%': { boxShadow: '0 0 0 10px rgba(34, 197, 94, 0)' } },
      },
    },
  },
  plugins: [],
};
