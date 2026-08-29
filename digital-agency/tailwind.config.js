/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          pink: '#f97eb9',
          peach: '#ffc3a3',
          charcoal: '#212121',
          ivory: '#fcf9f6',
          surface: '#fff7f5',
        },
      },
      boxShadow: {
        soft: '0 20px 40px rgba(33, 33, 33, 0.12)',
      },
    },
  },
  plugins: [],
};