/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: 'rgb(var(--c50) / <alpha-value>)',
          200: 'rgb(var(--c200) / <alpha-value>)',
          300: 'rgb(var(--c300) / <alpha-value>)',
        },
        ink: { DEFAULT: 'rgb(var(--ink) / <alpha-value>)', soft: 'rgb(var(--soft) / <alpha-value>)' },
        accent: { DEFAULT: 'rgb(var(--accent) / <alpha-value>)', dark: 'rgb(var(--accentd) / <alpha-value>)' },
      },
    },
  },
  plugins: [],
};
