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
        bg: "var(--bg)",
        panel: "var(--panel)",
        raised: "var(--raised)",
        hover: "var(--hover)",
        ink: "rgb(238 234 226 / <alpha-value>)",
        muted: "var(--muted)",
        faint: "var(--faint)",
        rule: "var(--rule)",
        "rule-strong": "var(--rule-strong)",
        accent: "rgb(251 146 60 / <alpha-value>)",
        sheet: "var(--sheet)",
        "sheet-ink": "var(--sheet-ink)",
        "sheet-muted": "var(--sheet-muted)",
        mark: "var(--mark)",
        good: "rgb(143 207 159 / <alpha-value>)",
        bad: "rgb(241 154 139 / <alpha-value>)",
        warn: "rgb(233 196 106 / <alpha-value>)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;
