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
        // Sakura terminal palette — driven by CSS variables for theming
        primaryBg: 'var(--bg)',
        panelBg: 'var(--panel)',
        primaryText: 'var(--text)',
        secondaryText: 'var(--secondary)',
        dimText: 'var(--dim)',
        sakura: 'var(--sakura)',
        sakuraBold: 'var(--sakura-bold)',
        petal: 'var(--petal)',
        accent: 'var(--sakura-bold)',
        border: 'var(--border)',
        footerBg: 'var(--panel)',
      },
      fontFamily: {
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
        heading: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
