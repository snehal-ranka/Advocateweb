/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#faf8f3',
          100: '#f5f1e7',
          200: '#ebe3cf',
          300: '#ddd0b3',
          400: '#cea864',
          500: '#c4a852',
          600: '#a68c3c',
          700: '#8a7033',
          800: '#695430',
          900: '#564429',
          950: '#2d2414',
        },
        navy: {
          50: '#f6f8fb',
          100: '#ecf0f7',
          200: '#d9e2f0',
          300: '#b8cce7',
          400: '#8aadd9',
          500: '#6a94c9',
          600: '#5578b8',
          700: '#4b68a0',
          800: '#3d5483',
          900: '#34456b',
          950: '#1f2844',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
