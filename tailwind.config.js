const { blackA, violet } = require("@radix-ui/colors");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],  theme: {
    extend: {
      fontFamily:{
        poppins:['Poppins', 'sans-serif'],
      },
      colors: {
        primaryOrange: '#E79426',
        primaryBlue: '#37505C',
        primaryGray: '#F1F1F1',
        ...blackA,
				...violet,
      },
    },
  },
  plugins: [],
}

