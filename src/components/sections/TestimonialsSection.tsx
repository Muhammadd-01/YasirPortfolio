"use client";

import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
    {
        name: "Muhammad Affan",
        role: "Business Partner & Entrepreneur",
        content:
            "Working alongside Yasir is always an experience in excellence. His creative vision for our joint ventures — especially in healthcare branding — is unmatched. He brings both medical credibility and cinematic flair to everything he touches. A true professional and an even better partner.",
        rating: 5,
        avatar: "MA",
    },
    {
        name: "Rizwan Shehzad",
        role: "Content Creator & Digital Strategist",
        content:
            "Muhammad Yasir transformed my entire content strategy. His editing style is cinematic, his turnaround is fast, and his eye for storytelling is exceptional. Every video he edited for me outperformed my previous content by miles. I wouldn't trust anyone else with my production work.",
        rating: 5,
        avatar: "RS",
    },
    {
        name: "Dr. Ahmed Khalid",
        role: "Medical Director, Dubai Health Authority",
        content:
            "Muhammad's ability to translate complex medical concepts into compelling visual content is extraordinary. His dual expertise in medicine and video production is truly rare — we saw a 3x increase in patient engagement across our health campaigns.",
        rating: 5,
        avatar: "AK",
    },
    {
        name: "Layla Al-Rashidi",
        role: "CEO, Luminary Brand Studio",
        content:
            "Working with Muhammad was a transformative experience. His cinematographic eye and technical mastery elevated our brand identity to a level we never thought possible. He doesn't just edit — he tells a story.",
        rating: 5,
        avatar: "LA",
    },
    {
        name: "Zaid Hassan",
        role: "YouTube Creator (500K+ Subscribers)",
        content:
            "Muhammad completely revamped my YouTube channel with cinematic edits, custom thumbnails, and dynamic storytelling. My subscriber growth doubled within 3 months. He's not a content creator — he's a content architect.",
        rating: 5,
        avatar: "ZH",
    },
    {
        name: "Sara Mirza",
        role: "Fashion Photographer & Brand Owner",
        content:
            "The photo retouching and editing work Muhammad delivered for our fashion campaign was nothing short of museum-quality. Every pixel was handled with artistic precision and an incredible eye for luxury aesthetics.",
        rating: 5,
        avatar: "SM",
    },
    {
        name: "Dr. Noor Fatima",
        role: "Clinical Content Director, MedVise",
        content:
            "We hired Muhammad to review and visually produce our medical educational series. His medical background ensured clinical accuracy while his creative skills made the content genuinely engaging. An absolute professional.",
        rating: 5,
        avatar: "NF",
    },
];


export default function TestimonialsSection() {
    const [current, setCurrent] = useState(0);
    const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });

    const prev = () =>
        setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
    const next = () => setCurrent((c) => (c + 1) % testimonials.length);

    const t = testimonials[current];

    return (
        <section
            id="testimonials"
            ref={ref as React.RefObject<HTMLElement>}
            className="relative py-24 px-6 overflow-hidden"
        >
            {/* Big quote watermark */}
            <div
                className="absolute top-16 left-1/2 -translate-x-1/2 pointer-events-none select-none"
                style={{
                    fontSize: "20rem",
                    lineHeight: 1,
                    color: "rgba(212,175,55,0.03)",
                    fontFamily: "serif",
                }}
            >
                &ldquo;
            </div>

            <div className="max-w-4xl mx-auto relative z-10">
                {/* Header */}
                <div
                    className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                        }`}
                >
                    <span className="text-gold-DEFAULT text-xs font-semibold tracking-[0.25em] uppercase mb-4 block">
                        Client Stories
                    </span>
                    <h2 className="font-display text-4xl md:text-5xl font-bold text-white-matte section-title">
                        What{" "}
                        <span
                            style={{
                                background: "linear-gradient(135deg, #D4AF37, #FFD700)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                backgroundClip: "text",
                            }}
                        >
                            Clients Say
                        </span>
                    </h2>
                </div>

                {/* Testimonial card */}
                <div
                    key={current}
                    className={`relative rounded-2xl p-8 md:p-12 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                        }`}
                    style={{
                        background: "#141414",
                        border: "1px solid rgba(212,175,55,0.2)",
                        boxShadow: "0 20px 60px rgba(0,0,0,0.4), 0 0 0 1px rgba(212,175,55,0.08)",
                        animation: "fadeIn 0.5s ease forwards",
                    }}
                >
                    {/* Gold quote icon */}
                    <Quote
                        className="mb-6"
                        style={{ color: "#D4AF37", opacity: 0.6 }}
                        size={32}
                    />

                    {/* Stars */}
                    <div className="flex gap-1 mb-6">
                        {Array.from({ length: t.rating }).map((_, i) => (
                            <span key={i} className="text-gold-DEFAULT text-lg">
                                ★
                            </span>
                        ))}
                    </div>

                    {/* Content */}
                    <blockquote className="text-white/80 text-base md:text-lg leading-relaxed font-light italic mb-8">
                        &ldquo;{t.content}&rdquo;
                    </blockquote>

                    {/* Author */}
                    <div className="flex items-center gap-4">
                        <div
                            className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold text-black-DEFAULT shrink-0"
                            style={{ background: "linear-gradient(135deg, #D4AF37, #FFD700)" }}
                        >
                            {t.avatar}
                        </div>
                        <div>
                            <p className="text-white-matte font-semibold">{t.name}</p>
                            <p className="text-white/40 text-sm">{t.role}</p>
                        </div>

                        {/* Counter */}
                        <div className="ml-auto text-white/30 text-sm font-mono">
                            {String(current + 1).padStart(2, "0")} /{" "}
                            {String(testimonials.length).padStart(2, "0")}
                        </div>
                    </div>
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-center gap-4 mt-8">
                    <button
                        onClick={prev}
                        className="w-11 h-11 rounded-full border border-gold/30 flex items-center justify-center text-gold-DEFAULT hover:bg-gold/10 hover:border-gold/60 transition-all duration-300"
                        aria-label="Previous testimonial"
                    >
                        <ChevronLeft size={18} />
                    </button>

                    {/* Dots */}
                    <div className="flex gap-2">
                        {testimonials.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setCurrent(i)}
                                className="rounded-full transition-all duration-300"
                                style={{
                                    width: i === current ? "24px" : "8px",
                                    height: "8px",
                                    background:
                                        i === current
                                            ? "linear-gradient(90deg, #D4AF37, #FFD700)"
                                            : "rgba(212,175,55,0.25)",
                                }}
                                aria-label={`Testimonial ${i + 1}`}
                            />
                        ))}
                    </div>

                    <button
                        onClick={next}
                        className="w-11 h-11 rounded-full border border-gold/30 flex items-center justify-center text-gold-DEFAULT hover:bg-gold/10 hover:border-gold/60 transition-all duration-300"
                        aria-label="Next testimonial"
                    >
                        <ChevronRight size={18} />
                    </button>
                </div>
            </div>
        </section>
    );
}
