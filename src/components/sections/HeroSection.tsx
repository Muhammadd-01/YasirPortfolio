"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

const typingPhrases = [
    "Cinematic Video Editor",
    "Advanced Photo Editor",
    "Medical Expert & Consultant",
    "Creative Visual Storyteller",
    "YouTube Production Specialist",
];

function TypingText() {
    const [displayText, setDisplayText] = useState("");
    const [phraseIndex, setPhraseIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);
    const [showCursor, setShowCursor] = useState(true);

    useEffect(() => {
        // Cursor blink
        const cursorInterval = setInterval(() => setShowCursor((v) => !v), 530);
        return () => clearInterval(cursorInterval);
    }, []);

    useEffect(() => {
        const current = typingPhrases[phraseIndex];
        const typingSpeed = isDeleting ? 40 : 75;
        const pauseAtEnd = 1800;

        const timeout = setTimeout(
            () => {
                if (!isDeleting) {
                    if (displayText.length < current.length) {
                        setDisplayText(current.slice(0, displayText.length + 1));
                    } else {
                        setTimeout(() => setIsDeleting(true), pauseAtEnd);
                    }
                } else {
                    if (displayText.length > 0) {
                        setDisplayText(current.slice(0, displayText.length - 1));
                    } else {
                        setIsDeleting(false);
                        setPhraseIndex((i) => (i + 1) % typingPhrases.length);
                    }
                }
            },
            isDeleting || displayText.length < current.length ? typingSpeed : 0
        );

        return () => clearTimeout(timeout);
    }, [displayText, phraseIndex, isDeleting]);

    return (
        <span className="inline-flex items-center">
            <span
                style={{
                    background: "linear-gradient(135deg, #D4AF37, #FFD700)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                }}
            >
                {displayText}
            </span>
            <span
                className="ml-0.5 inline-block w-0.5 h-[1em] rounded-sm"
                style={{
                    background: "#FFD700",
                    opacity: showCursor ? 1 : 0,
                    transition: "opacity 0.1s",
                    verticalAlign: "middle",
                }}
            />
        </span>
    );
}

export default function HeroSection() {
    const nameRef = useRef<HTMLHeadingElement>(null);
    const typeRef = useRef<HTMLDivElement>(null);
    const subtitleRef = useRef<HTMLParagraphElement>(null);
    const ctaRef = useRef<HTMLDivElement>(null);
    const statsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        import("animejs").then(({ default: anime }) => {
            // Main entrance timeline
            const tl = anime.timeline({ easing: "easeOutExpo" });

            tl.add({
                targets: nameRef.current,
                opacity: [0, 1],
                translateY: [80, 0],
                duration: 1100,
                delay: 200,
            })
                .add(
                    {
                        targets: typeRef.current,
                        opacity: [0, 1],
                        translateY: [20, 0],
                        duration: 600,
                    },
                    "-=500"
                )
                .add(
                    {
                        targets: subtitleRef.current,
                        opacity: [0, 1],
                        translateY: [20, 0],
                        duration: 600,
                    },
                    "-=300"
                )
                .add(
                    {
                        targets: ctaRef.current,
                        opacity: [0, 1],
                        translateY: [20, 0],
                        duration: 500,
                    },
                    "-=200"
                )
                .add(
                    {
                        targets: statsRef.current,
                        opacity: [0, 1],
                        translateY: [15, 0],
                        duration: 500,
                    },
                    "-=100"
                );

            // Looping gold shimmer on name
            anime({
                targets: ".name-shimmer",
                backgroundPosition: ["-200% center", "200% center"],
                duration: 3000,
                loop: true,
                easing: "linear",
            });

            // Floating badge glow pulse
            anime({
                targets: ".badge-pulse",
                opacity: [0.4, 1],
                duration: 1200,
                loop: true,
                direction: "alternate",
                easing: "easeInOutSine",
            });
        });
    }, []);

    const scrollToWork = () =>
        document.querySelector("#portfolio")?.scrollIntoView({ behavior: "smooth" });
    const scrollToContact = () =>
        document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });

    return (
        <section
            id="hero"
            className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden"
        >
            {/* Radial glow */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(212,175,55,0.1) 0%, transparent 70%)",
                }}
            />

            {/* Horizontal accent line */}
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 pointer-events-none">
                <div className="w-full h-px bg-gradient-to-r from-transparent via-gold/8 to-transparent" />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-5xl mx-auto">
                {/* Eyebrow badge */}
                <div className="mb-7 inline-flex items-center gap-3 px-4 py-2 rounded-full border border-gold/30 bg-gold/5 backdrop-blur-sm">
                    <span className="badge-pulse w-2 h-2 rounded-full bg-gold-DEFAULT" />
                    <span className="text-gold-DEFAULT text-xs font-semibold tracking-[0.2em] uppercase">
                        Available for Projects
                    </span>
                </div>

                {/* Main heading */}
                <h1
                    ref={nameRef}
                    style={{ opacity: 0 }}
                    className="font-display font-black text-5xl sm:text-7xl md:text-8xl lg:text-[7rem] leading-[0.88] mb-5 tracking-tight"
                >
                    <span
                        className="name-shimmer block"
                        style={{
                            background:
                                "linear-gradient(90deg, #D4AF37, #FFF1B8, #FFD700, #FFF1B8, #D4AF37)",
                            backgroundSize: "200% auto",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                        }}
                    >
                        MUHAMMAD
                    </span>
                    <span
                        className="name-shimmer block"
                        style={{
                            background:
                                "linear-gradient(90deg, #FFD700, #D4AF37, #FFF1B8, #D4AF37, #FFD700)",
                            backgroundSize: "200% auto",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                        }}
                    >
                        YASIR
                    </span>
                </h1>

                {/* Typing animation row */}
                <div
                    ref={typeRef}
                    style={{ opacity: 0 }}
                    className="h-8 sm:h-10 flex items-center justify-center mb-5 text-lg sm:text-xl md:text-2xl font-semibold"
                >
                    <TypingText />
                </div>

                {/* Subtitle */}
                <p
                    ref={subtitleRef}
                    style={{ opacity: 0 }}
                    className="text-white/60 text-sm sm:text-base md:text-lg max-w-xl mx-auto leading-relaxed mb-10 font-light italic"
                >
                    &ldquo;Crafting cinematic visuals. Enhancing digital presence.
                    <br className="hidden sm:block" />
                    Delivering medical excellence.&rdquo;
                </p>

                {/* CTA Buttons */}
                <div
                    ref={ctaRef}
                    style={{ opacity: 0 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center mb-14"
                >
                    <button
                        onClick={scrollToWork}
                        className="group relative px-8 py-4 text-black-DEFAULT font-bold text-sm rounded-full shadow-gold transition-all duration-300 hover:shadow-gold-strong hover:scale-105 overflow-hidden"
                        style={{ background: "linear-gradient(135deg, #D4AF37, #FFD700)" }}
                    >
                        <span className="relative z-10 flex items-center justify-center gap-2">
                            View My Work
                            <svg
                                className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                                />
                            </svg>
                        </span>
                        {/* Ripple shimmer on hover */}
                        <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 group-hover:scale-110 rounded-full transition-all duration-500 origin-center scale-0" />
                    </button>

                    <button
                        onClick={scrollToContact}
                        className="group px-8 py-4 border border-gold/50 text-gold-DEFAULT font-semibold text-sm rounded-full hover:bg-gold/10 hover:border-gold transition-all duration-300 hover:shadow-gold backdrop-blur-sm relative overflow-hidden"
                    >
                        <span className="relative z-10 flex items-center justify-center gap-2">
                            Book Consultation
                            <span className="w-2 h-2 rounded-full bg-gold-DEFAULT opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </span>
                    </button>
                </div>

                {/* Stats row */}
                <div
                    ref={statsRef}
                    style={{ opacity: 0 }}
                    className="flex justify-center gap-8 sm:gap-12"
                >
                    {[
                        { value: "200+", label: "Projects Done" },
                        { value: "5+", label: "Years Experience" },
                        { value: "80+", label: "Happy Clients" },
                    ].map((stat) => (
                        <div key={stat.label} className="text-center group cursor-default">
                            <p
                                className="font-display font-black text-2xl sm:text-3xl transition-transform duration-300 group-hover:scale-110"
                                style={{
                                    background: "linear-gradient(135deg, #D4AF37, #FFD700)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    backgroundClip: "text",
                                }}
                            >
                                {stat.value}
                            </p>
                            <p className="text-white/40 text-xs sm:text-sm mt-0.5 tracking-wide">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Scroll indicator */}
            <div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer opacity-60 hover:opacity-100 transition-opacity duration-300"
                onClick={() =>
                    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })
                }
            >
                <span className="text-gold/60 text-xs tracking-[0.25em] uppercase font-medium">
                    Scroll
                </span>
                <ChevronDown className="text-gold-DEFAULT animate-bounce w-5 h-5" />
            </div>

            {/* Corner frame decorations */}
            <div className="absolute top-20 left-6 w-14 h-14 border-l-2 border-t-2 border-gold/20 rounded-tl-lg pointer-events-none" />
            <div className="absolute top-20 right-6 w-14 h-14 border-r-2 border-t-2 border-gold/20 rounded-tr-lg pointer-events-none" />
            <div className="absolute bottom-14 left-6 w-14 h-14 border-l-2 border-b-2 border-gold/20 rounded-bl-lg pointer-events-none hidden md:block" />
            <div className="absolute bottom-14 right-6 w-14 h-14 border-r-2 border-b-2 border-gold/20 rounded-br-lg pointer-events-none hidden md:block" />
        </section>
    );
}
