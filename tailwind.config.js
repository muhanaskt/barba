/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'site-black': '#0a0a0a',
        'site-black-soft': '#131210',
        'site-white': '#f5f2ee',
        accent: '#c8b89a',
        'accent-dark': '#8a7a65',
      },
      fontFamily: {
        display: ["'PP Neue Montreal'", "'Helvetica Neue'", 'Helvetica', 'Arial', 'sans-serif'],
      },
    },
  },
};
