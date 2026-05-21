/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f0f7ff",
          100: "#e0effe",
          200: "#c7e0fc",
          300: "#a3cef9",
          400: "#7ab3f5",
          500: "#5b96f2",
          600: "#4a7ee8",
          700: "#3d67d6",
          800: "#3456c4",
          900: "#0B1F3A",
        },
        accent: {
          50: "#f0f9ff",
          100: "#e0f2fe",
          200: "#bae6fd",
          300: "#7dd3fc",
          400: "#38bdf8",
          500: "#4FC3F7",
          600: "#0284c7",
          700: "#0369a1",
          800: "#075985",
          900: "#082f49",
        },
        slate: {
          50: "#f8fafc",
          100: "#f1f5f9",
          200: "#e2e8f0",
          300: "#cbd5e1",
          400: "#94a3b8",
          500: "#64748b",
          600: "#475569",
          700: "#334155",
          800: "#1e293b",
          900: "#0f172a",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "avenir", "Helvetica", "Arial", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in",
        "slide-up": "slideUp 0.5s ease-out",
        "pulse-glow": "pulseGlow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: ".5" },
        },
      },
      boxShadow: {
        "soft": "0 2px 8px rgba(0, 0, 0, 0.1)",
        "soft-lg": "0 10px 25px rgba(0, 0, 0, 0.15)",
        "glow": "0 0 20px rgba(31, 118, 210, 0.3)",
        "inner-glow": "inset 0 0 20px rgba(31, 118, 210, 0.1)",
      },
      backdropFilter: {
        none: "none",
        blur: "blur(10px)",
      },
      backgroundImage: {
        "gradient-primary": "linear-gradient(135deg, #0B1F3A 0%, #1976D2 100%)",
        "gradient-soft": "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
      },
    },
  },
  plugins: [],
}
