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
        primary: {
          DEFAULT: "#3b82f6", // Blue
          dark: "#1d4ed8",
        },
        secondary: {
          DEFAULT: "#8b5cf6", // Purple
          dark: "#6d28d9",
        },
        background: "#0a0a0a", // Black background
        card: "#171717",
      },
    },
  },
  plugins: [],
};
export default config;