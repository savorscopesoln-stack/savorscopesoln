import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ---- SavorScope Soln — dark/lime design tokens ----
        bg: {
          DEFAULT: "#080A0D",
          alt: "#0C0F13",
        },
        surface: {
          DEFAULT: "#11151A",
          card: "#171C22",
        },
        text: {
          primary: "#F5F7FA",
          muted: "#A7AFB9",
        },
        accent: {
          DEFAULT: "#B7F34A",
          600: "#9FE02E",
          ink: "#0B1006",
        },
        cyan: {
          DEFAULT: "#36D9FF",
        },
        border: {
          DEFAULT: "rgba(245,247,250,0.10)",
          strong: "rgba(245,247,250,0.20)",
        },
        error: "#E5533D",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        sm: "4px",
        md: "10px",
        lg: "18px",
        pill: "999px",
      },
      boxShadow: {
        card: "0 2px 24px rgba(0,0,0,0.35)",
        lift: "0 24px 70px rgba(0,0,0,0.55)",
        glow: "0 0 0 1px rgba(183,243,74,0.25), 0 0 40px rgba(183,243,74,0.12)",
      },
      maxWidth: {
        content: "1320px",
      },
      fontSize: {
        hero: "clamp(3rem, 8vw, 7.5rem)",
      },
    },
  },
  plugins: [],
};

export default config;
