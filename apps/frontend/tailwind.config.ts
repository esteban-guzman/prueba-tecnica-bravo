import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        border: 'hsl(var(--border))',
        primary: {
          50: '#f2f1f8',
          100: '#e6e5f1',
          200: '#cfcde6',
          300: '#a99dd1',
          400: '#7f74b8',
          500: '#201D49',
          600: '#1b183f',
          700: '#161334',
          800: '#100b29',
          900: '#0a051f',
        },
        secondary: {
          50: '#f6f4fd',
          100: '#eee9fb',
          200: '#dbd0f6',
          300: '#c0b0f0',
          400: '#9f83ea',
          500: '#8062DE',
          600: '#6f53c6',
          700: '#5b41a0',
          800: '#46307a',
          900: '#322054',
        },
        accent: {
          50: '#e8fbfd',
          100: '#cff7f9',
          200: '#9deef3',
          300: '#5fe2ea',
          400: '#3dcfd1',
          500: '#43B9CD',
          600: '#2f9aa0',
          700: '#1f7176',
          800: '#135355',
          900: '#0b373a',
        },
        success: {
          50: '#f0fdf4',
          500: '#22c55e',
          600: '#16a34a',
        },
        warning: {
          50: '#fffbeb',
          500: '#f59e0b',
          600: '#d97706',
        },
        danger: {
          50: '#fef2f2',
          500: '#ef4444',
          600: '#dc2626',
        },
      },
    },
  },
  plugins: [],
};

export default config;
