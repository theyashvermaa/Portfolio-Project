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
        gold: {
          bright: '#FDF0D5',
          light: '#F4E2BB',
          main: '#E6D3A7',
          deep: '#B4A28C'
        },
        accentRed: {
          bright: '#3B82F6',
          main: '#002366',
          dark: '#001D54',
          deep: '#00143B'
        },
        royalBlue: {
          bright: '#60A5FA',
          main: '#002366',
          dark: '#001A4D',
          deep: '#001033'
        },
        dark: {
          bg: '#09090B',
          card: '#181C26',
          border: '#2A3447',
          subtle: '#0F131D'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Orbitron', 'sans-serif'],
        condensed: ['"Barlow Condensed"', 'sans-serif'],
        mono: ['Fira Code', 'monospace']
      },
      animation: {
        'blob-pulse': 'blobPulse 10s infinite ease-in-out',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'float': 'float 4s ease-in-out infinite',
        'spin-slow': 'spin 90s linear infinite',
        'spin-slow-reverse': 'spinReverse 110s linear infinite',
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite'
      },
      keyframes: {
        blobPulse: {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.95)' }
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(15px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        spinReverse: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(-360deg)' }
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', filter: 'drop-shadow(0 0 15px rgba(0, 35, 102, 0.6))' },
          '50%': { opacity: '0.85', filter: 'drop-shadow(0 0 35px rgba(0, 35, 102, 0.95))' }
        }
      }
    },
  },
  plugins: [],
}
