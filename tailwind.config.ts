import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        carmesim: {
          50: "#fdf4f0",
          100: "#f7e1d6",
          200: "#efbfac",
          300: "#e69982",
          400: "#dc7359",
          500: "#c14a37",
          600: "#9a3527",
          700: "#72261d",
          800: "#5a1c16",
          900: "#3d110d",
          950: "#1f0807",
        },
        wine: {
          DEFAULT: "#5a1c16",
          deep: "#3d110d",
          dark: "#1f0807",
        },
        gold: {
          50: "#fdf9ed",
          100: "#fbf0c9",
          200: "#f5dc8e",
          300: "#eec554",
          400: "#e6ad29",
          500: "#cf9017",
          600: "#a96e13",
          700: "#7d5012",
          800: "#52340c",
          900: "#2a1b06",
        },
        champagne: "#f3e6c4",
        cream: "#faf3e7",
      },
      fontFamily: {
        display: ["var(--font-display)", "Cormorant Garamond", "serif"],
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        script: ["var(--font-script)", "Great Vibes", "cursive"],
      },
      letterSpacing: {
        widest2: "0.35em",
      },
      animation: {
        "fade-up": "fadeUp 0.8s ease-out forwards",
        "fade-in": "fadeIn 1s ease-out forwards",
        "slow-zoom": "slowZoom 18s ease-in-out infinite alternate",
        "shimmer": "shimmer 3s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slowZoom: {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.08)" },
        },
        shimmer: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
