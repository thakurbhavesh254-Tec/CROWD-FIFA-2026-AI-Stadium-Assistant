/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        fifa: {
          blue: {
            light: '#60a5fa',
            DEFAULT: '#1d4ed8',
            dark: '#1e3a8a',
          },
          purple: {
            light: '#c084fc',
            DEFAULT: '#7e22ce',
            dark: '#581c87',
          },
          gold: {
            light: '#fde047',
            DEFAULT: '#eab308',
            dark: '#a16207',
          }
        }
      },
      fontFamily: {
        sans: ['Inter', 'Outfit', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
