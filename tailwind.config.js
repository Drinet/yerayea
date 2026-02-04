/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        messenger: '#0084FF',
        messengerDark: '#0063E1',
      },
    },
  },
  plugins: [],
};
