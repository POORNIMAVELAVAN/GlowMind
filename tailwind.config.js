/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        glowPink: "#ffb7d5",
        glowRose: "#ff8fb1",
        glowGold: "#ffd9a3",
        glowWhite: "#ffffffee",
        glowDark: "#4b3f4e",
      },

      backdropBlur: {
        xs: "2px",
      },

      boxShadow: {
        glow: "0 0 25px rgba(255,182,193,0.6)",
        soft: "0 4px 25px rgba(0,0,0,0.08)",
      },

      animation: {
        float: "float 4s ease-in-out infinite",
        fadeIn: "fadeIn 1.2s ease forwards",
        pop: "pop 0.3s ease-out",
      },

      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },

        fadeIn: {
          "0%": { opacity: 0, transform: "translateY(10px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },

        pop: {
          "0%": { transform: "scale(0.95)", opacity: 0 },
          "100%": { transform: "scale(1)", opacity: 1 },
        },
      },
    },
  },
  plugins: [],
};
