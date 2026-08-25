import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        pearl: '#FBF9F3',
        sky: {
          DEFAULT: '#BFE3EE',
          soft: '#DCF0F5',
        },
        dawn: '#F6E7B0',
        sand: {
          DEFAULT: '#E8DCC3',
          deep: '#D8C7A3',
        },
        ocean: {
          DEFAULT: '#1F5F7A',
          light: '#3E8DAE',
          deep: '#0F3244',
        },
        ink: '#0F2C39',
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
        arabic: ['"Cairo"', 'sans-serif'],
      },
      borderRadius: {
        porthole: '50%',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '50%': { transform: 'translateY(-18px) translateX(6px)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        float: 'float 8s ease-in-out infinite',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
      },
    },
  },
  plugins: [],
} satisfies Config
