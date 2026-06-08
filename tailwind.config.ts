import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // paleta outdoor / camping
        bosque: {
          50: "#f1f7f0",
          100: "#dcecd9",
          200: "#bbd9b5",
          300: "#90bf87",
          400: "#65a05a",
          500: "#46823c",
          600: "#34672d",
          700: "#2a5226",
          800: "#244221",
          900: "#1f371d",
        },
        arena: {
          50: "#faf7f0",
          100: "#f1e9d6",
          200: "#e3d2ad",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
