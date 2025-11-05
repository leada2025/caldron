/** @type {import('tailwindcss').Types.Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          dark: '#1e1e1e',
          card: '#2b2b2b',
          red: '#c1121f',
          'red-dark': '#a30000',
        },
        text: {
          light: '#e0e0e0',
          muted: '#a0a0a0',
        }
      },
      fontFamily: {
        'sans': ['Inter', 'Poppins', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'red-gradient': 'linear-gradient(135deg, #a30000 0%, #c1121f 100%)',
        'red-gradient-hover': 'linear-gradient(135deg, #c1121f 0%, #e02d3a 100%)',
        'dark-gradient': 'linear-gradient(135deg, #111827 0%, #1e1e1e 50%, #000000 100%)',
      },
      boxShadow: {
        'premium': '0 4px 30px rgba(193, 18, 31, 0.1)',
        'premium-hover': '0 8px 40px rgba(193, 18, 31, 0.2)',
        '3d': '0 10px 25px -3px rgba(0, 0, 0, 0.5), 0 4px 6px -2px rgba(0, 0, 0, 0.3)',
      }
    },
  },
  plugins: [],
}