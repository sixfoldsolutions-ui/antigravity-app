/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary": "#13ec5b",
        "background-light": "#f6f8f6",
        "background-dark": "#102216",
        "text-light-primary": "#1C1C1E",
        "text-dark-primary": "#ffffff",
        "text-light-secondary": "#8E8E93",
        "text-dark-secondary": "#9db9a6",
        "card-light": "#ffffff",
        "card-dark": "#1f3126",
        "input-light": "#eef0ee",
        "input-dark": "#28392e",
        "button-light": "#1C1C1E",
        "button-dark": "#111813"
      },
      fontFamily: {
        "display": ["Inter", "sans-serif"]
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
    },
  },
  plugins: [],
  darkMode: 'class',
}
