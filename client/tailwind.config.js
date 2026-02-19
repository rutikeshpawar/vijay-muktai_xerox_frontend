/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#F97316",
        dark: "#0F172A",
        success: "#10B981",
        info: "#0EA5E9",
        background: "#F8FAFC",
      },
      fontFamily: {
        sans: ["Plus Jakarta Sans", "sans-serif"],
        devanagari: ["Noto Sans Devanagari", "sans-serif"],
      },
      animation: {
        "pulse-slow": "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
