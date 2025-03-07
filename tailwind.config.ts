import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "rgb(243 236 225 / <alpha-value>)",
        secondary: "rgb(251 246 243 / <alpha-value>)",
        font: "rgb(111 89 76 / <alpha-value>)",
        light: "rgb(162 135 112 / <alpha-value>)",
      },
      fontFamily: {
        GowunBatang: ["GowunBatang"],
      }
    },
  },
  plugins: [require("tailwind-scrollbar-hide")],
} satisfies Config;
