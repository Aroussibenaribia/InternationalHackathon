/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // SafeWork Brand Colors
        brand: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          500: '#0ea5e9', // Sky blue for primary
          600: '#0284c7',
          900: '#0c4a6e',
        },
        // Toxicity Levels
        safe: '#22c55e', // Green
        moderate: '#f97316', // Orange
        severe: '#ef4444', // Red
      }
    },
  },
  plugins: [],
}
