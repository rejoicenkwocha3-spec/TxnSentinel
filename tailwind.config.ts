import type { Config } from "tailwindcss";
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: { DEFAULT: "#262f10", 900: "#1c230b", 700: "#3a4620", 500: "#6b7a52" },
        lime: { DEFAULT: "#b8fc80", 200: "#e3f9d3", 100: "#eefbe3" },
        mist: "#f2f5f3",
        sage: "#dfe3cd",
        brand: { DEFAULT: "#2d1fa8", dark: "#15153f" },
      },
      fontFamily: { sans: ['"Instrument Sans"', "ui-sans-serif", "system-ui", "sans-serif"] },
      borderRadius: { "4xl": "2rem" },
    },
  },
  plugins: [],
} satisfies Config;
