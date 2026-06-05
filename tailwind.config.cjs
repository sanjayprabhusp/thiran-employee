// tailwind.config.cjs
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(210, 100%, 50%)',
        secondary: 'hsl(210, 50%, 30%)',
        accent: 'hsl(210, 90%, 60%)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  darkMode: 'class',
  plugins: [],
};
