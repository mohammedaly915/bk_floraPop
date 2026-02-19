/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        floraPink: "#f9517b",
        floraPeach: "#efd5c4",
        floraThird:"#efd5c4",
        floraFifth:"#80492b"
      },
      fontFamily:{
        floraFont:['cairo','poppins']
      }
    },
  },
  plugins: [],
};

