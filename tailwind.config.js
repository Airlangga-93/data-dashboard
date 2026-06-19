/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        // Menetapkan Inter sebagai font utama (sans-serif)
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};