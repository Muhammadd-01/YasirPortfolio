"use client";

import { useEffect, useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { ExternalLink, FileText, Download } from "lucide-react";

const skills = [
    { name: "Adobe Premiere Pro", level: 95 },
    { name: "After Effects", level: 88 },
    { name: "Photoshop", level: 92 },
    { name: "Lightroom", level: 90 },
    { name: "Medical Knowledge", level: 85 },
    { name: "Visual Storytelling", level: 96 },
];

function SkillBar({
    name,
    level,
    delay,
    trigger,
}: {
    name: string;
    level: number;
    delay: number;
    trigger: boolean;
}) {
    const [width, setWidth] = useState(0);

    useEffect(() => {
        if (!trigger) return;
        const timer = setTimeout(() => setWidth(level), delay);
        return () => clearTimeout(timer);
    }, [trigger, level, delay]);

    return (
        <div className="group mb-5">
            <div className="flex justify-between items-center mb-2">
                <span className="text-white/80 text-sm font-medium group-hover:text-white transition-colors duration-300">
                    {name}
                </span>
                <span
                    className="text-sm font-bold tabular-nums"
                    style={{
                        background: "linear-gradient(135deg, #D4AF37, #FFD700)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                    }}
                >
                    {width}%
                </span>
            </div>
            <div
                className="w-full h-1.5 rounded-full overflow-hidden"
                style={{ background: "rgba(255,255,255,0.05)" }}
            >
                <div
                    className="h-full rounded-full"
                    style={{
                        width: `${width}%`,
                        background: "linear-gradient(90deg, #D4AF37, #FFD700, #FFF1B8)",
                        boxShadow: "0 0 10px rgba(212,175,55,0.4)",
                        transition: `width 1.4s cubic-bezier(0.4,0,0.2,1) ${delay}ms`,
                    }}
                />
            </div>
        </div>
    );
}

export default function AboutSection() {
    const { ref: sectionRef, isVisible } = useScrollReveal({ threshold: 0.05 });
    const { ref: leftRef, isVisible: leftVisible } = useScrollReveal({ threshold: 0.1 });
    const { ref: rightRef, isVisible: rightVisible } = useScrollReveal({ threshold: 0.1 });

    return (
        <section
            id="about"
            ref={sectionRef as React.RefObject<HTMLElement>}
            className="relative py-24 px-6 overflow-hidden"
        >
            {/* Subtle side accent */}
            <div
                className="absolute left-0 top-1/3 w-1 h-32 rounded-r-full pointer-events-none"
                style={{ background: "linear-gradient(180deg, transparent, #D4AF37, transparent)" }}
            />

            <div className="max-w-7xl mx-auto">
                {/* Section header */}
                <div
                    className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                        }`}
                >
                    <span className="text-gold-DEFAULT text-xs font-semibold tracking-[0.25em] uppercase mb-4 block">
                        Who I Am
                    </span>
                    <h2 className="font-display text-4xl md:text-5xl font-bold text-white-matte section-title">
                        About{" "}
                        <span
                            style={{
                                background: "linear-gradient(135deg, #D4AF37, #FFD700)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                backgroundClip: "text",
                            }}
                        >
                            Muhammad Yasir
                        </span>
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
                    {/* LEFT: Bio, roles, links, CV */}
                    <div
                        ref={leftRef as React.RefObject<HTMLDivElement>}
                        className={`transition-all duration-800 ${leftVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
                            }`}
                    >
                        {/* Role badges */}
                        <div className="flex flex-wrap gap-2 mb-6">
                            {[
                                { emoji: "🎬", label: "Video Editor" },
                                { emoji: "📸", label: "Photo Editor" },
                                { emoji: "🏥", label: "Medical Expert" },
                                { emoji: "🏢", label: "Co-Founder" },
                            ].map((role) => (
                                <span
                                    key={role.label}
                                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full border transition-all duration-300 hover:scale-105 hover:shadow-gold cursor-default"
                                    style={{
                                        borderColor: "rgba(212,175,55,0.3)",
                                        background: "rgba(212,175,55,0.05)",
                                        color: "#D4AF37",
                                    }}
                                >
                                    <span>{role.emoji}</span>
                                    {role.label}
                                </span>
                            ))}
                        </div>

                        {/* Headline */}
                        <h3 className="font-display text-2xl md:text-3xl font-semibold text-white-matte mb-5 leading-tight">
                            Video &amp; Photo Editor at{" "}
                            <em
                                className="not-italic"
                                style={{
                                    background: "linear-gradient(135deg, #D4AF37, #FFD700)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    backgroundClip: "text",
                                }}
                            >
                                Nexovate Digital
                            </em>
                        </h3>

                        {/* Bio */}
                        <div className="space-y-4 text-white/60 text-sm md:text-base leading-relaxed mb-8">
                            <p>
                                With over <strong className="text-white/90">5 years of expertise</strong> in
                                cinematic video production and high-end photo editing, Muhammad Yasir has
                                established himself as a premier creative professional who transforms raw
                                footage and images into compelling visual narratives.
                            </p>
                            <p>
                                As a <strong className="text-gold-DEFAULT">Co-Founder of Yasir Pharmacy</strong>{" "}
                                and <strong className="text-gold-DEFAULT">HealthSphere</strong>, he bridges the
                                gap between medical credibility and creative excellence — making him the go-to
                                professional for health institutions and brands seeking accurate, visually
                                stunning content.
                            </p>
                            <p>
                                From cinematic YouTube productions to advanced brand photography and clinical
                                content review — Muhammad delivers{" "}
                                <strong className="text-white/90">excellence at every frame</strong>.
                            </p>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-4 mb-8 p-5 rounded-2xl" style={{ background: "rgba(212,175,55,0.04)", border: "1px solid rgba(212,175,55,0.1)" }}>
                            {[
                                { value: "200+", label: "Projects" },
                                { value: "5+", label: "Yrs Experience" },
                                { value: "80+", label: "Clients" },
                            ].map((stat) => (
                                <div key={stat.label} className="text-center group cursor-default">
                                    <p
                                        className="font-display font-black text-2xl group-hover:scale-110 transition-transform duration-300 inline-block"
                                        style={{
                                            background: "linear-gradient(135deg, #D4AF37, #FFD700)",
                                            WebkitBackgroundClip: "text",
                                            WebkitTextFillColor: "transparent",
                                            backgroundClip: "text",
                                        }}
                                    >
                                        {stat.value}
                                    </p>
                                    <p className="text-white/40 text-xs mt-0.5">{stat.label}</p>
                                </div>
                            ))}
                        </div>

                        {/* Website links */}
                        <div className="space-y-3 mb-8">
                            <p className="text-gold-DEFAULT text-xs font-semibold tracking-[0.2em] uppercase">
                                Ventures
                            </p>
                            {[
                                { label: "Nexovate Digital", url: "https://nexovate-digital.vercel.app/", icon: "/nexovate.jpeg" },
                                { label: "Yasir Pharmacy", url: "https://yasirpharmacy.com", emoji: "💊" },
                                { label: "HealthSphere", url: "https://healthsphere.com", emoji: "🌐" },
                            ].map((site) => (
                                <a
                                    key={site.label}
                                    href={site.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-300 hover:shadow-gold hover:scale-[1.02]"
                                    style={{
                                        borderColor: "rgba(212,175,55,0.2)",
                                        background: "rgba(212,175,55,0.03)",
                                    }}
                                >
                                    {site.icon ? (
                                        <div className="w-5 h-5 rounded-md overflow-hidden bg-white/10">
                                            <img src={site.icon} alt={site.label} className="w-full h-full object-contain" />
                                        </div>
                                    ) : (
                                        <span className="text-lg">{site.emoji}</span>
                                    )}
                                    <span className="text-white/70 text-sm group-hover:text-gold-DEFAULT transition-colors duration-300 font-medium flex-1">
                                        {site.label}
                                    </span>
                                    <ExternalLink
                                        size={14}
                                        className="text-gold/40 group-hover:text-gold-DEFAULT transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                    />
                                </a>
                            ))}
                        </div>

                        {/* CV Button */}
                        <div className="flex flex-wrap gap-3">
                            <a
                                href="/cv.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center gap-2.5 px-6 py-3 rounded-full text-sm font-bold text-black-DEFAULT transition-all duration-300 hover:opacity-90 hover:scale-105 hover:shadow-gold"
                                style={{ background: "linear-gradient(135deg, #D4AF37, #FFD700)" }}
                            >
                                <FileText size={15} />
                                View CV
                                <span className="w-0 group-hover:w-4 overflow-hidden transition-all duration-300 inline-flex">
                                    <ExternalLink size={13} />
                                </span>
                            </a>
                            <a
                                href="/cv.pdf"
                                download="Muhammad_Yasir_CV.pdf"
                                className="group flex items-center gap-2.5 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 hover:shadow-gold hover:scale-105"
                                style={{
                                    border: "1px solid rgba(212,175,55,0.4)",
                                    color: "#D4AF37",
                                    background: "rgba(212,175,55,0.05)",
                                }}
                            >
                                <Download size={15} />
                                Download CV
                            </a>
                        </div>
                    </div>

                    {/* RIGHT: Skills */}
                    <div
                        ref={rightRef as React.RefObject<HTMLDivElement>}
                        className={`transition-all duration-800 delay-200 ${rightVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
                            }`}
                    >
                        {/* Skills header */}
                        <div className="flex items-center gap-3 mb-8">
                            <div
                                className="flex-1 h-px"
                                style={{ background: "linear-gradient(90deg, rgba(212,175,55,0.4), transparent)" }}
                            />
                            <span className="text-gold-DEFAULT text-xs font-semibold tracking-[0.25em] uppercase whitespace-nowrap">
                                Core Skills
                            </span>
                            <div
                                className="flex-1 h-px"
                                style={{ background: "linear-gradient(90deg, transparent, rgba(212,175,55,0.4))" }}
                            />
                        </div>

                        <div>
                            {skills.map((skill, index) => (
                                <SkillBar
                                    key={skill.name}
                                    name={skill.name}
                                    level={skill.level}
                                    delay={index * 130}
                                    trigger={rightVisible}
                                />
                            ))}
                        </div>

                        {/* Expertise tags */}
                        <div className="mt-8">
                            <p className="text-gold-DEFAULT text-xs font-semibold tracking-[0.2em] uppercase mb-4">
                                Also Experienced In
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {[
                                    "DaVinci Resolve",
                                    "Final Cut Pro",
                                    "Canva Pro",
                                    "Figma",
                                    "Medical Writing",
                                    "Content Strategy",
                                    "Color Theory",
                                    "Brand Identity",
                                ].map((tag) => (
                                    <span
                                        key={tag}
                                        className="px-3 py-1.5 text-xs rounded-full border transition-all duration-250 hover:bg-gold/10 hover:border-gold/50 hover:text-gold-DEFAULT cursor-default"
                                        style={{
                                            borderColor: "rgba(255,255,255,0.08)",
                                            color: "rgba(255,255,255,0.45)",
                                        }}
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
