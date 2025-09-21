import colors from "tailwindcss/colors";

module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  safelist: [
    "bg-bg",
    "text-text",
    "bg-bg/50",
    "bg-bg/80",
    "border-border",
    "border-accent/40",
    "hover:bg-accent/10",
    "hover:text-accent",
  ],
  theme: {
    extend: {
      colors: {
        ...colors, // ⬅️ pulls in Tailwind’s default palette
        bg: "rgb(var(--bg-color) / <alpha-value>)",
        text: "rgb(var(--text-color) / <alpha-value>)",
        accent: "rgb(var(--accent-color) / <alpha-value>)",
        card: "rgb(var(--card-bg) / <alpha-value>)",
        border: "rgb(var(--border-color) / <alpha-value>)",
        muted: "rgb(var(--muted-text) / <alpha-value>)",
      },
    },
  },
  plugins: [],
};
