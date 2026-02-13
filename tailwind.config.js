/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#03165A",
        accent: "#FA212F",
        accentt: "#FA6246",
      },
      backgroundImage: {
        'flowpay-gradient':
          'linear-gradient(135deg, #FA212F, #FA6246)',
      },
      fontFamily: {
        main: ["inter", "sans-serif"],
      }
    },
  },
  plugins: [],
}

