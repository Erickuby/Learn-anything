/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
        "./components/**/*.{js,ts,jsx,tsx}",
        "./*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "#050505", // Deepest black
                surface: "#0a0a0a", // Slightly lighter black for cards
                surfaceHighlight: "#121212", // Hover state
                primary: "#FFD700", // Gold
                primaryDim: "#B8860B", // Dark Gold
                secondary: "#1a1a1a", // Dark Grey
                textMain: "#EDEDED", // Off-white
                textMuted: "#A3A3A3", // Grey
                accent: "#FFD700", // Gold Accent
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                display: ['Outfit', 'sans-serif'], // We will add this font
            },
            animation: {
                'shimmer': 'shimmer 2s linear infinite',
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            },
            keyframes: {
                shimmer: {
                    '0%': { backgroundPosition: '200% 0' },
                    '100%': { backgroundPosition: '-200% 0' },
                }
            }
        },
    },
    plugins: [],
}
