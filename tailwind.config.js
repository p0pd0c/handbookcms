/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ranger: {
          tan: {
            50: '#f5f1e8',
            100: '#ebe3d1',
            200: '#d9ceb0',
            300: '#c9b896',
            400: '#baa888',
            500: '#a89670',
            600: '#8f7d5e',
            700: '#756549',
            800: '#5c4d37',
            900: '#433626',
          },
          dark: {
            50: '#6b6b6b',
            100: '#5a5a5a',
            200: '#494949',
            300: '#383838',
            400: '#2d2d2d',
            500: '#1f1f1f',
            600: '#1a1a1a',
            700: '#141414',
            800: '#0f0f0f',
            900: '#0a0a0a',
          },
          gold: {
            50: '#fef9e7',
            100: '#fdf3cf',
            200: '#fbe79f',
            300: '#f9db6f',
            400: '#f7cf3f',
            500: '#d4af37',
            600: '#b8962f',
            700: '#9c7d27',
            800: '#80641f',
            900: '#644b17',
          }
        }
      },
      fontFamily: {
        military: ['Courier New', 'monospace'],
      },
      boxShadow: {
        'page': '0 10px 40px rgba(0,0,0,0.3), inset 0 0 20px rgba(0,0,0,0.1)',
        'hole': 'inset 0 2px 4px rgba(0,0,0,0.5)',
      }
    },
  },
  plugins: [],
}
