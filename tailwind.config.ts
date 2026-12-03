import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}', './data/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F3EFE7',
        charcoal: '#252525',
        burgundy: '#783E42',
        beige: '#D6C8B5',
        muted: '#77736E',
        border: '#DED8CE',
      },
      fontFamily: {
        display: ['Georgia', 'Times New Roman', 'serif'],
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        editorial: '0 18px 70px rgba(37, 37, 37, 0.08)',
      },
    },
  },
  plugins: [],
};

export default config;
