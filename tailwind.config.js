/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx}",
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#FFF9F5",
        "soft-pink": "#F5DCE3",
        "primary-pink": "#D99AAA",
        "deep-text": "#59434B",
        "champagne-gold": "#D9BD91",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        arabic: ["var(--font-tajawal)", "sans-serif"],
      },
      boxShadow: {
        romantic: "0 10px 30px -10px rgba(217, 154, 170, 0.35)",
        "romantic-hover": "0 14px 36px -8px rgba(217, 154, 170, 0.55)",
      },
    },
  },
  plugins: [],
};