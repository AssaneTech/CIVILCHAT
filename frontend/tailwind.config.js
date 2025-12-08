/** @type {import('tailwindcss').Config} */
export default {
    darkMode: "class", // ⭐ IMPORTANT : on dit à Tailwind d'utiliser la classe .dark

    content: [
        "./index.html",
        "./src/**/*.{js,jsx,ts,tsx}",
    ],

    theme: {
        extend: {},
    },

    plugins: [],
};