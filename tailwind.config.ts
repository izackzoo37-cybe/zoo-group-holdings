import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#080808",
        charcoal: "#171717",
        ivory: "#F5F3EF",
        gold: { DEFAULT: "#D4AF37", muted: "#B89B5E", deep: "#7D6328" },
      },
      fontFamily: {
        serif: ["Cormorant Garamond", "Georgia", "serif"],
        display: ["Montserrat Variable", "system-ui", "sans-serif"],
        sans: ["Inter Variable", "system-ui", "sans-serif"],
      },
      letterSpacing: { eyebrow: "0.28em" },
    },
  },
  plugins: [],
};
export default config;
