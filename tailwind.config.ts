import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { deep: "#10241c", deep2: "#183629", sage: "#b9cdb0", gold: "#e9b24c", forest: "#2f6a4c" },
      fontFamily: { display: ["Fraunces", "Georgia", "serif"], sans: ["Manrope", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
export default config;
