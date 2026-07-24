import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#232322',
        'accent-light': '#c0c0c0',
        'accent-mid': '#a4a4a4',
        'accent-dark': '#8e8e8e',
        gold: {
          DEFAULT: '#d4af37',
          light: '#ffd700',
          bright: '#fdbe33',
          dark: '#b8860b',
          deep: '#996515',
          bronze: '#cd7f32',
          cream: '#fff8dc',
        },
      },
      fontFamily: {
        inter: ['var(--font-inter)', 'sans-serif'],
        cinzel: ['var(--font-cinzel)', 'serif'],
        rajdhani: ['var(--font-rajdhani)', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #b8860b 0%, #ffd700 50%, #fdbe33 100%)',
        'dark-gradient': 'linear-gradient(135deg, #1a1a18 0%, #232322 50%, #2a2a28 100%)',
        'glass-gradient': 'linear-gradient(135deg, rgba(255,215,0,0.05) 0%, rgba(255,255,255,0.02) 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-gold': 'pulseGold 2s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'marquee': 'marquee 25s linear infinite',
        'fade-up': 'fadeUp 0.8s ease forwards',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(212,175,55,0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(255,215,0,0.6)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glow: {
          '0%': { textShadow: '0 0 10px #ffd700, 0 0 20px #ffd700' },
          '100%': { textShadow: '0 0 20px #ffd700, 0 0 40px #fdbe33, 0 0 60px #b8860b' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'gold': '0 0 20px rgba(212,175,55,0.3)',
        'gold-lg': '0 0 40px rgba(255,215,0,0.5)',
        'gold-xl': '0 0 60px rgba(255,215,0,0.6)',
        'glass': '0 8px 32px rgba(0,0,0,0.4)',
      },
    },
  },
  plugins: [],
};

export default config;
