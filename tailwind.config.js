/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#f0f4fa",
          100: "#dce5f3",
          600: "#1e3a8a",
          700: "#172554",
          800: "#0f1e3d",
          900: "#0a162e",
          950: "#060e20"
        },
        lavender: {
          50: "#f5f3ff",
          100: "#ede9fe",
          200: "#ddd6fe",
          500: "#8b5cf6",
          600: "#7c3aed"
        }
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        display: ["Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"]
      },
      boxShadow: {
        card: "0 1px 3px rgba(15, 23, 42, 0.05), 0 10px 28px -10px rgba(15, 23, 42, 0.08)",
        "card-hover": "0 4px 12px rgba(15, 23, 42, 0.06), 0 18px 38px -12px rgba(30, 58, 138, 0.14)"
      }
    }
  },
  plugins: []
};
