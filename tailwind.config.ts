import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF7F2',
        gold: {
          DEFAULT: '#C9A66B',
          light: '#D4B87A',
          dark: '#A8834A',
          pale: '#EDD9B0',
        },
        beige: {
          DEFAULT: '#EADDCB',
          dark: '#D5C4A8',
        },
        cream: '#F5F0E8',
        rose: {
          blush: '#F7E8E0',
          petal: '#E8C4B8',
        },
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Cormorant Garamond', 'serif'],
      },
      fontSize: {
        'display-2xl': ['7rem', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'display-xl': ['5rem', { lineHeight: '1.1', letterSpacing: '-0.01em' }],
        'display-lg': ['4rem', { lineHeight: '1.1', letterSpacing: '-0.01em' }],
        'display-md': ['3rem', { lineHeight: '1.15' }],
        'display-sm': ['2.25rem', { lineHeight: '1.2' }],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 2s infinite',
        'float-slow': 'float 8s ease-in-out 1s infinite',
        'petal-fall': 'petalFall 8s linear infinite',
        'petal-fall-2': 'petalFall 10s linear 2s infinite',
        'petal-fall-3': 'petalFall 12s linear 4s infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'pulse-gold': 'pulseGold 2s ease-in-out infinite',
        'spin-slow': 'spin 8s linear infinite',
        'bounce-gentle': 'bounceGentle 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        petalFall: {
          '0%': { transform: 'translateY(-10vh) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(110vh) rotate(720deg)', opacity: '0' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(201, 166, 107, 0.4)' },
          '50%': { boxShadow: '0 0 0 8px rgba(201, 166, 107, 0)' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
      boxShadow: {
        'luxury': '0 4px 32px rgba(201, 166, 107, 0.12)',
        'luxury-lg': '0 8px 64px rgba(201, 166, 107, 0.18)',
        'luxury-hover': '0 12px 40px rgba(201, 166, 107, 0.25)',
        'card': '0 2px 20px rgba(44, 36, 22, 0.08)',
        'card-hover': '0 8px 40px rgba(44, 36, 22, 0.14)',
        'glass': '0 8px 32px rgba(0, 0, 0, 0.08)',
        'inner-gold': 'inset 0 1px 0 rgba(201, 166, 107, 0.3)',
      },
      backdropBlur: {
        'xs': '2px',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #C9A66B 0%, #D4B87A 50%, #A8834A 100%)',
        'gold-shimmer': 'linear-gradient(90deg, #C9A66B 0%, #EDD9B0 50%, #C9A66B 100%)',
        'ivory-gradient': 'linear-gradient(180deg, #FAF7F2 0%, #F5F0E8 100%)',
      },
      transitionTimingFunction: {
        'luxury': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      screens: {
        'xs': '480px',
      },
    },
  },
  plugins: [],
}

export default config
