/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],

  theme: {
    screens: {
      sm: "350px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },

    colors: {
      transparent: "transparent",
      current: "currentColor",

      white: "#F2EFE9",
      black: "#061020",

      // Portfolio brand colors
      navy: "#061020",
      surface: "#0B192B",
      surfaceLight: "#12263B",
      steelBlue: "#28658A",
      steelBlueHover: "#347DA6",
      silver: "#C6C5C4",

      // Legacy colors retained for compatibility
      brown: "#53423e",
      lightBrown: "#645550",
      darkBrown: "#2c2523",
      cyan: "#15d1e9",
      lightCyan: "#88e5f0",
      darkCyan: "#009fb3",
      orange: "#fb9718",
      lightOrange: "#fac27b",
      darkOrange: "#d28422",
      grey: "#626965",
      lightGrey: "#978580",
      darkGrey: "#3f4441",
      mediumPurple: "#9370DB",
      purple: "#800080",
    },

    extend: {
      boxShadow: {
        // Subtle shadows suitable for the portfolio
        cyanShadow: "0 0 20px rgba(40, 101, 138, 0.15)",
        cyanBigShadow: "0 0 80px rgba(40, 101, 138, 0.12)",
        cyanMediumShadow: "0 0 40px rgba(40, 101, 138, 0.15)",

        orangeBigShadow: "0 0 80px rgba(40, 101, 138, 0.12)",
        orangeMediumShadow: "0 0 40px rgba(40, 101, 138, 0.15)",

        purpleMediumShadow: "0 4px 20px rgba(40, 101, 138, 0.15)",
      },

      fontFamily: {
        body: ["Inter", "sans-serif"],
        special: ["Manrope", "sans-serif"],
        heading: ["Manrope", "sans-serif"],
      },
    },
  },

  plugins: [],
};