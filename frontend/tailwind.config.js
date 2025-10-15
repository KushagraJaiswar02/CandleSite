/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#D4AF37',
        secondary: '#F5E6CA',
        background: '#FFF8F0',
        text: '#2C2C2C',
        accent: '#D8A7B1',
      },
    },
  },
  plugins: [],
}
