import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        paper: "#F7F6F2",
        "paper-light": "#FDFCFA",
        ink: "#202820",
        "ink-muted": "#62665F",
        tangerine: "#CC0000",
        sun: "#F6C74A",
        leaf: "#78A86B",
        lake: "#BFE3EC",
        peach: "#F4C4A7",
        line: "#DADBD3",
        white: "#FFFFFF",
      },
      fontFamily: {
        display: ["var(--font-display)", "Fraunces", "Georgia", "serif"],
        body: ["var(--font-body)", "Instrument Sans", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "IBM Plex Mono", "monospace"],
      },
      borderRadius: {
        button: "10px",
        control: "12px",
        media: "18px",
        photo: "28px",
        field: "28px",
      },
      boxShadow: {
        photo: "0 20px 60px rgba(35, 48, 71, 0.12)",
      },
    }
  },
  plugins: []
};

export default config;

