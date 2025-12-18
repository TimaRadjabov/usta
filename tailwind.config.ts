import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx,css,scss}',
    './src/**/*.{js,ts,jsx,tsx,mdx,css,scss}',
    './pages/**/*.{js,ts,jsx,tsx,mdx,css,scss}',
    './components/**/*.{js,ts,jsx,tsx,mdx,css,scss}',
    './packages/**/*.{js,ts,jsx,tsx,mdx,css,scss}',
    './widgets/**/*.{js,ts,jsx,tsx,mdx,css,scss}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0070f3',
          dark: '#0051b3',
        },
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
    },
  },
  plugins: [],
}

export default config