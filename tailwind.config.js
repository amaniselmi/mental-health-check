/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: '#2C3E50',       // Dark Gray
        green: '#4A6F5D',      // Muted Green
        blue: '#6C8C9C',       // Soft Blue
        gray: '#B0BEC5',       // Light Gray
        light: '#F5F5F5',      // Off-White
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      textShadow: {
        'lg': '2px 2px 4px rgba(0, 0, 0, 0.5)',
      },
    },
  },
  plugins: [],
}