/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        velvet: {
          950: '#22030a',
          900: '#2b0409',
          800: '#3a060c',
          700: '#4a0911',
          600: '#580c15',
          500: '#6d111c',
          400: '#86202b',
        },
        blush: {
          50: '#fff7f9',
          100: '#fff0f3',
          200: '#ffd6e0',
          300: '#ffb8c9',
          400: '#ff93ab',
          500: '#f4718f',
          600: '#dc4f72',
        },
        cream: {
          50: '#fffaf2',
          100: '#fdf6ec',
          200: '#f8ecd9',
          300: '#efdcc2',
          400: '#e3c9a8',
        },
        cocoa: {
          400: '#b07a5f',
          500: '#96624a',
          600: '#7c4e3a',
          700: '#633c2d',
          800: '#4a2b20',
        },
      },
      fontFamily: {
        sans: ['Nunito', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        script: ['"Dancing Script"', 'cursive'],
        hand: ['Caveat', 'cursive'],
      },
      boxShadow: {
        soft: '0 18px 50px -18px rgba(58, 6, 12, 0.45)',
        card: '0 30px 70px -30px rgba(34, 3, 10, 0.55)',
        innerlight: 'inset 0 1px 0 rgba(255,255,255,0.7)',
        glow: '0 0 30px rgba(255, 184, 201, 0.45)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0) rotate(-1deg)' },
          '50%': { transform: 'translateY(-16px) rotate(1deg)' },
        },
        sway: {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(2deg)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.35', transform: 'scale(0.9)' },
          '50%': { opacity: '1', transform: 'scale(1.1)' },
        },
        bob: {
          '0%, 100%': { transform: 'translateY(0) rotate(-1.5deg)' },
          '50%': { transform: 'translateY(-7px) rotate(1.5deg)' },
        },
        smoke: {
          '0%': { opacity: '0.9', transform: 'translateY(0) scale(0.6)' },
          '100%': { opacity: '0', transform: 'translateY(-90px) scale(1.8)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        float: 'float 4s ease-in-out infinite',
        'float-slow': 'floatSlow 7s ease-in-out infinite',
        sway: 'sway 5s ease-in-out infinite',
        twinkle: 'twinkle 3s ease-in-out infinite',
        bob: 'bob 3.6s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
      },
    },
  },
  plugins: [],
};
