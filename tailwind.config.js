/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Palette follows authorisedtvrepair.com: signature red + charcoal/black + white/light grey.
        brand: { DEFAULT: '#CF201D', 600: '#CF201D', 700: '#AE1A17', 50: '#FDEEEE', 100: '#F9D4D3' },
        // "navy" is kept as the token name for the dark tone used across components.
        navy: { DEFAULT: '#1A1A1A', 900: '#07080B', 800: '#1A1A1A', 700: '#2B2626', 600: '#4E4747' },
        surface: '#F7F7F7',
        mist: '#ECF0F4',
        success: { DEFAULT: '#12A878', 700: '#0E8A62', 50: '#E7F7F1' },
        ink: '#222222',
        muted: '#555555',
        line: '#EBEBEB',
        lavender: '#F3F3FF',
      },
      fontFamily: {
        sans: ['"Roboto Variable"', 'Roboto', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        card: '0 0 1px rgba(0,0,0,0.08), 0 6px 22px rgba(0,0,0,0.05)',
        'card-hover': '0 0 1px rgba(0,0,0,0.1), 0 16px 36px rgba(0,0,0,0.10)',
        float: '0 14px 36px -10px rgba(0,0,0,0.35)',
        circle: '0 6px 18px rgba(0,0,0,0.10)',
      },
      maxWidth: { content: '76rem' },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
      },
      animation: { marquee: 'marquee 36s linear infinite' },
    },
  },
  plugins: [],
};
