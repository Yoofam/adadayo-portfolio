/** @type {import('tailwindcss').Config} */
module.exports = {
  // Tailwind only scans these folders, so keep new JSX files inside them.
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './data/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      // Colors point at CSS variables defined in app/globals.css.
      colors: {
        paper: 'var(--paper)',
        'paper-deep': 'var(--paper-deep)',
        'paper-light': 'var(--paper-light)',
        ink: 'var(--ink)',
        accent: 'var(--accent)',
      },
      // next/font exposes these CSS variables from app/layout.js.
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        page: '72rem',
      },
      boxShadow: {
        card: '0 1px 2px rgba(17,17,17,0.05), 0 18px 40px rgba(17,17,17,0.06)',
      },
    },
  },
  plugins: [],
};
