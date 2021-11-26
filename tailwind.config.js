const path = require("path")

module.exports = {
  purge: {
    enabled: true,
    content: [
      path.resolve(__dirname, './packages/**/*.{tsx,ts}')
    ],
  },
  darkMode: false, // or 'media' or 'class'
  theme: {
    colors: {
      type: {
        primary: "var(--primary-color)",
        success: "var(--success-color)",
        danger: "var(--danger-color)",
        warning: "var(--warning-color)",
        disable: "var(--disable-color)",
      },
      title: {
        DEFAULT: "var(--title-color)",
        title: "var(--title-color)",
        notes: "var(--notes-color)",
        describe: "var(--describe-color)",
      },
      border: {
        DEFAULT: "var(--border-color)",
        border: "var(--border-color)",
        stroke: "var(--stroke-color)",
        divider: "var(--divider-color)",
      },
      bg: {
        DEFAULT: "var(--background-color)",
      }
    }
  },
  variants: {
    extend: {},
  },
  plugins: [],
};