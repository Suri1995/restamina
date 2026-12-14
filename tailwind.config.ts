import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { background: "#f2f4ed", foreground: "#17342d", muted: "#687a72", deep: "#123b32", deep2: "#1b5144", sage: "#a9c8b8", gold: "#c8ee73", forest: "#1b5144" },
      fontFamily: { display: ["DM Serif Display", "Georgia", "serif"], sans: ["DM Sans", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
export default config;
