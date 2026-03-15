pps/web/tailwind.config.ts</path>
<parameter name="content">import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary Navy Blue
        primary: {
          50: '#e6eaf5',
          100: '#c0c9e3',
          200: '#97a6cf',
          300: '#6e83ba',
          400: '#4d66a9',
          500: '#334d8a',
          600: '#283e6f',
          700: '#1e3054',
          800: '#14233b',
          900: '#0a1624',
          950: '#050b14',
          DEFAULT: '#001f5c',
        },
        // Brand colors
        brand: {
          navy: '#001f5c',
          gold: '#f5a623',
          success: '#22c55e',
          error: '#ef4444',
          warning: '#f59e0b',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-pattern': 'linear-gradient(135deg, #001f5c 0%, #0a1624 100%)',
      },
    },
  },
  plugins: [],
};

export default config;
