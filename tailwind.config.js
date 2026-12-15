/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FBF7F0',
        ivory: '#F5EEE2',
        sand: '#EADFCC',
        champagne: { DEFAULT: '#D8B987', light: '#EBD9B8', deep: '#A47F45' },
        cocoa: { DEFAULT: '#3E271B', light: '#6B4A38', dark: '#24160F' },
        ink: '#1C1410',
        blush: '#E9CFC4',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Jost', 'system-ui', 'sans-serif'],
        arabic: ['"Aref Ruqaa"', 'serif'],
      },
      letterSpacing: { luxe: '0.28em' },
      boxShadow: {
        soft: '0 20px 50px -25px rgba(62, 39, 27, 0.35)',
        card: '0 10px 30px -18px rgba(62, 39, 27, 0.4)',
      },
      transitionTimingFunction: { luxe: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        shimmer: 'shimmer 2.4s linear infinite',
      },
    },
  },
  plugins: [],
}
