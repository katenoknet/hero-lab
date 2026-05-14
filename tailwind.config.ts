import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#181925",
        violet: "#918df6",
        lavender: "#dad9fc",
        lilac: "#9580ff",
        blush: "#fafafa",
        mint: "#def6e4",
        coral: "#d6409f",
        grayline: "#e8e8e8",
        muted: "#666666",
        soft: "#00000008",
        accent: "#b9a7ff",
        green: "#33c758",
        blue: "#2c78fc"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-inter)", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "rgba(0, 0, 0, 0.08) 0px 1px 1px 1px, rgba(0, 0, 0, 0.06) 0px 0px 0px 0.5px",
        soft: "rgba(0, 0, 0, 0.08) 0px 1px 1px 0px, rgba(0, 0, 0, 0.05) 0px 0px 0px 1px",
        lift: "rgba(0, 0, 0, 0.06) 0px 1px 3px 0px, rgba(0, 0, 0, 0.06) 0px 8px 16px 0px, rgba(0, 0, 0, 0.02) 0px 0px 0px 1px"
      }
    }
  },
  plugins: []
};

export default config;
