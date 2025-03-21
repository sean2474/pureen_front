import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      translate: {
        '1/2': '50%',
      },
      colors: {
        background: "rgb(243 236 225 / <alpha-value>)",
        secondary: "rgb(251 246 243 / <alpha-value>)",
        font: "rgb(111 89 76 / <alpha-value>)",
        subfont: "rgb(170 129 117 / <alpha-value>)",
        light: "rgb(162 135 112 / <alpha-value>)",
      },
      fontFamily: {
        GowunBatang: ["GowunBatang"],
      },
      animation: {
        shimmer: 'shimmer 1.5s infinite linear',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '200%' },
          '100%': { backgroundPosition: '-200%' },
        },
      },
      backgroundImage: {
        'gradient-custom': 'linear-gradient(to right, #D9D9D9 0%, #EDEEF1 50%, #D9D9D9 100%)',
      },
      backgroundSize: {
        custom: '300% 100%',
      },
    },
  },
  plugins: [
    require("tailwind-scrollbar-hide"),
    function({ addUtilities }: any) {
      addUtilities({
        '.center': {
          'justify-content': 'center',
          'align-items': 'center',
        },
        '.translate-1\\/2': {
          transform: 'translate(50%, 50%)',
        },
        '.-translate-1\\/2': {
          transform: 'translate(-50%, -50%)',
        },
      });
    }
  ],
} satisfies Config;
