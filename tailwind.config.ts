import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        xello: {
          bg: "#080808",
          card: "#0E0E0E",
          border: "#1C1C1C",
          orange: "#F97316",
          "orange-bright": "#FB923C",
          "orange-dim": "#EA580C",
          text: "#FAFAFA",
          muted: "#5A5A5A",
          "muted-light": "#888888",
        },
      },
      fontFamily: {
        mono: ["'JetBrains Mono'", "monospace"],
        sans: ["'Inter'", "sans-serif"],
      },
      animation: {
        "float-orb": "floatOrb 10s ease-in-out infinite",
        "float-orb-2": "floatOrb2 14s ease-in-out infinite",
        marquee: "marquee 30s linear infinite",
        "fade-up": "fadeUp 0.8s ease-out forwards",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        blink: "blink 1.2s step-end infinite",
      },
      keyframes: {
        floatOrb: {
          "0%, 100%": { transform: "translate(0px, 0px) scale(1)" },
          "33%": { transform: "translate(40px, -30px) scale(1.08)" },
          "66%": { transform: "translate(-25px, 20px) scale(0.94)" },
        },
        floatOrb2: {
          "0%, 100%": { transform: "translate(0px, 0px) scale(1)" },
          "40%": { transform: "translate(-35px, 25px) scale(1.06)" },
          "70%": { transform: "translate(20px, -20px) scale(0.96)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(28px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
