import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        "out-soft": "cubic-bezier(0.22, 1, 0.36, 1)",
        spring: "cubic-bezier(0.34, 1.3, 0.64, 1)",
      },
      transitionDuration: {
        400: "400ms",
        500: "500ms",
        600: "600ms",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.55s var(--ease-out-soft, cubic-bezier(0.22, 1, 0.36, 1)) both",
        "fade-in": "fade-in 0.4s var(--ease-out-soft, cubic-bezier(0.22, 1, 0.36, 1)) both",
      },
      colors: {
        brand: {
          DEFAULT: "#E2561A",
          50: "#FFF4ED",
          100: "#FFE4D4",
          500: "#E2561A",
          600: "#C94A17",
          700: "#A33C14",
        },
        /** Saturated accents for highlights (KPIs, rails, chips). */
        shine: {
          red: "#E11D48",
          rose: "#F43F5E",
          purple: "#7C3AED",
          violet: "#8B5CF6",
          blue: "#2563EB",
          sky: "#0EA5E9",
        },
        /** Primary dashboard card surface */
        "card-deep": "#01203E",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xl: "12px",
        "2xl": "14px",
      },
      boxShadow: {
        soft: "0 8px 24px rgba(16, 24, 40, 0.06)",
        lift: "0 12px 40px rgba(16, 24, 40, 0.08), 0 0 0 1px rgba(15, 23, 42, 0.04)",
        inset: "inset 0 1px 0 rgba(255, 255, 255, 0.65)",
        sidebar: "4px 0 32px rgba(15, 23, 42, 0.04)",
      },
    },
  },
  plugins: [],
} satisfies Config;
