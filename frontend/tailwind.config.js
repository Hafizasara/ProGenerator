/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        jakarta: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        inter: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        brand: {
          DEFAULT: '#4F46E5', // Primary brand (indigo-600)
          hover: '#3730A3',   // Primary hover / deep (indigo-800)
          subtle: '#EEF2FF',  // Tinted 10%
        },
        student: {
          DEFAULT: '#10B981', // emerald-500
          subtle: '#ECFDF5',
        },
        admin: {
          DEFAULT: '#F59E0B', // amber-500
          subtle: '#FEF3C7',
        },
        destructive: {
          DEFAULT: '#EF4444', // red-500
          subtle: '#FEF2F2',
        },
        anchor: '#0F172A',    // Dark anchor / text (slate-900)
        canvas: '#F8FAFC',    // App canvas background (slate-50)
        card: '#FFFFFF',      // Card surface
        subtle: '#E2E8F0',    // Subtle border / divider (slate-200)
        muted: '#64748B',     // Muted body / icons (slate-500)
      },
      boxShadow: {
        ambient: '0 1px 3px rgba(15, 23, 42, 0.05)',
      },
      borderRadius: {
        card: '12px',
        control: '8px',
      },
    },
  },
  plugins: [],
}
