/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#102B50', 900: '#0B1F3A', 800: '#102B50', 700: '#17396A', 600: '#1E4785' },
        brand: { DEFAULT: '#1677E8', 600: '#1677E8', 700: '#0F63C7', 50: '#EAF3FE', 100: '#D3E6FD' },
        surface: '#F4F7FB',
        success: { DEFAULT: '#12A878', 700: '#0E8A62', 50: '#E7F7F1' },
        ink: '#182230',
        muted: '#64748B',
        line: '#E2E8F0',
      },
      fontFamily: {
        sans: ['"Manrope Variable"', 'Manrope', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(16,43,80,0.04), 0 4px 14px rgba(16,43,80,0.06)',
        'card-hover': '0 2px 4px rgba(16,43,80,0.05), 0 14px 32px rgba(16,43,80,0.12)',
        float: '0 18px 40px -12px rgba(11,31,58,0.35)',
      },
      maxWidth: { content: '76rem' },
    },
  },
  plugins: [],
};
