/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{html,js}", // Ensure this path includes your HTML/JS files
    ],
    theme: {
        extend: {
            colors: {
                primary: "#f45ea",
                secondary: {
                    100: "#98fda",
                },
            },
        },
    },
    plugins: [],
}