/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'franklin': ['"Franklin Gothic Medium"', 'Arial Narrow', 'Arial', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#00D9FF',
          light: '#33E3FF',
          dark: '#00B8D9',
        },
        cyan: {
          DEFAULT: '#00D9FF',
          light: '#33E3FF',
          dark: '#00B8D9',
        },
        'text-secondary': '#a0a0a0',
      },
    },
  },
  plugins: [],
}
