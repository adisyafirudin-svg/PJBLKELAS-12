import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        softPink: {
          DEFAULT: "#E8A7B5",
          50: "#FAF0F2",
          100: "#F5E2E6",
          200: "#ECC5CD",
          300: "#E8A7B5",
          400: "#D98698",
          500: "#C7697D",
          600: "#A94B5F",
        },
        dustyRose: {
          DEFAULT: "#C77D91",
          50: "#FAF2F4",
          100: "#F3E3E7",
          200: "#E5C5CD",
          300: "#D6A3B2",
          400: "#C77D91",
          500: "#A85D72",
          600: "#8B4657",
        },
        cream: {
          DEFAULT: "#FFF9F7",
          50: "#FFFFFF",
          100: "#FFF9F7",
          200: "#FDF0EC",
          300: "#F9E4DC",
          400: "#F4D2C6",
        },
        charcoal: {
          DEFAULT: "#292329",
          50: "#F6F5F6",
          100: "#E6E4E6",
          200: "#C4C0C5",
          300: "#99939B",
          400: "#69636C",
          500: "#453E46",
          600: "#292329",
          700: "#1E191E",
          800: "#151115",
          900: "#0D0A0D",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Playfair Display", "Georgia", "serif"],
        sans: ["var(--font-montserrat)", "Plus Jakarta Sans", "Inter", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 30px -5px rgba(201, 125, 145, 0.08), 0 4px 12px -2px rgba(41, 35, 41, 0.03)",
        glass: "0 8px 32px 0 rgba(199, 125, 145, 0.12)",
        glow: "0 0 25px rgba(232, 167, 181, 0.45)",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out forwards",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
