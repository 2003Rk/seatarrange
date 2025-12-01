import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        available: '#10b981',
        selected: '#3b82f6',
        booked: '#ef4444',
        vip: '#a855f7',
        premium: '#f59e0b',
        normal: '#10b981',
      },
    },
  },
  plugins: [],
}
export default config
