import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#FBFAF7",
          100: "#F5F3EE",
          200: "#EAE6DD",
        },
        ink: {
          900: "#0B0B0C",
          800: "#1A1A1C",
          700: "#2A2A2E",
          500: "#6B6B72",
          400: "#8E8E95",
          300: "#B8B8BF",
        },
        accent: {
          DEFAULT: "#C8A15C",
          soft: "#E9D9B7",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      letterSpacing: {
        tightish: "-0.015em",
        tighter2: "-0.035em",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(15,15,15,0.04), 0 8px 24px rgba(15,15,15,0.06)",
        lift: "0 2px 4px rgba(15,15,15,0.04), 0 20px 40px -12px rgba(15,15,15,0.12)",
      },
      animation: {
        "fade-up": "fade-up 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) both",
        "tick": "tick 60s linear infinite",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        tick: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
