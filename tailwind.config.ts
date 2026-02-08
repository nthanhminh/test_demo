import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "ruby-dark": "#A3080C",
        "ruby-bright": "#D71921",
        "luxury-red": "#7A0002",
        "gold-dust": "#FFD700",
        "deep-red": "#A3080C",
        "velvet-red": "#D71921",
      },
      fontFamily: {
        display: ["Manrope", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
