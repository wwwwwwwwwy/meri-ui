const path = require("path")

module.exports = {
  purge: {
    enabled: true,
    content: [
      './packages/**/*.html',
      path.resolve(__dirname, './packages/**/*.{tsx,ts}')
    ],
    safelist: [
      'bg-blue-500',
    ]
  },
  darkMode: false, // or 'media' or 'class'
  theme: {
    extend: {},
  },
  variants: {
    extend: {},
  },
  plugins: [],
};