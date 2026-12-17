import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#050505",
        coal: "#0d0d0d",
        charcoal: "#181818",
        graphite: "#242424",
        silver: "#A6A6A6",
        platinum: "#F5F5F5",
      },
      fontFamily: {
        display: ['"Oswald Variable"', "Oswald", "Impact", "sans-serif"],
        sans: ['"Inter Variable"', "Inter", "system-ui", "sans-serif"],
        serif: ['"Playfair Display"', "Georgia", "serif"],
      },
      letterSpacing: { mega: "0.35em" },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        scrollDot: {
          "0%": { transform: "translateY(0)", opacity: "0" },
          "30%": { opacity: "1" },
          "100%": { transform: "translateY(18px)", opacity: "0" },
        },
        sheen: { from: { backgroundPosition: "200% 0" }, to: { backgroundPosition: "-200% 0" } },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        scrollDot: "scrollDot 1.8s ease-in-out infinite",
        sheen: "sheen 6s linear infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
