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
          bg: "#050505",
          surface: "#0C0C0C",
          "surface-2": "#111111",
          orange: "#F97316",
          "orange-bright": "#FB923C",
          "orange-dim": "#EA580C",
          text: "#FAFAFA",
          "text-2": "#A3A3A3",
          muted: "#636363",
        },
      },
      borderColor: {
        DEFAULT: "rgba(255,255,255,0.08)",
        xello: {
          DEFAULT: "rgba(255,255,255,0.08)",
          strong: "rgba(255,255,255,0.14)",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-grotesk)", "var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      animation: {
        "float-orb": "floatOrb 12s ease-in-out infinite",
        "float-orb-2": "floatOrb2 16s ease-in-out infinite",
        marquee: "marquee 36s linear infinite",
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
      },
    },
  },
  plugins: [],
};
export default config;
