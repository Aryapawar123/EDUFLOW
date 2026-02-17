/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "primary": "#2463eb",
        "primary-dark": "#1d4ed8",
        "secondary": "#1e293b",
        "background-light": "#F3F4F6",
        "background-dark": "#111621",
        "surface": "#ffffff",
      },
      fontFamily: {
        "sans": ["Inter", "sans-serif"],
        "display": ["Poppins", "sans-serif"],
      },
      boxShadow: {
        'soft': '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
        'glow': '0 0 15px rgba(36, 99, 235, 0.3)',
      }
    },
  },
  plugins: [require('@tailwindcss/forms')],
}