/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primaryBg: '#1a1a1a', // Slightly lighter than black
        primaryText: '#ffffff', // White text
        secondaryText: '#cccccc', // Light gray text
        accent: '#ff0000', // Accent color (e.g., red)
        footerBg: '#2a2a2a', // Slightly lighter for the footer
      },
    },
  },
  plugins: [],
};
