/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidiana: {
          light: '#1F1F2A',
          DEFAULT: '#0D0D12',
          card: '#15151D'
        },
        champan: {
          light: 'rgba(152, 0, 8, 0.15)',
          DEFAULT: '#980008'
        },
        marfil: {
          DEFAULT: '#FAF8F5'
        },
        pizarra: {
          light: '#A0A0AA',
          DEFAULT: '#2A2A35'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        drama: ['Playfair Display', 'serif'],
        data: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        'large': '2rem',
        'xlarge': '3rem',
      }
    },
  },
  plugins: [],
}
