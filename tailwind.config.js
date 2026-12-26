/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        serif: ['"Fraunces"', 'Georgia', 'serif'],
      },
      colors: {
        canvas: {
          light: '#FAF9F6',
          dark: '#0F1117',
        },
        ink: {
          light: '#1C1917',
          muted: '#57534E',
          dark: '#F5F2EB',
          darkMuted: '#A8A29E',
        },
        amberwarm: {
          DEFAULT: '#C98A18',
          light: '#E5A93C',
          deep: '#9E6B0E',
          soft: '#FDF6E7',
        },
        tealverify: {
          DEFAULT: '#0F766E',
          light: '#14B8A6',
          soft: '#ECFDF5',
        },
      },
      boxShadow: {
        editorial: '0 10px 35px -15px rgba(28, 25, 23, 0.10)',
        editorialDark: '0 12px 40px -15px rgba(0, 0, 0, 0.55)',
        amberGlow: '0 18px 45px -16px rgba(201, 138, 24, 0.28)',
      },
    },
  },
  plugins: [],
};
