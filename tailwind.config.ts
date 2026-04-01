import type { Config } from "tailwindcss";
import tailwindAnimate from "tailwindcss-animate";

export default {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ["var(--font-outfit)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      colors: {
        brand: {
          50: '#f5f3ff',
          100: '#ede9fe',
          200: '#ddd6fe',
          300: '#c4b5fd',
          400: '#a78bfa',
          500: '#8b5cf6', // Electric Indigo
          600: '#7c3aed',
          700: '#6d28d9',
          800: '#5b21b6',
          900: '#4c1d95',
        },
        fresh: {
          50: '#f0fdfa',
          100: '#ccfbf1',
          400: '#2dd4bf', // Teal/Cyan
          500: '#14b8a6',
          600: '#0d9488',
        },
        slate: {
          950: '#020617',
        },
        // Aliases for stability with legacy components
        dark: {
          900: '#0f172a',
          950: '#020617',
        },
        sage: {
          50: '#f8fafc', // Alias to clean slate
          900: '#0f172a',
        },
        coral: {
          400: '#fb7185',
          500: '#f43f5e',
        }
      },
      borderRadius: {
        '3xl': '1.5rem',
        '4xl': '2rem',
        '5xl': '3rem',
      },
      boxShadow: {
         'premium': '0 20px 80px -15px rgba(0,0,0,0.08)',
         'glass': '0 8px 32px 0 rgba(0,0,0,0.04)',
      }
    }
  },
  plugins: [tailwindAnimate],
} satisfies Config;
