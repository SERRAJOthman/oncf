/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                orbitron: ['Orbitron', 'sans-serif'],
            },
            colors: {
                oncf: {
                    red: '#c0392b',
                    orange: '#f39c12',
                    bg: '#f8fafc',
                    sidebar: '#ffffff',
                    card: '#ffffff',
                    border: '#e2e8f0',
                    muted: '#64748b',
                    text: '#0f172a',
                    accent: '#3b82f6',
                }
            },
            boxShadow: {
                'premium': '0 4px 20px -2px rgba(0, 0, 0, 0.05), 0 2px 10px -2px rgba(0, 0, 0, 0.03)',
            }
        },
    },
    plugins: [],
}
