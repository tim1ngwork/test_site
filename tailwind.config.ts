import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    container: {
      center: true,
      padding: "1.25rem",
      screens: { "2xl": "1320px" },
    },
    extend: {
      colors: {
        // Wellness-палитра: глубокий индиго → нежно-голубой → бирюзовый → белый.
        ink: {
          50: "#F8FAFF",
          100: "#EEF2FF",
          200: "#D7DDFB",
          400: "#7C8AC9",
          600: "#3F4B97",
          800: "#1E1B4B",
          900: "#161538",
        },
        sky: {
          soft: "#BFDBFE",
          mist: "#DBEAFE",
        },
        teal: {
          accent: "#5EEAD4",
          glow: "#A7F3D0",
        },
        cream: "#FAFAF7",
        sand: "#F5F4EE",
      },
      fontFamily: {
        display: ["var(--font-display)", "Cormorant Garamond", "Georgia", "serif"],
        sans: [
          "var(--font-sans)",
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(30,27,75,0.04), 0 8px 24px rgba(30,27,75,0.06)",
        glow: "0 0 0 1px rgba(94,234,212,0.15), 0 12px 36px rgba(94,234,212,0.18)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        breathe: {
          "0%,100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.02)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s ease-out forwards",
        breathe: "breathe 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
