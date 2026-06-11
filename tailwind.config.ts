import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          DEFAULT: "#4A6741",
          light: "#8AAD7E",
        },
        mustard: {
          DEFAULT: "#D4A017",
          light: "#F0D98C",
        },
        surface: "#f2f5f0",
        brand: {
          black: "#1a1a1a",
          gray: "#666666",
          "gray-light": "#999999",
        },
      },
      fontFamily: {
        logo: ['"EB Garamond"', "Georgia", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
