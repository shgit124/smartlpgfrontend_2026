/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'sans': ['Outfit', 'sans-serif'],
      },
      colors: {
        'primary-dark': '#090c15',
        'secondary-dark': '#121826',
        'accent-cyan': '#00d2ff',
        'accent-blue': '#3a7bd5',
        'text-main': '#f8fafc',
        'text-muted': '#94a3b8',
      },
    },
  },
  plugins: [],
}
