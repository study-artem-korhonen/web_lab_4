/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      mobile: { max: "791px" },
      tablet: { min: "792px", max: "1136px" },
      desktop: { min: "1137px" },
    },
    extend: {},
  },
  plugins: [],
}