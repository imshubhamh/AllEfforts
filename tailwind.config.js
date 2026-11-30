export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    fontFamily: { sans: ['"SF Pro Display"', '"SF Pro Text"', 'Inter', 'system-ui', 'sans-serif'] },
    colors: { ink: '#111827', brand: '#2563EB', mist: '#F8FAFC', line: '#E5E7EB', muted: '#64748B' },
  } },
}
