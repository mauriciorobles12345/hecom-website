import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta oscura — negro, grises, plata
        primary:    "#0D0D0D",   // negro profundo
        "gray-900": "#111111",   // negro suave
        "gray-800": "#171717",   // gris muy oscuro
        "gray-700": "#1F1F1F",   // gris oscuro
        "gray-600": "#2A2A2A",   // gris carbón
        "gray-500": "#3D3D3D",   // gris medio-oscuro
        silver:     "#C0C0C0",   // plata
        "silver-2": "#9A9A9A",   // plata oscura
        "silver-3": "#707070",   // gris plata
        accent:     "#E8533A",   // coral del logo — único acento de color
        "accent-gold": "#F5A623",// dorado del logo
        "whatsapp": "#25D366",
      },
      fontFamily: {
        playfair: ["'Avenir Next'", "'Avenir'", "'Nunito Sans'", "sans-serif"],
        inter:    ["'Avenir Next'", "'Avenir'", "'Nunito Sans'", "sans-serif"],
        avenir:   ["'Avenir Next'", "'Avenir'", "'Nunito Sans'", "sans-serif"],
      },
      animation: {
        "marquee": "marquee 30s linear infinite",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
        "shimmer": "shimmer 3s linear infinite",
        "slide-up": "slideUp 0.6s ease-out forwards",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      boxShadow: {
        "glow-coral": "0 0 40px rgba(232, 83, 58, 0.25)",
        "glow-gold": "0 0 40px rgba(245, 166, 35, 0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
