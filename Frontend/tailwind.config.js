/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        emerald: {
          DEFAULT: '#10B981',
          bright: '#22C55E',
          light: '#059669',
        },
        electric: '#3B82F6',
        violet: '#8B5CF6',
        difficulty: {
          easy: '#22C55E',
          medium: '#F59E0B',
          hard: '#EF4444',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 24px rgba(16, 185, 129, 0.35)',
      },
    },
  },
  plugins: [],
}
