"use client";

import { useEffect, useState, useRef } from "react";

// Portfolio-related words that float through the screen
const floatingWords = [
    { text: "Color Grading", emoji: "🎨", x: 12, y: 18, size: 0.75, delay: 0 },
    { text: "Premiere Pro", emoji: "🎬", x: 78, y: 12, size: 0.7, delay: 200 },
    { text: "After Effects", emoji: "✨", x: 55, y: 22, size: 0.65, delay: 500 },
    { text: "Medical Expert", emoji: "🏥", x: 8, y: 55, size: 0.72, delay: 300 },
    { text: "Brand Films", emoji: "📽️", x: 82, y: 48, size: 0.68, delay: 700 },
    { text: "Photoshop", emoji: "📸", x: 20, y: 78, size: 0.7, delay: 100 },
    { text: "Lightroom", emoji: "🌟", x: 70, y: 75, size: 0.65, delay: 600 },
    { text: "Cinematic", emoji: "🎞️", x: 45, y: 82, size: 0.73, delay: 400 },
    { text: "HealthSphere", emoji: "💊", x: 88, y: 28, size: 0.66, delay: 800 },
    { text: "Visual Story", emoji: "📖", x: 35, y: 10, size: 0.68, delay: 350 },
    { text: "YouTube", emoji: "▶️", x: 60, y: 60, size: 0.7, delay: 550 },
    { text: "Retouching", emoji: "🖌️", x: 5, y: 38, size: 0.65, delay: 250 },
];

// Loading status phrases that cycle on the bar
const loadingPhrases = [
    "Initializing studio…",
    "Loading cinematic assets…",
    "Preparing medical content…",
    "Calibrating color grading…",
    "Rendering visuals…",
    "Almost ready…",
];

function FloatingWord({
    text,
    emoji,
    x,
    y,
    size,
    delay,
    visible,
}: {
    text: string;
    emoji: string;
    x: number;
    y: number;
    size: number;
    delay: number;
    visible: boolean;
}) {
    const [show, setShow] = useState(false);

    useEffect(() => {
        if (!visible) return;
        const t = setTimeout(() => setShow(true), delay);
        return () => clearTimeout(t);
    }, [visible, delay]);

    return (
        <div
            className="absolute flex items-center gap-1.5 select-none pointer-events-none"
            style={{
                left: `${x}%`,
                top: `${y}%`,
                fontSize: `${size}rem`,
                opacity: show ? 1 : 0,
                transform: show ? "translateY(0)" : "translateY(10px)",
                transition: "opacity 0.8s ease, transform 0.8s cubic-bezier(0.34,1.56,0.64,1)",
                animation: show ? `floatItem ${3 + (delay % 5) * 0.4}s ease-in-out infinite` : undefined,
                animationDelay: `${delay}ms`,
                color: "rgba(212,175,55,0.25)",
                whiteSpace: "nowrap",
                fontWeight: 500,
                letterSpacing: "0.03em",
            }}
        >
            <span style={{ fontSize: `${size * 1.15}rem` }}>{emoji}</span>
            {text}
        </div>
    );
}

export default function LoadingScreen() {
    const [progress, setProgress] = useState(0);
    const [phraseIndex, setPhraseIndex] = useState(0);
    const [phase, setPhase] = useState<"loading" | "fadeout">("loading");
    const [hidden, setHidden] = useState(false);
    const [wordsVisible, setWordsVisible] = useState(false);
    const [ringAngle, setRingAngle] = useState(0);
    const rafRef = useRef<number | null>(null);
    const startRef = useRef<number | null>(null);

    // Show floating words after a tiny delay
    useEffect(() => {
        const t = setTimeout(() => setWordsVisible(true), 100);
        return () => clearTimeout(t);
    }, []);

    // Smooth animated progress via requestAnimationFrame
    useEffect(() => {
        const totalDuration = 2200; // ms to reach 100%

        const animate = (timestamp: number) => {
            if (!startRef.current) startRef.current = timestamp;
            const elapsed = timestamp - startRef.current;
            const raw = Math.min(elapsed / totalDuration, 1);
            // Ease out expo
            const eased = raw === 1 ? 1 : 1 - Math.pow(2, -10 * raw);
            const pct = Math.floor(eased * 100);
            setProgress(pct);

            if (raw < 1) {
                rafRef.current = requestAnimationFrame(animate);
            } else {
                // Done — fade out
                setTimeout(() => {
                    setPhase("fadeout");
                    setTimeout(() => setHidden(true), 700);
                }, 250);
            }
        };

        const raf = requestAnimationFrame(animate);
        rafRef.current = raf;
        return () => {
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        };
    }, []);

    // Cycle loading phrases
    useEffect(() => {
        const interval = setInterval(
            () => setPhraseIndex((i) => (i + 1) % loadingPhrases.length),
            380
        );
        return () => clearInterval(interval);
    }, []);

    // Spinning ring animation
    useEffect(() => {
        let frameId: number;
        const spin = () => {
            setRingAngle((a) => (a + 1.8) % 360);
            frameId = requestAnimationFrame(spin);
        };
        frameId = requestAnimationFrame(spin);
        return () => cancelAnimationFrame(frameId);
    }, []);

    if (hidden) return null;

    return (
        <>
            {/* Inject keyframe for float */}
            <style>{`
        @keyframes floatItem {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes pulseGold {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
        @keyframes scanline {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(400%); }
        }
      `}</style>

            <div
                className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden"
                style={{
                    background: "radial-gradient(ellipse 100% 100% at 50% 50%, #111008 0%, #0B0B0B 70%)",
                    opacity: phase === "fadeout" ? 0 : 1,
                    transition: "opacity 0.7s cubic-bezier(0.4,0,0.2,1)",
                    pointerEvents: phase === "fadeout" ? "none" : "auto",
                }}
            >
                {/* Floating portfolio words */}
                {floatingWords.map((w) => (
                    <FloatingWord key={w.text} {...w} visible={wordsVisible} />
                ))}

                {/* Grid pattern overlay */}
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(212,175,55,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.025) 1px, transparent 1px)",
                        backgroundSize: "60px 60px",
                    }}
                />

                {/* Center glow */}
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background:
                            "radial-gradient(ellipse 55% 45% at 50% 50%, rgba(212,175,55,0.08) 0%, transparent 70%)",
                    }}
                />

                {/* === MAIN CENTER CONTENT === */}
                <div className="relative z-10 flex flex-col items-center">
                    {/* Outer ring + spinning arc */}
                    <div className="relative mb-8" style={{ width: 110, height: 110 }}>
                        {/* Static outer ring */}
                        <svg
                            className="absolute inset-0 w-full h-full"
                            viewBox="0 0 110 110"
                        >
                            <circle
                                cx="55" cy="55" r="50"
                                fill="none"
                                stroke="rgba(212,175,55,0.08)"
                                strokeWidth="1"
                            />
                        </svg>

                        {/* Rotating arc */}
                        <svg
                            className="absolute inset-0 w-full h-full"
                            viewBox="0 0 110 110"
                            style={{ transform: `rotate(${ringAngle}deg)`, transformOrigin: "center" }}
                        >
                            <defs>
                                <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="#D4AF37" stopOpacity="0" />
                                    <stop offset="50%" stopColor="#FFD700" stopOpacity="1" />
                                    <stop offset="100%" stopColor="#FFF1B8" stopOpacity="0" />
                                </linearGradient>
                            </defs>
                            <circle
                                cx="55" cy="55" r="50"
                                fill="none"
                                stroke="url(#arcGrad)"
                                strokeWidth="2"
                                strokeDasharray="80 234"
                                strokeLinecap="round"
                            />
                        </svg>

                        {/* Counter-rotating inner arc */}
                        <svg
                            className="absolute inset-0 w-full h-full"
                            viewBox="0 0 110 110"
                            style={{
                                transform: `rotate(${-ringAngle * 0.6}deg)`,
                                transformOrigin: "center",
                            }}
                        >
                            <circle
                                cx="55" cy="55" r="40"
                                fill="none"
                                stroke="rgba(212,175,55,0.15)"
                                strokeWidth="1"
                                strokeDasharray="30 221"
                                strokeLinecap="round"
                            />
                        </svg>

                        {/* Center content */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span
                                className="font-display font-black text-3xl leading-none"
                                style={{
                                    background: "linear-gradient(135deg, #D4AF37, #FFD700, #FFF1B8)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    backgroundClip: "text",
                                    animation: "pulseGold 1.6s ease-in-out infinite",
                                }}
                            >
                                MY
                            </span>
                        </div>
                    </div>

                    {/* Name */}
                    <h1
                        className="font-display font-bold tracking-[0.3em] text-xl mb-1"
                        style={{
                            background: "linear-gradient(90deg, #D4AF37, #FFD700, #FFF1B8, #FFD700, #D4AF37)",
                            backgroundSize: "200% auto",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                            animation: "shimmer 2.5s linear infinite",
                        }}
                    >
                        MUHAMMAD YASIR
                    </h1>
                    <p
                        className="text-xs tracking-[0.35em] uppercase mb-10"
                        style={{ color: "rgba(212,175,55,0.4)" }}
                    >
                        Portfolio &nbsp;·&nbsp; Creative Studio
                    </p>

                    {/* Progress bar container */}
                    <div className="w-64 sm:w-80">
                        {/* Status phrase */}
                        <div className="flex justify-between items-center mb-2">
                            <p
                                className="text-xs tracking-wide transition-all duration-300"
                                style={{ color: "rgba(212,175,55,0.5)" }}
                            >
                                {loadingPhrases[phraseIndex]}
                            </p>
                            <span
                                className="text-sm font-black font-mono tabular-nums"
                                style={{
                                    background: "linear-gradient(135deg, #D4AF37, #FFD700)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    backgroundClip: "text",
                                }}
                            >
                                {progress}%
                            </span>
                        </div>

                        {/* Bar track */}
                        <div
                            className="w-full h-1 rounded-full overflow-hidden relative"
                            style={{ background: "rgba(212,175,55,0.08)" }}
                        >
                            {/* Main fill */}
                            <div
                                className="h-full rounded-full relative overflow-hidden"
                                style={{
                                    width: `${progress}%`,
                                    background: "linear-gradient(90deg, #D4AF37, #FFD700, #FFF1B8)",
                                    boxShadow: "0 0 16px rgba(212,175,55,0.7), 0 0 6px rgba(255,215,0,0.5)",
                                    transition: "width 0.08s linear",
                                }}
                            >
                                {/* Scanline shimmer */}
                                <div
                                    className="absolute inset-y-0 w-8 opacity-60"
                                    style={{
                                        background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.8), transparent)",
                                        animation: "scanline 1.2s ease-in-out infinite",
                                    }}
                                />
                            </div>
                        </div>

                        {/* Tick marks */}
                        <div className="flex justify-between mt-1.5">
                            {[0, 25, 50, 75, 100].map((tick) => (
                                <div
                                    key={tick}
                                    className="w-px h-1.5 rounded-full transition-all duration-500"
                                    style={{
                                        background:
                                            progress >= tick
                                                ? "rgba(212,175,55,0.8)"
                                                : "rgba(255,255,255,0.06)",
                                    }}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Bottom role tags */}
                    <div className="flex flex-wrap justify-center gap-2 mt-8 max-w-xs">
                        {["🎬 Video", "📸 Photo", "🏥 Medical", "✨ Creative"].map((tag, i) => (
                            <span
                                key={tag}
                                className="px-3 py-1 text-xs rounded-full font-medium"
                                style={{
                                    background: "rgba(212,175,55,0.06)",
                                    border: "1px solid rgba(212,175,55,0.15)",
                                    color: "rgba(212,175,55,0.55)",
                                    opacity: wordsVisible ? 1 : 0,
                                    transform: wordsVisible ? "scale(1)" : "scale(0.8)",
                                    transition: `opacity 0.5s ease ${i * 120 + 400}ms, transform 0.5s ease ${i * 120 + 400}ms`,
                                }}
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Bottom "crafted" text */}
                <p
                    className="absolute bottom-8 text-center text-xs tracking-[0.25em] uppercase"
                    style={{ color: "rgba(212,175,55,0.18)" }}
                >
                    Video · Photo · Medical · Excellence
                </p>
            </div>

            {/* Shimmer keyframe */}
            <style>{`
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
      `}</style>
        </>
    );
}
