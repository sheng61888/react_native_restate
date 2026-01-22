/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: [
    "./App.tsx",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      fontFamily: {
        "rubik-regular": ["Rubik-Regular", "sans-serif"],
        "rubik-bold": ["Rubik-Bold", "sans-serif"],
        "rubik-medium": ["Rubik-Medium", "sans-serif"],
        "rubik-light": ["Rubik-Light", "sans-serif"],
        "rubik-semibold": ["Rubik-SemiBold", "sans-serif"],
        "rubik-extra-bold": ["Rubik-ExtraBold", "sans-serif"],
      },
      colors: {
        primary: {
          100: "#adc7faff",
          200: "#86cbefff",
          300: "#63b9e9ff",
          400: "#40a5e3ff",
          500: "#1d91ddff",
          600: "#0078d7ff",
          700: "#0078d7ff",
          800: "#0078d7ff",
          900: "#0078d7ff",
        },
        accent: {
          100: "#FBFBFD",
        },
        black: {
          DEFAULT: "#000000",
          100: "#494949ff",
          200: "#7b7b7bff",
          300: "#b5b5b5ff",
        },
        danger: "#FF4757",
        success: "#00C853",
        warning: "#FFC107",
      },
    },
  },
  plugins: [],
};
