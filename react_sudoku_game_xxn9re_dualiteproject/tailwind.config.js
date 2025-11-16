/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: 'var(--color-background)',
        surface: 'var(--color-surface)',
        primary: 'var(--color-primary)',
        secondary: 'var(--color-secondary)',
        text: 'var(--color-text)',
        'text-fixed': 'var(--color-text-fixed)',
        'text-user': 'var(--color-text-user)',
        error: 'var(--color-error)',
        highlight: 'var(--color-highlight)',
        border: 'var(--color-border)',
      },
    },
  },
  plugins: [],
}
