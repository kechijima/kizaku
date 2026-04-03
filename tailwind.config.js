/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './app.vue',
    './pages/**/*.vue',
    './components/**/*.vue',
    './composables/**/*.ts',
    './layouts/**/*.vue',
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Noto Serif JP"', 'serif'],
        sans: ['"Noto Sans JP"', 'sans-serif'],
      },
      colors: {
        kizasu: {
          50: '#faf9f7',
          100: '#f0ede8',
          800: '#292524',
          900: '#1c1917',
        },
      },
    },
  },
  plugins: [],
}
