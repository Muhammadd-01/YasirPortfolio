"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const services = [
    {
        icon: "🎬",
        title: "Video Editing",
        tagline: "Cinematic Storytelling",
        description:
            "From concept to final cut — turning raw footage into breathtaking cinematic experiences that captivate and convert.",
        features: [
            "Cinematic Edits & Color Grading",
            "YouTube Channel Production",
            "Reels & Social Media Content",
            "Motion Graphics & VFX",
            "Documentary & Brand Films",
        ],
        accent: "#D4AF37",
    },
    {
        icon: "📸",
        title: "Photo Editing",
        tagline: "Pixel-Perfect Precision",
        description:
            "High-end retouching and creative manipulation that transforms images into powerful visual assets for your brand.",
        features: [
            "High-End Skin Retouching",
            "Brand & Product Photography",
            "Creative Photo Manipulation",
            "Background Replacement",
            "Lightroom Presets & Grading",
        ],
        accent: "#FFD700",
    },
    {
        icon: "🏥",
        title: "Medical Expertise",
        tagline: "Credibility Meets Creativity",
        description:
            "Professional medical consultancy and health content creation with clinical accuracy and engaging visual presentation.",
        features: [
            "Medical Consultancy",
            "Educational Health Content",
            "Health Content Review",
            "Clinical Guidance",
            "Medical Illustration Concepts",
        ],
        accent: "#D4AF37",
    },
];

export default function ServicesSection() {
    const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });

    return (
        <section
            id="services"
            ref={ref as React.RefObject<HTMLElement>}
            className="relative py-24 px-6 overflow-hidden"
        >

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header */}
                <div
                    className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                        }`}
                >
                    <span className="text-gold-DEFAULT text-xs font-semibold tracking-[0.25em] uppercase mb-4 block">
                        What I Offer
                    </span>
                    <h2 className="font-display text-4xl md:text-5xl font-bold text-white-matte section-title mb-4">
                        Premium{" "}
                        <span
                            style={{
                                background: "linear-gradient(135deg, #D4AF37, #FFD700)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                backgroundClip: "text",
                            }}
                        >
                            Services
                        </span>
                    </h2>
                    <p className="text-white/50 max-w-xl mx-auto text-sm md:text-base">
                        Three pillars of excellence — each delivered with precision,
                        creativity, and unwavering professionalism.
                    </p>
                </div>

                {/* Cards grid */}
                <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
                    {services.map((service, index) => (
                        <div
                            key={service.title}
                            className={`service-card group relative rounded-2xl p-8 cursor-default transition-all duration-700 ${isVisible
                                ? "opacity-100 translate-y-0"
                                : "opacity-0 translate-y-12"
                                }`}
                            style={{
                                transitionDelay: `${index * 150}ms`,
                                background: "#141414",
                                border: "1px solid rgba(212,175,55,0.2)",
                            }}
                        >
                            {/* Top gold line on hover */}
                            <div
                                className="absolute top-0 left-0 right-0 h-px transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                                style={{
                                    background:
                                        "linear-gradient(90deg, transparent, #D4AF37, transparent)",
                                }}
                            />

                            {/* Icon */}
                            <div
                                className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl mb-6 transition-all duration-300 group-hover:scale-110"
                                style={{
                                    background: `radial-gradient(circle, rgba(212,175,55,0.15) 0%, rgba(212,175,55,0.05) 100%)`,
                                    border: "1px solid rgba(212,175,55,0.25)",
                                }}
                            >
                                {service.icon}
                            </div>

                            {/* Title */}
                            <p className="text-gold-DEFAULT text-xs font-semibold tracking-[0.2em] uppercase mb-1">
                                {service.tagline}
                            </p>
                            <h3 className="font-display text-2xl font-bold text-white-matte mb-3">
                                {service.title}
                            </h3>

                            <p className="text-white/50 text-sm leading-relaxed mb-6">
                                {service.description}
                            </p>

                            {/* Feature list */}
                            <ul className="space-y-2.5">
                                {service.features.map((feat) => (
                                    <li
                                        key={feat}
                                        className="flex items-start gap-2.5 text-sm text-white/70"
                                    >
                                        <span
                                            className="mt-1 w-1.5 h-1.5 rounded-full shrink-0"
                                            style={{
                                                background: "linear-gradient(135deg, #D4AF37, #FFD700)",
                                            }}
                                        />
                                        {feat}
                                    </li>
                                ))}
                            </ul>

                            {/* CTA */}
                            <button
                                className="mt-8 w-full py-3 rounded-xl border border-gold/30 text-gold-DEFAULT text-sm font-semibold transition-all duration-300 group-hover:bg-gold-gradient group-hover:text-black group-hover:border-transparent group-hover:shadow-gold"
                                onClick={() =>
                                    document
                                        .querySelector("#contact")
                                        ?.scrollIntoView({ behavior: "smooth" })
                                }
                            >
                                Get Started →
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
