export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#030712',
          900: '#060c18',
          800: '#0d1424',
          700: '#111e32',
          600: '#1a2840',
          500: '#243448',
          400: '#334155',
        },
        neon: {
          blue:   '#818cf8',
          purple: '#a78bfa',
          green:  '#4ade80',
          yellow: '#fbbf24',
          red:    '#f87171',
          cyan:   '#67e8f9',
        },
      },
      fontFamily: {
        mono: ['"Courier New"', 'Courier', 'monospace'],
        game: ['"Press Start 2P"', 'monospace'],
      },
      animation: {
        'pulse-slow':  'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow':   'spin 8s linear infinite',
        'fade-in':     'fadeIn 0.2s ease-out',
        'slide-up':    'slideUp 0.25s ease-out',
      },
      keyframes: {
        fadeIn:  { from: { opacity: 0, transform: 'translateY(6px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        slideUp: { from: { opacity: 0, transform: 'translateY(16px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
      },
      backgroundImage: {
        'grid-pattern': 'linear-gradient(rgba(99,102,241,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.06) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid': '48px 48px',
      },
      boxShadow: {
        'glow-indigo': '0 0 30px rgba(99, 102, 241, 0.2)',
        'glow-green':  '0 0 30px rgba(74, 222, 128, 0.15)',
        'inner-glow':  'inset 0 1px 0 rgba(255,255,255,0.05)',
      },
    }
  },
  plugins: []
};
