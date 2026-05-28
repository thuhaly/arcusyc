/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        arc: {
          bg: '#0f1117',
          card: '#1a1d2e',
          border: '#2a2d3e',
          accent: '#6366f1',
          green: '#22c55e',
          red: '#ef4444',
        },
      },
    },
  },
  plugins: [],
};
