/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './content/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        console: {
          bg: '#0b1424',
          surface: '#13213a',
          line: '#22324f',
          text: '#e6f6fb',
          muted: '#9fc0d4',
          accent: '#22c3d6',
          'accent-ink': '#04212b',
          blue: '#0a6fc2',
          pass: '#5fd3b5',
          warn: '#f2b45c',
          fail: '#f87171',
        },
      },
      // Clé dédiée : ne modifie pas la police « mono » utilisée par /contract-reader.
      fontFamily: {
        code: ['var(--font-code)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
