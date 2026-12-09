/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Vazirmatn', 'Tahoma', 'Arial', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#eef6fc',
          100: '#d9ecf9',
          200: '#b3d8f2',
          300: '#7fbce8',
          400: '#4b9cdb',
          500: '#2b83cd',
          600: '#1769AA',
          700: '#135a92',
          800: '#104a78',
          900: '#0d3a5e',
          950: '#082740',
        },
        accent: {
          50: '#e9faf8',
          100: '#c9f2ed',
          200: '#9ce6de',
          300: '#62d6cb',
          400: '#30c2b6',
          500: '#20B8A8',
          600: '#16988b',
          700: '#147a71',
          800: '#13615b',
          900: '#114f4b',
          950: '#07302d',
        },
      },
      boxShadow: {
        soft: '0 2px 16px -2px rgba(23, 105, 170, 0.08), 0 4px 24px -4px rgba(23, 105, 170, 0.06)',
        card: '0 1px 3px rgba(16, 74, 120, 0.06), 0 10px 30px -10px rgba(16, 74, 120, 0.15)',
        lift: '0 4px 12px rgba(16, 74, 120, 0.08), 0 24px 48px -12px rgba(16, 74, 120, 0.22)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease-out both',
        'float-slow': 'float-slow 6s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
