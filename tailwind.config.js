/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: '#ff5c1a',
          light: '#ff8a52',
          dark: '#d94a12',
        },
        surface: {
          DEFAULT: '#121214',
          raised: '#1b1b1f',
          higher: '#232328',
          border: '#2c2c33',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 12px rgba(0,0,0,0.35)',
      },
    },
  },
  plugins: [],
}
