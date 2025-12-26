/** @type {import('tailwindcss').Config} */
module.exports = {
  // content still tells Tailwind where to scan for classes (keep this up-to-date)
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0AFFEF",
        dark: "#070B0D",
        secondary: "#1C1F26",
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
      boxShadow: {
        glow: "0px 0px 20px rgba(10,255,239,0.5)",
      },
    },
  },
  // In v4 some plugins / behavior changed; keep plugins array for any you need
  plugins: [],
};
