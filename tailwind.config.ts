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
        sans: ["var(--font-montserrat)", "ui-sans-serif", "system-ui"],
        heading: ["var(--font-barlow-condensed)", "sans-serif"],
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        brand: {
          red: "#e11d48",      // Signature SLAM Red (from the 'L' in the logo)
          lightRed: "#f43f5e", // Light hover red
          darkGrey: "#1c1917", // Stone-900 / dark charcoal carbon
          silver: "#a1a1aa",   // Zinc-400 silver gray
          platinum: "#f4f4f5", // Zinc-100 platinum white
          zinc: "#18181b",
        }
      },
    },
  },
  plugins: [],
};
export default config;

