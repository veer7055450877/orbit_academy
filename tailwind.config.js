/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        orbit: {
          navy: "#022c22", // Renamed logic: This is now Deep Emerald (Primary)
          navyLight: "#064e3b", // Lighter Emerald
          gold: "#10b981", // Emerald Green (Accent)
          goldLight: "#34d399", // Light Emerald
          bg: "#f0fdf4", // Very light mint background
          text: "#064e3b", // Dark Green Text
          textLight: "#374151",
          highlight: "#dcfce7", // Mint highlight
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
      },
      animation: {
        'slow-spin': 'spin 20s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
