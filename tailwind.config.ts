import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#FDFBF7",
          100: "#FAF6EF",
          200: "#F5EDE2",
          300: "#EDE4D4",
          400: "#E2D6C2",
        },
        bakery: {
          brown: "#5C4033",
          "brown-light": "#8B7355",
          "brown-dark": "#3E2E24",
          gold: "#B8860B",
          "gold-light": "#D4A84B",
        },
      },
      fontFamily: {
        serif: ["var(--font-noto-serif)", "serif"],
        sans: ["var(--font-noto-sans)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
