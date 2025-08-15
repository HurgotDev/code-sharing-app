import type {Config} from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        foreground: "hsl(var(--foreground))",
        "foreground-muted": "hsl(var(--foreground-muted))",
        muted: "hsl(var(--muted))",
        primary: "hsl(var(--primary))",
      },
      fontFamily: {
        outfit: ["var(--font-outfit-sans)"],
      },
    },
  },
  plugins: [],
} satisfies Config;
