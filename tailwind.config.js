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
        // Sakura terminal palette
        primaryBg: '#0d0a0c',    // plum-tinted near-black
        panelBg: '#141016',      // terminal window surface
        primaryText: '#f5e9ee',  // soft blossom-white
        secondaryText: '#b58aa0',// muted mauve
        dimText: '#7d5e6d',      // comments / prompts dim
        sakura: '#efb3ca',       // soft pastel blossom
        sakuraBold: '#e493b0',   // muted rose accent
        petal: '#f8dde8',        // pale petal
        accent: '#e493b0',       // accent (kept for back-compat)
        border: '#3a2630',       // hairline border
        footerBg: '#141016',
      },
      fontFamily: {
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
        heading: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
