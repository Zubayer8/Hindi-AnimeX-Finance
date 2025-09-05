/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './web/index.html',
    './web/src/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class', // or 'media' or 'class'
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#4A90E2',
          DEFAULT: '#4A90E2',
          dark: '#357ABD',
        },
        secondary: {
          light: '#FFC107',
          DEFAULT: '#FFC107',
          dark: '#FFA000',
        },
        background: {
          light: '#FFFFFF',
          dark: '#1A202C',
        },
        text: {
          light: '#1A202C',
          dark: '#E2E8F0',
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
