/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#f5efe6",
        accent: "#e8dfd8",
        dark: "#1f1f1f"
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"]
      }
    },
  },
  plugins: [],
}
theme:{
  extend:{
    colors:{
      base:"#000"
      surface:"#0a0a0a"
    }
  }
}