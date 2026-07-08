/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0a0a0b',
        surface: '#111113',
        raised: '#17171a',
        line: '#26262b',
        fg: '#f4f4f5',
        muted: '#a1a1aa',
        faint: '#71717a',
        accent: '#3b82f6',
        'accent-soft': '#60a5fa',
      },
      fontFamily: {
        display: ['Archivo', 'system-ui', 'sans-serif'],
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.05em',
      },
      maxWidth: {
        content: '72rem',
      },
    },
  },
  plugins: [],
};
