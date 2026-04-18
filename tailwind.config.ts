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
        sans: ["var(--font-outfit)", "system-ui", "sans-serif"],
        display: ["var(--font-syne)", "system-ui", "sans-serif"],
      },
      colors: {
        ink: {
          950: "#050608",
          900: "#090b10",
          800: "#12151c",
          700: "#1a1e28",
        },
        mist: "#e4e4e7",
        coral: {
          DEFAULT: "#fb7185",
          glow: "#fda4af",
        },
        mint: {
          DEFAULT: "#34d399",
          dim: "#059669",
        },
        iris: "#a5b4fc",
      },
      backgroundImage: {
        "mesh-hero":
          "radial-gradient(ellipse 120% 80% at 20% -20%, rgba(52, 211, 153, 0.18), transparent 50%), radial-gradient(ellipse 100% 60% at 100% 0%, rgba(165, 180, 252, 0.2), transparent 45%), radial-gradient(ellipse 80% 50% at 50% 100%, rgba(251, 113, 133, 0.12), transparent 50%)",
        "grid-fade":
          "linear-gradient(to bottom, rgba(9, 11, 16, 0.3), #090b10), linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "64px 64px",
      },
      boxShadow: {
        glow: "0 0 80px -20px rgba(52, 211, 153, 0.35)",
        card: "0 25px 50px -12px rgba(0, 0, 0, 0.45)",
      },
      animation: {
        "fade-up":
          "fade-up 0.85s cubic-bezier(0.16, 1, 0.3, 1) both",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2.5s linear infinite",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
