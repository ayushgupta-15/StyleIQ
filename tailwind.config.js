/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
      },
      colors: {
        rose: { DEFAULT: '#E8526A', light: '#FDF0F2', mid: '#F5B8C1', dark: '#C23A52' },
        ink: { DEFAULT: '#1A1A2E', 2: '#2D2D44', 3: '#4A4A6A' },
        gold: { DEFAULT: '#D4A853', light: '#FBF5E8' },
        mint: { DEFAULT: '#2ECC8B', light: '#E8FAF3' },
        slate: '#F7F6F4',
      },
      animation: {
        shimmer: 'shimmer 1.5s infinite',
        pulse2: 'pulse2 2s infinite',
        popIn: 'popIn 0.4s cubic-bezier(0.175,0.885,0.32,1.275)',
        slideIn: 'slideIn 0.3s ease',
      },
      keyframes: {
        shimmer: { '0%': { backgroundPosition: '200% 0' }, '100%': { backgroundPosition: '-200% 0' } },
        pulse2: { '0%,100%': { opacity: 1, transform: 'scale(1)' }, '50%': { opacity: 0.5, transform: 'scale(0.8)' } },
        popIn: { from: { transform: 'scale(0.8)', opacity: 0 }, to: { transform: 'scale(1)', opacity: 1 } },
        slideIn: { from: { transform: 'translateX(100px)', opacity: 0 }, to: { transform: 'translateX(0)', opacity: 1 } },
      },
    },
  },
  plugins: [],
}
