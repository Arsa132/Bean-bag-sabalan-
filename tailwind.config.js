/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FDFBFA',
        ink: '#1A1A1A',
        muted: '#6E6468',
        brand: {
          DEFAULT: '#B5707F',
          dark: '#A65D6E',
          light: '#C98B98',
        },
        plum: {
          DEFAULT: '#5E2A4A',
          dark: '#4A2139',
        },
        blush: {
          DEFAULT: '#F7E6E8',
          light: '#FBF1F2',
          deep: '#EBD2D6',
        },
        // Lively accents that extend (never replace) the mauve/plum/blush core.
        coral: '#FF6B8B',
        peach: '#FFB48A',
        orchid: {
          DEFAULT: '#C86BDC',
          dark: '#8A4BA0',
        },
        lilac: '#B79CFF',
        gold: '#F5C26B',
        mint: '#7FE0C3',
        error: '#B4232A',
        success: '#2F6B4F',
      },
      fontFamily: {
        sans: ['var(--font-body)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['var(--font-display)', 'Georgia', 'Cambria', 'serif'],
      },
      maxWidth: {
        shell: '1320px',
      },
      boxShadow: {
        soft: '0 18px 50px -22px rgba(94, 42, 74, 0.28)',
        card: '0 2px 18px -8px rgba(94, 42, 74, 0.18)',
        lift: '0 28px 60px -28px rgba(94, 42, 74, 0.38)',
        'glow-brand':
          '0 12px 30px -12px rgba(200, 107, 220, 0.55), 0 8px 20px -12px rgba(255, 107, 139, 0.5)',
        'glow-coral': '0 14px 34px -12px rgba(255, 107, 139, 0.55)',
        'glow-mint': '0 14px 34px -12px rgba(127, 224, 195, 0.55)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0', transform: 'scale(1.03)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'badge-pop': {
          '0%': { transform: 'scale(0.6)' },
          '60%': { transform: 'scale(1.25)' },
          '100%': { transform: 'scale(1)' },
        },
        'slide-in-end': {
          '0%': { opacity: '0', transform: 'translateX(var(--drawer-from, 100%))' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'pop-in': {
          '0%': { opacity: '0', transform: 'scale(0.96) translateY(10px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.55s cubic-bezier(0.22, 0.61, 0.36, 1) both',
        'fade-in': 'fade-in 0.7s cubic-bezier(0.22, 0.61, 0.36, 1) both',
        'badge-pop': 'badge-pop 0.35s ease-out',
        'pop-in': 'pop-in 0.25s ease-out both',
      },
    },
  },
  plugins: [],
};
