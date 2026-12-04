import type { Config } from "tailwindcss";
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: { DEFAULT: "#15153f", 900: "#0e0e2b", 700: "#2a2a6b", 500: "#6a6a9a" },
        lime: { DEFAULT: "#a794ff", 200: "#e6e1ff", 100: "#f1eeff" },
        mist: "#f3f2fb",
        sage: "#dcdaf0",
        brand: { DEFAULT: "#2d1fa8", dark: "#15153f" },
      },
      fontFamily: { sans: ['"Instrument Sans"', "ui-sans-serif", "system-ui", "sans-serif"] },
      borderRadius: { "4xl": "2rem" },
    },
  },
  plugins: [],
} satisfies Config;
