import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
        display: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
          soft: "hsl(var(--primary-soft))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        highlight: {
          DEFAULT: "hsl(var(--highlight))",
          foreground: "hsl(var(--highlight-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
        // Brand colors
        navy: {
          DEFAULT: "hsl(215 60% 22%)",
          light: "hsl(215 40% 35%)",
          dark: "hsl(215 60% 15%)",
        },
        cyan: {
          DEFAULT: "hsl(195 85% 45%)",
          light: "hsl(195 85% 55%)",
          dark: "hsl(200 90% 35%)",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xl: "calc(var(--radius) + 4px)",
        "2xl": "calc(var(--radius) + 8px)",
      },
      boxShadow: {
        soft: "var(--shadow-soft)",
        card: "var(--shadow-card)",
        glow: "var(--shadow-glow)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "spotlight": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "spotlight-reverse": {
          "0%": { transform: "rotate(360deg)" },
          "100%": { transform: "rotate(0deg)" },
        },
        "float-slow": {
          "0%": { transform: "translate(0, 0)" },
          "10%": { transform: "translate(100px, 50px)" },
          "20%": { transform: "translate(150px, -30px)" },
          "30%": { transform: "translate(80px, -80px)" },
          "40%": { transform: "translate(-50px, -100px)" },
          "50%": { transform: "translate(-120px, -40px)" },
          "60%": { transform: "translate(-100px, 60px)" },
          "70%": { transform: "translate(-30px, 120px)" },
          "80%": { transform: "translate(70px, 80px)" },
          "90%": { transform: "translate(120px, 20px)" },
          "100%": { transform: "translate(0, 0)" },
        },
        "float-slow-reverse": {
          "0%": { transform: "translate(0, 0)" },
          "10%": { transform: "translate(-80px, -60px)" },
          "20%": { transform: "translate(-130px, 40px)" },
          "30%": { transform: "translate(-60px, 100px)" },
          "40%": { transform: "translate(50px, 80px)" },
          "50%": { transform: "translate(110px, 20px)" },
          "60%": { transform: "translate(90px, -70px)" },
          "70%": { transform: "translate(20px, -110px)" },
          "80%": { transform: "translate(-70px, -80px)" },
          "90%": { transform: "translate(-100px, -20px)" },
          "100%": { transform: "translate(0, 0)" },
        },
        "float-medium": {
          "0%": { transform: "translate(0, 0)" },
          "12%": { transform: "translate(60px, -80px)" },
          "25%": { transform: "translate(120px, -20px)" },
          "37%": { transform: "translate(80px, 70px)" },
          "50%": { transform: "translate(-30px, 100px)" },
          "62%": { transform: "translate(-100px, 50px)" },
          "75%": { transform: "translate(-80px, -40px)" },
          "87%": { transform: "translate(-20px, -90px)" },
          "100%": { transform: "translate(0, 0)" },
        },
        "float-diagonal": {
          "0%": { transform: "translate(0, 0)" },
          "25%": { transform: "translate(150px, -100px)" },
          "50%": { transform: "translate(0, -150px)" },
          "75%": { transform: "translate(-150px, -50px)" },
          "100%": { transform: "translate(0, 0)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "spotlight": "spotlight 20s linear infinite",
        "spotlight-reverse": "spotlight-reverse 25s linear infinite",
        "float-slow": "float-slow 20s ease-in-out infinite",
        "float-slow-reverse": "float-slow-reverse 25s ease-in-out infinite",
        "float-medium": "float-medium 18s ease-in-out infinite",
        "float-diagonal": "float-diagonal 22s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
