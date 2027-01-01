/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class', '[data-theme="dark"]'],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        pine: {
          DEFAULT: '#1E4D2B',
          dark: '#163821',
          deeper: '#0F2A18',
        },
        moss: {
          DEFAULT: '#356B27',
          light: '#A7D7A1',
          pale: '#EAF2E4',
        },
        offwhite: '#F7F5F0',
        charcoal: '#1A1A1A',
        sunlight: {
          DEFAULT: '#E8B44A',
          dark: '#C99536',
        },
      },
      fontFamily: {
        display: ['"system-ui"', 'system-ui', 'sans-serif'],
        body: ['"system-ui"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(26, 26, 26, 0.04), 0 8px 24px rgba(26, 26, 26, 0.07)',
        lifted:
          '0 2px 4px rgba(26, 26, 26, 0.05), 0 20px 44px rgba(26, 26, 26, 0.12)',
      },
      borderRadius: {
        '4xl': '1.75rem',
      },
      keyframes: {
        'ken-burns': {
          '0%': { transform: 'scale(1) translateY(0)' },
          '100%': { transform: 'scale(1.12) translateY(-1.5%)' },
        },
        'fade-up': {
          '0%': { transform: 'translateY(24px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      animation: {
        'ken-burns': 'ken-burns 22s ease-in-out infinite alternate',
        'fade-up': 'fade-up 0.9s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [],
};
