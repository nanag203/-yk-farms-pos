/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#26472d',
          light: '#33603c',
          dark: '#1b3420',
        },
        moss: '#52796f',
        gold: {
          DEFAULT: '#e8b84b',
          dark: '#b8862a',
          soft: '#fbf1d6',
        },
        cream: '#f7f3e8',
        clay: '#b5542f',
        ink: '#1c241e',
      },
      fontFamily: {
        display: ['var(--font-poppins)', 'sans-serif'],
        body: ['var(--font-poppins)', 'sans-serif'],
        mono: ['var(--font-poppins)', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(38,71,45,0.06), 0 4px 16px rgba(38,71,45,0.06)',
        lift: '0 8px 24px rgba(38,71,45,0.18)',
      },
    },
  },
  plugins: [],
};
