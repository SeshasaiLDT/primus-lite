/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#FF1A1A',
          DEFAULT: '#D31900',
          dark: '#B31500',
        },
        secondary: {
          light: '#F5F5F5',
          DEFAULT: '#E5E5E5',
          dark: '#333333',
        },
        success: '#22C55E',
        danger: '#DC2626',
        warning: '#F59E0B',
        info: '#3B82F6',
      },
    },
  },
  plugins: [],
}
