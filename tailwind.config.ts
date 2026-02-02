import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'ess-navy': '#0f172a',
        'ess-deep': '#020617',
        'ess-blue': '#3b82f6',
        'ess-cyan': '#06b6d4',
        'ess-sky': '#0ea5e9',
        'ess-green': '#10b981',
        'ess-slate': '#64748b',
        'ess-light': '#f1f5f9',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config;
