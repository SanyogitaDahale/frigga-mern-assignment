/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Outfit", "system-ui", "sans-serif"],
        serif: ["Fraunces", "Georgia", "serif"],
      },
      colors: {
        ink: "#18312f",
        paper: "#f4f7f5",
        moss: "#167d70",
        clay: "#c76b48",
      },
    },
  },
  plugins: [],
};
