/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      animation: {
        'infinite-slider': 'infinite-slider var(--animation-duration) linear infinite',
      },
      keyframes: {
        'infinite-slider': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(calc(-50% - var(--gap) / 2))' },
        },
      },
    },
  },
  plugins: [],
};
