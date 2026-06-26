/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        coral: {
          DEFAULT: '#FF4D5A',
          light: '#FF8C60',
          dark: '#E8323F',
          50: 'rgba(255,77,90,0.05)',
          100: 'rgba(255,77,90,0.10)',
          200: 'rgba(255,77,90,0.20)',
          300: 'rgba(255,77,90,0.30)',
          500: '#FF4D5A',
          600: '#E8323F',
        },
        violet: {
          brand: '#7C3AED',
          light: '#A855F7',
        },
        midnight: {
          DEFAULT: '#060810',
          50: '#0C0E1A',
          100: '#10131F',
          200: '#161929',
          300: '#1E2235',
        },
        slate: {
          muted: '#5B5F75',
          subtle: '#3F4255',
          ghost: '#2E3047',
          dim: '#1E2030',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      backgroundImage: {
        'gradient-coral': 'linear-gradient(135deg, #FF4D5A 0%, #FF8C60 100%)',
        'gradient-violet': 'linear-gradient(135deg, #7C3AED 0%, #A855F7 100%)',
        'gradient-coral-violet': 'linear-gradient(135deg, #FF4D5A 0%, #7C3AED 100%)',
        'gradient-mesh': 'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(255,77,90,0.15) 0%, transparent 60%), radial-gradient(ellipse 50% 40% at 80% 40%, rgba(124,58,237,0.1) 0%, transparent 50%)',
        'grid-pattern': 'linear-gradient(rgba(255,77,90,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,77,90,0.04) 1px, transparent 1px)',
      },
      boxShadow: {
        'coral-glow': '0 0 35px rgba(255, 77, 90, 0.3), 0 0 70px rgba(255, 77, 90, 0.1)',
        'violet-glow': '0 0 35px rgba(124, 58, 237, 0.3)',
        'card': '0 1px 3px rgba(0,0,0,0.4), 0 8px 32px rgba(0,0,0,0.3)',
      },
      animation: {
        'float': 'float 7s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite 2s',
        'float-fast': 'float 5s ease-in-out infinite 1s',
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
        'orbit': 'orbit 20s linear infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'spin-slow': 'spin 12s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseDot: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.4', transform: 'scale(0.8)' },
        },
        orbit: {
          'from': { transform: 'rotate(0deg) translateX(140px) rotate(0deg)' },
          'to': { transform: 'rotate(360deg) translateX(140px) rotate(-360deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
      backdropBlur: {
        xs: '4px',
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '24px',
        '4xl': '32px',
      },
    },
  },
  plugins: [],
}
