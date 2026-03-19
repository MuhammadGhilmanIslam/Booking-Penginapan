import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        cormorant: ["Cormorant Garamond", "Georgia", "serif"],
        sans: ["DM Sans", "system-ui", "sans-serif"],
      },
      colors: {
        cream: {
          50: "#FAFAF8",
          100: "#F5EFE6",
          200: "#F0EBE3",
          300: "#E8E4DD",
        },
        charcoal: {
          DEFAULT: "#1C1C1A",
          soft: "#2E2E2C",
          muted: "#3A3A38",
        },
        gold: {
          DEFAULT: "#B8975A",
          light: "#C9B99A",
          pale: "#E8D9C0",
        },
        stone: {
          DEFAULT: "#7A7267",
          light: "#B8B0A6",
          pale: "#C8C2BC",
        },
      },
      screens: {
        xs: "480px",
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease both",
        "slide-up": "slideUp 0.5s cubic-bezier(0.16,1,0.3,1) both",
        "card-reveal": "cardReveal 0.7s cubic-bezier(0.16,1,0.3,1) both",
      },
    },
  },
  plugins: [],
};

export default config;
