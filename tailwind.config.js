/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Lato', 'system-ui', '-apple-system', 'Arial', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        navy: {
          DEFAULT: '#0C2340',
          dark: '#08182C',
          light: '#163558',
        },
        trade: {
          DEFAULT: '#D95D1E',
          hover: '#B84B14',
        },
      },
    },
  },
  plugins: [],
};
