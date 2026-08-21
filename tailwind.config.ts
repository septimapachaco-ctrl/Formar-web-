import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/context/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#102e58",
          "blue-light": "#1c4a85",
          turquoise: "#127b7b",
          "turquoise-light": "#17a3a3",
          orange: "#f07a04",
          "orange-dark": "#cf6600",
          white: "#ffffff",
        },
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(90deg, #102e58, #127b7b)",
        "brand-gradient-diagonal": "linear-gradient(135deg, #102e58, #127b7b)",
        "brand-gradient-soft": "linear-gradient(90deg, rgba(16,46,88,0.06), rgba(18,123,123,0.06))",
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 30px -12px rgba(16, 46, 58, 0.25)",
        cta: "0 8px 20px -6px rgba(240, 122, 4, 0.55)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in-right": {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(0)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.5s ease-out forwards",
        "slide-in-right": "slide-in-right 0.3s ease-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;
