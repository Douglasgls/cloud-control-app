/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fff5ed',
          100: '#ffe8d4',
          200: '#ffcca8',
          300: '#ffa970',
          400: '#F79256',
          500: '#F47732', // LXC Connect / Proxmox Orange
          600: '#DC611D',
          700: '#B84D14',
          800: '#913D12',
          900: '#733212',
          accent: '#F78A4A',
        },
        ice: {
          DEFAULT: '#FFFFFF',
          soft: '#D9D9D9',
          muted: '#9A9A9A',
        },
        dark: {
          bg: '#151515',
          surface: '#1A1A1A',
          card: '#1A1A1A',
          hover: '#222222',
          border: '#272727',
          strong: '#3B3B3B',
          muted: '#525252',
        },
        tech: {
          gray: '#D4D4D8',
          subtle: '#8A8A8E',
          dark: '#0A0A0A',
          accent: '#EA6A1A',
          success: '#22C55E',
          danger: '#EF4444',
          warning: '#F59E0B',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};
