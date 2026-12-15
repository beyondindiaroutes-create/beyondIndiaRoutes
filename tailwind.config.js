/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#102A27',
        forest: '#174B3A',
        ivory: '#F7F4ED',
        gold: '#C7A66A',
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-14px)' } },
        pulseGold: { '0%': { boxShadow: '0 0 0 0 rgba(199,166,106,.7)' }, '100%': { boxShadow: '0 0 0 18px rgba(199,166,106,0)' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        pulseGold: 'pulseGold 1.6s infinite',
        shimmer: 'shimmer 3s linear infinite',
      },
    },
  },
  plugins: [],
};
