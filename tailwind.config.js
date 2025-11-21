/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./**/*.html"],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: "#f97316",
          soft: "#fff4e0",
          strong: "#ffb347",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 18px 45px rgba(15,23,42,0.12)",
      },
    },
  },
  plugins: [],
};
