import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                gold: {
                    DEFAULT: "#D4AF37",
                    light: "#FFD700",
                    pale: "#FFF1B8",
                    dark: "#B8960C",
                },
                black: {
                    DEFAULT: "#0B0B0B",
                    charcoal: "#141414",
                    soft: "#1A1A1A",
                },
                white: {
                    DEFAULT: "#FFFFFF",
                    matte: "#F8F8F8",
                    soft: "#E8E8E8",
                },
            },
            fontFamily: {
                sans: ["Inter", "system-ui", "sans-serif"],
                display: ["Playfair Display", "Georgia", "serif"],
            },
            backgroundImage: {
                "gold-gradient": "linear-gradient(135deg, #D4AF37, #FFD700)",
                "gold-shimmer": "linear-gradient(90deg, #D4AF37, #FFF1B8, #D4AF37)",
                "dark-gradient": "linear-gradient(180deg, #0B0B0B, #141414)",
                "hero-gradient":
                    "radial-gradient(ellipse at center, rgba(212,175,55,0.15) 0%, rgba(11,11,11,0) 70%)",
            },
            boxShadow: {
                gold: "0 0 20px rgba(212, 175, 55, 0.3)",
                "gold-strong": "0 0 40px rgba(212, 175, 55, 0.5)",
                "gold-sm": "0 0 10px rgba(212, 175, 55, 0.2)",
                "card-dark": "0 4px 30px rgba(0, 0, 0, 0.5)",
            },
            borderColor: {
                gold: "#D4AF37",
            },
            animation: {
                shimmer: "shimmer 3s linear infinite",
                "fade-up": "fadeUp 0.6s ease forwards",
                "pulse-gold": "pulseGold 2s ease-in-out infinite",
                float: "float 6s ease-in-out infinite",
            },
            keyframes: {
                shimmer: {
                    "0%": { backgroundPosition: "-200% center" },
                    "100%": { backgroundPosition: "200% center" },
                },
                fadeUp: {
                    "0%": { opacity: "0", transform: "translateY(30px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" },
                },
                pulseGold: {
                    "0%, 100%": { boxShadow: "0 0 10px rgba(212, 175, 55, 0.3)" },
                    "50%": { boxShadow: "0 0 30px rgba(212, 175, 55, 0.6)" },
                },
                float: {
                    "0%, 100%": { transform: "translateY(0px)" },
                    "50%": { transform: "translateY(-10px)" },
                },
            },
            spacing: {
                "18": "4.5rem",
                "88": "22rem",
                "128": "32rem",
            },
        },
    },
    plugins: [],
};

export default config;
