/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#ad8b3a",
        charcoal: "#384248",
        "bg-section": "#F9F9F9",
        "text-muted": "#60686d",
        accent: "#B45309",
        "accent-light": "#D97706",
      },
      fontFamily: {
        prata: ["Prata", "serif"],
        inter: ["Inter", "sans-serif"],
      },
      keyframes: {
        heroScroll: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        slowZoom: {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.1)" },
        },
      },
      animation: {
        heroScroll: "heroScroll 20s linear infinite",
        slowZoom: "slowZoom 20s infinite alternate",
      },
    },
  },
  plugins: [],
};
