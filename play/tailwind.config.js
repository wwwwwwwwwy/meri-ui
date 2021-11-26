const path = require("path")
const config = require("../tailwind.config");

module.exports = Object.assign({}, config, {
  purge: {
    enabled: false,
    content: [
      path.resolve(__dirname, '**/*.{tsx,ts}')
    ]
  },
})