/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#F9FAFB', // Light gray/white background
        surface: '#FFFFFF', // Clean white cards
        primary: '#0064E0', // Meta Blue
        primaryHover: '#0054BD',
        textMain: '#1C1E21', // Dark grey/almost black text
        textMuted: '#65676B', // Secondary text
        border: '#E4E6EB', // Soft borders
        success: '#31A24C',
        error: '#F02849',
        // Optional pastel accents for worlds
        accentOrange: '#F56A00',
        accentPurple: '#8E24AA',
        accentPink: '#E91E63',
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 2px 8px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.02)',
        'float': '0 8px 24px rgba(0, 0, 0, 0.08), 0 4px 8px rgba(0, 0, 0, 0.04)',
      }
    },
  },
  plugins: [],
}
