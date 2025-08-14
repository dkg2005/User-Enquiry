/** @type {import('tailwindcss').Config} */
const flowbite = require("flowbite-react");
const flowbiteReact = require("flowbite-react/plugin/tailwindcss");

module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    ".flowbite-react\\class-list.json"
  ],
  theme: {
    extend: {},
  },
  plugins: [flowbiteReact],
}