/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FF8C42',
          light: '#FFB380',
          dark: '#E67530',
        },
        secondary: {
          DEFAULT: '#4ECDC4',
          light: '#7EDDD6',
          dark: '#3BA99F',
        },
        accent: {
          DEFAULT: '#FF6B9D',
          light: '#FF9DC0',
          dark: '#E05080',
        },
        success: '#7CB342',
        background: '#FFF9F0',
        card: '#FDF6E3',
        text: {
          primary: '#2D3436',
          secondary: '#636E72',
        },
      },
      fontFamily: {
        sans: ['PingFang SC', 'Noto Sans SC', 'sans-serif'],
        display: ['Nunito', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
      borderRadius: {
        'xl': '20px',
        '2xl': '32px',
      },
      boxShadow: {
        'soft': '0 4px 12px rgba(0, 0, 0, 0.08)',
        'lifted': '0 8px 24px rgba(0, 0, 0, 0.12)',
      },
      animation: {
        'bounce-sm': 'bounceSm 0.3s ease-out',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
        'slide-up': 'slideUp 0.3s ease-out',
        'glow': 'glow 1.5s ease-in-out infinite',
      },
      keyframes: {
        bounceSm: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.05)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 5px rgba(255, 140, 66, 0.5)' },
          '50%': { boxShadow: '0 0 20px rgba(255, 140, 66, 0.8)' },
        },
      },
    },
  },
  plugins: [],
}
