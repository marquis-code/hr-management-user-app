/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/components/**/*.{js,vue,ts}",
    "./app/layouts/**/*.vue",
    "./app/pages/**/*.vue",
    "./app/plugins/**/*.{js,ts}",
    "./app/app.vue",
    "./app/error.vue",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#008444',
          light: '#89C33F',
          dark: '#006B37',
        },
        secondary: {
          DEFAULT: '#89C33F',
          dark: '#76A836',
        },
        accent: {
          DEFAULT: '#FDFDFF',
        },
        background: '#FDFDFF',
        foreground: '#1A1A1A',
        border: '#F0F0F0',
      },
      fontFamily: {
        sans: ['Onest', 'Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
