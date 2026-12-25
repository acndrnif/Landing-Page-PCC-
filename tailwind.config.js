/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.js'],
  theme: { extend: {
    fontFamily: { d: ['Sora', 'sans-serif'], b: ['Plus Jakarta Sans', 'sans-serif'] },
    colors: { navy: '#080f3d', royal: '#1f3fd0', pk: '#ff4fa3' }
  } },
  plugins: []
}
