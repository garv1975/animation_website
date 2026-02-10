import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ["var(--font-outfit)", "sans-serif"],
            },
            colors: {
                banana: {
                    yellow: "#FFB74D", // Example
                    dark: "#1a1a1a",
                },
            },
        },
    },
    plugins: [],
};
export default config;
