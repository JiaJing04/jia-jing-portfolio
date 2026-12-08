import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // Still referenced by the archived components/DeveloperWorld.tsx.
      colors: { paper: "var(--paper)", ink: "var(--ink)" },
      fontFamily: {
        sans: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
