import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        black: "var(--color-black)",
        white: "var(--color-white)",
        neo: {
          bg: "var(--color-neo-bg)",
          ink: "var(--color-neo-ink)",
          accent: "var(--color-neo-accent)",
          "accent-hover": "var(--color-neo-accent-hover)",
          secondary: "var(--color-neo-secondary)",
          "secondary-hover": "var(--color-neo-secondary-hover)",
          muted: "var(--color-neo-muted)",
        },
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
      },
      boxShadow: {
        "neo-sm": "4px 4px 0px 0px var(--color-neo-shadow)",
        "neo-md": "8px 8px 0px 0px var(--color-neo-shadow)",
        "neo-lg": "12px 12px 0px 0px var(--color-neo-shadow)",
        "neo-xl": "16px 16px 0px 0px var(--color-neo-shadow)",
        "neo-sm-white": "4px 4px 0px 0px var(--color-neo-shadow-inverted)",
        "neo-md-white": "8px 8px 0px 0px var(--color-neo-shadow-inverted)",
      },
      borderRadius: {
        none: "0px",
      },
      transitionTimingFunction: {
        mech: "linear",
      },
      keyframes: {
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
      animation: {
        "spin-slow": "spin-slow 12s linear infinite",
        marquee: "marquee 28s linear infinite",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
