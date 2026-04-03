/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#ecfeff',
          100: '#cffafe',
          200: '#a5f3fc',
          300: '#67e8f9',
          400: '#22d3ee',
          500: '#06b6d4',
          600: '#0891b2',
          700: '#0e7490',
          800: '#155e75',
          900: '#164e63',
        },
        accent: {
          50: '#fdf4ff',
          100: '#fae8ff',
          200: '#f5d0fe',
          300: '#f0abfc',
          400: '#e879f9',
          500: '#d946ef',
          600: '#c026d3',
          700: '#a21caf',
          800: '#86198f',
          900: '#701a75',
        },
        surface: {
          DEFAULT: '#ffffff',
          dark: '#0a0a0f',
        },
        sidebar: {
          DEFAULT: '#0f1729',
          dark: '#070b14',
        }
      },
      backgroundImage: {
        'mesh-gradient': 'radial-gradient(at 27% 37%, hsla(185, 80%, 56%, 0.08) 0px, transparent 50%), radial-gradient(at 97% 21%, hsla(280, 80%, 60%, 0.06) 0px, transparent 50%), radial-gradient(at 52% 99%, hsla(185, 80%, 56%, 0.05) 0px, transparent 50%), radial-gradient(at 10% 29%, hsla(280, 80%, 60%, 0.04) 0px, transparent 50%)',
        'mesh-gradient-dark': 'radial-gradient(at 27% 37%, hsla(185, 80%, 56%, 0.06) 0px, transparent 50%), radial-gradient(at 97% 21%, hsla(280, 80%, 60%, 0.04) 0px, transparent 50%), radial-gradient(at 52% 99%, hsla(185, 80%, 56%, 0.03) 0px, transparent 50%)',
        'sidebar-gradient': 'linear-gradient(180deg, #0f1729 0%, #0c1220 50%, #0a0e1a 100%)',
      },
      boxShadow: {
        'glow-sm': '0 0 15px -3px rgba(6, 182, 212, 0.15)',
        'glow': '0 0 25px -5px rgba(6, 182, 212, 0.2)',
        'glow-lg': '0 0 40px -8px rgba(6, 182, 212, 0.25)',
        'card': '0 1px 3px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.03)',
        'card-hover': '0 8px 30px rgba(0,0,0,0.08), 0 0 1px rgba(0,0,0,0.1)',
      },
      animation: {
        'draw-line': 'drawLine 1s ease-out forwards',
        'gradient-x': 'gradientX 8s ease infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        drawLine: {
          '0%': { strokeDashoffset: '1000' },
          '100%': { strokeDashoffset: '0' },
        },
        gradientX: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      }
    },
  },
  plugins: [],
}
