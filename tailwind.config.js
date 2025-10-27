/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'ct-primary': 'var(--ct-primary)',
        'ct-volcano': 'var(--ct-volcano)',
        'ct-volcano-accent': 'var(--ct-volcano-accent)',
      }
    },
  },
  plugins: [],
}
