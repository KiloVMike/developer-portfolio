/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: 'rgb(var(--bg-rgb) / <alpha-value>)',
        tone: 'rgb(var(--surface-rgb) / <alpha-value>)',
        'tone-2': 'rgb(var(--surface-2-rgb) / <alpha-value>)',
        ink: 'rgb(var(--text-rgb) / <alpha-value>)',
        muted: 'rgb(var(--muted-rgb) / <alpha-value>)',
        line: 'rgb(var(--border-rgb) / <alpha-value>)',
        accent: 'rgb(var(--accent-rgb) / <alpha-value>)',
        onaccent: 'rgb(var(--accent-contrast-rgb) / <alpha-value>)',
        'accent-soft': 'var(--accent-soft)',
      },
      fontFamily: {
        sans: ['"Manrope Variable"', 'Manrope', 'system-ui', 'sans-serif'],
        serif: ['Newsreader', 'Georgia', 'Times New Roman', 'serif'],
        mono: ['"DM Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      maxWidth: {
        page: '1180px',
        shell: '1280px',
      },
      borderRadius: {
        card: '28px',
      },
      boxShadow: {
        hard: '6px 6px 0 0 rgb(var(--shadow-rgb))',
        'hard-sm': '4px 4px 0 0 rgb(var(--shadow-rgb))',
        'hard-lg': '8px 8px 0 0 rgb(var(--shadow-rgb))',
        float: '10px 10px 0 0 rgba(23, 19, 15, 0.18)',
        soft: '0 24px 70px -30px rgba(0, 0, 0, 0.4)',
      },
      keyframes: {
        'rise-in': {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'toast-in': {
          '0%': { opacity: '0', transform: 'translateY(10px) scale(0.98)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'translateY(-8px) scale(0.985)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-7px)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        orbit: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'rise-in': 'rise-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) both',
        'toast-in': 'toast-in 0.22s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 0.24s ease both',
        'scale-in': 'scale-in 0.2s cubic-bezier(0.22, 1, 0.36, 1) both',
        marquee: 'marquee 30s linear infinite',
        float: 'float 6s ease-in-out infinite',
        blink: 'blink 1.1s step-end infinite',
        orbit: 'orbit 42s linear infinite',
      },
    },
  },
  plugins: [],
}
