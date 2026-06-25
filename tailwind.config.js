/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        panel: {
          base: '#1E1E1E',
          surface: '#2B2B2B',
          border: '#3A3A3A',
          text: '#E8E8E8',
          muted: '#A0A0A0',
        },
        accent: {
          DEFAULT: '#7E5BFF',
          deep: '#19154E',
          bright: '#7E22CE',
        },
        editor: {
          chrome: '#171717',
          monitor: '#0B0B0B',
        },
      },
    },
  },
  plugins: [],
}
