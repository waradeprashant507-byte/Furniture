import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1d2a2e",
        teal: { DEFAULT: "#1f5f6b", dark: "#16464f" },
        clay: "#b8864b",
        mist: "#f3f6f5",
        blush: "#e9cdbd",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
