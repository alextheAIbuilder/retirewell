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
        charcoal: {
          DEFAULT: "#1C1917",
          800: "#292524",
          700: "#44403c",
          600: "#57534e",
        },
        blue: {
          brand: "#2563EB",
          light: "#3b82f6",
          dark: "#1d4ed8",
        },
        gold: {
          DEFAULT: "#D4AF37",
          light: "#F0D060",
          dark: "#A98B2A",
        },
      },
      fontFamily: {
        serif: ["Cormorant Garamond", "serif"],
        sans: ["Source Sans Pro", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
