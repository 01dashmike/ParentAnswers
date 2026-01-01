/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./lib/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ParentHelper Brand Colors (mapped to CSS variables)
        brand: {
          accent: "var(--color-accent)",
          "accent-light": "var(--color-accent-light)",
          "accent-dark": "var(--color-accent-dark)",
          terra: "var(--color-terra)",
          bg: "var(--color-background)",
          "bg-soft": "var(--color-background-soft)",
          text: "var(--color-text)",
          "text-muted": "var(--color-text-muted)",
          border: "var(--color-border)",
          "border-light": "var(--color-border-light)",
        },
      },
      boxShadow: {
        soft: "0 2px 8px rgba(0, 0, 0, 0.04)",
      },
      borderRadius: {
        xl: "0.75rem",
        "2xl": "1rem",
      },
    },
  },
  plugins: [require("@tailwindcss/typography"), require("tailwindcss-animate")],
};
