"use client";

import { useState, useEffect, useRef } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { X, Play, ExternalLink, Filter } from "lucide-react";

type Category = "all" | "video" | "photo" | "medical";

interface Project {
    id: number;
    title: string;
    category: Category;
    tag: string;
    emoji: string;
    description: string;
    details: string;
    tools: string[];
    videoUrl?: string;
    color: string;
    accentColor: string;
}

const projects: Project[] = [
    {
        id: 1,
        title: "Brand Campaign Film",
        category: "video",
        tag: "Video",
        emoji: "🎬",
        description: "Full-length cinematic brand story with color grading & VFX.",
        details: "A comprehensive brand film crafted with cinematic techniques, featuring advanced color grading, motion graphics, and seamless VFX integration.",
        tools: ["Premiere Pro", "After Effects", "DaVinci Resolve"],
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        color: "#1a0e00",
        accentColor: "#D4AF37",
    },
    {
        id: 2,
        title: "Luxury Product Shoot",
        category: "photo",
        tag: "Photo",
        emoji: "📸",
        description: "High-end retouching and compositing for luxury brand identity.",
        details: "Pixel-perfect photo manipulation and compositing for a premium luxury brand, featuring advanced skin retouching and background replacement.",
        tools: ["Photoshop", "Lightroom", "Camera Raw"],
        color: "#001a0a",
        accentColor: "#FFD700",
    },
    {
        id: 3,
        title: "Medical Awareness Campaign",
        category: "medical",
        tag: "Medical",
        emoji: "🏥",
        description: "Clinical health content series for a leading medical institution.",
        details: "A scientifically accurate medical awareness content series combining clinical expertise with compelling visual storytelling.",
        tools: ["Premiere Pro", "Photoshop", "Medical Research"],
        color: "#00101a",
        accentColor: "#D4AF37",
    },
    {
        id: 4,
        title: "YouTube Channel Rebrand",
        category: "video",
        tag: "Video",
        emoji: "🎥",
        description: "Complete visual identity overhaul including thumbnails & intros.",
        details: "End-to-end YouTube channel rebranding with custom animated intros, thumbnail templates, and a cohesive visual identity system.",
        tools: ["After Effects", "Photoshop", "Premiere Pro"],
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        color: "#1a0800",
        accentColor: "#FFD700",
    },
    {
        id: 5,
        title: "Fashion Editorial",
        category: "photo",
        tag: "Photo",
        emoji: "✨",
        description: "High-fashion editorial spread with advanced skin retouching.",
        details: "A luxury fashion editorial featuring high-end retouching, creative color grading, and sophisticated composite backgrounds.",
        tools: ["Photoshop", "Lightroom", "Capture One"],
        color: "#100a18",
        accentColor: "#D4AF37",
    },
    {
        id: 6,
        title: "Health Podcast Visuals",
        category: "medical",
        tag: "Medical",
        emoji: "🎙️",
        description: "Visual identity design and video editing for a medical podcast.",
        details: "Complete visual package for a leading health podcast — including intro animations, episode thumbnails, and social media graphics.",
        tools: ["After Effects", "Photoshop", "Illustrator"],
        color: "#0a1500",
        accentColor: "#FFD700",
    },
    {
        id: 7,
        title: "Social Media Reels Package",
        category: "video",
        tag: "Video",
        emoji: "📱",
        description: "30-piece viral reel series for a Dubai-based lifestyle brand.",
        details: "High-energy social media reels optimized for Instagram and TikTok, featuring dynamic cuts, trending audio sync, and brand-consistent aesthetics.",
        tools: ["Premiere Pro", "After Effects", "Photoshop"],
        color: "#1a0500",
        accentColor: "#D4AF37",
    },
    {
        id: 8,
        title: "Corporate Headshots",
        category: "photo",
        tag: "Photo",
        emoji: "👔",
        description: "Professional headshots with luxury background compositing.",
        details: "Premium executive headshots with sophisticated background compositing, color correction, and professional retouching for a Fortune 500 company.",
        tools: ["Photoshop", "Lightroom", "Capture One"],
        color: "#0a0018",
        accentColor: "#FFD700",
    },
    {
        id: 9,
        title: "Medical Explainer Videos",
        category: "medical",
        tag: "Medical",
        emoji: "🔬",
        description: "Animated explainer videos for clinical procedures and treatments.",
        details: "Medically accurate animated explainer videos using custom motion graphics to educate patients about complex clinical procedures.",
        tools: ["After Effects", "Illustrator", "Medical Expertise"],
        color: "#001520",
        accentColor: "#D4AF37",
    },
];

const filters: { label: string; value: Category; icon: string }[] = [
    { label: "All Projects", value: "all", icon: "⚡" },
    { label: "Video", value: "video", icon: "🎬" },
    { label: "Photo", value: "photo", icon: "📸" },
    { label: "Medical", value: "medical", icon: "🏥" },
];

export default function PortfolioSection() {
    const [activeFilter, setActiveFilter] = useState<Category>("all");
    const [modalProject, setModalProject] = useState<Project | null>(null);
    const [animating, setAnimating] = useState(false);
    const [visible, setVisible] = useState<number[]>([]);
    const { ref, isVisible } = useScrollReveal({ threshold: 0.05 });

    const filteredProjects = projects.filter(
        (p) => activeFilter === "all" || p.category === activeFilter
    );

    const handleFilterChange = (cat: Category) => {
        if (cat === activeFilter || animating) return;
        setAnimating(true);
        setVisible([]);
        setTimeout(() => {
            setActiveFilter(cat);
            setAnimating(false);
        }, 280);
    };

    // Stagger reveal of cards after filter
    useEffect(() => {
        if (animating) return;
        filteredProjects.forEach((_, i) => {
            setTimeout(() => {
                setVisible((prev) => [...prev, i]);
            }, i * 80);
        });
        // cleanup on re-filter
        return () => setVisible([]);
    }, [activeFilter, animating]);

    return (
        <section
            id="portfolio"
            ref={ref as React.RefObject<HTMLElement>}
            className="relative py-24 px-6 overflow-hidden"
        >
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div
                    className={`text-center mb-12 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                        }`}
                >
                    <span className="text-gold-DEFAULT text-xs font-semibold tracking-[0.25em] uppercase mb-4 block">
                        My Work
                    </span>
                    <h2 className="font-display text-4xl md:text-5xl font-bold text-white-matte section-title mb-4">
                        Selected{" "}
                        <span
                            style={{
                                background: "linear-gradient(135deg, #D4AF37, #FFD700)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                backgroundClip: "text",
                            }}
                        >
                            Portfolio
                        </span>
                    </h2>
                    <p className="text-white/50 text-sm md:text-base max-w-xl mx-auto">
                        A curated collection of cinematic, creative, and clinical work.
                    </p>
                </div>

                {/* Filter tabs */}
                <div
                    className={`flex flex-wrap justify-center gap-2 mb-12 transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                        }`}
                >
                    {filters.map((f) => {
                        const active = activeFilter === f.value;
                        return (
                            <button
                                key={f.value}
                                onClick={() => handleFilterChange(f.value)}
                                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border transition-all duration-300"
                                style={{
                                    background: active
                                        ? "linear-gradient(135deg, #D4AF37, #FFD700)"
                                        : "rgba(212,175,55,0.04)",
                                    borderColor: active ? "transparent" : "rgba(212,175,55,0.2)",
                                    color: active ? "#0B0B0B" : "rgba(255,255,255,0.55)",
                                    boxShadow: active ? "0 0 20px rgba(212,175,55,0.35)" : "none",
                                    transform: active ? "scale(1.05)" : "scale(1)",
                                }}
                            >
                                <span>{f.icon}</span>
                                {f.label}
                            </button>
                        );
                    })}
                </div>

                {/* Project count */}
                <div className="text-center mb-8">
                    <span className="text-white/30 text-xs font-medium tracking-widest">
                        {filteredProjects.length} PROJECT{filteredProjects.length !== 1 ? "S" : ""}
                    </span>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {filteredProjects.map((project, index) => (
                        <button
                            key={project.id}
                            onClick={() => setModalProject(project)}
                            className="portfolio-card group relative rounded-2xl overflow-hidden cursor-pointer text-left"
                            style={{
                                aspectRatio: "4/3",
                                background: project.color,
                                border: "1px solid rgba(212,175,55,0.12)",
                                opacity: visible.includes(index) ? 1 : 0,
                                transform: visible.includes(index)
                                    ? "translateY(0) scale(1)"
                                    : "translateY(20px) scale(0.96)",
                                transition: "opacity 0.45s ease, transform 0.45s cubic-bezier(0.34,1.56,0.64,1)",
                            }}
                        >
                            {/* Gradient overlay */}
                            <div
                                className="absolute inset-0"
                                style={{
                                    background: `radial-gradient(circle at 70% 20%, ${project.accentColor}18 0%, transparent 55%), linear-gradient(to bottom, transparent 30%, rgba(0,0,0,0.85) 100%)`,
                                }}
                            />

                            {/* Big emoji */}
                            <div
                                className="absolute top-5 right-5 text-7xl select-none transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6"
                                style={{ opacity: 0.15 }}
                            >
                                {project.emoji}
                            </div>

                            {/* Gold accent line top */}
                            <div
                                className="absolute top-0 left-4 right-4 h-px transition-all duration-300 opacity-0 group-hover:opacity-100"
                                style={{
                                    background: `linear-gradient(90deg, transparent, ${project.accentColor}, transparent)`,
                                }}
                            />

                            {/* Content bottom */}
                            <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
                                {/* Badge */}
                                <span
                                    className="inline-block px-2.5 py-1 text-xs font-bold rounded-full mb-3 text-black"
                                    style={{ background: `linear-gradient(135deg, #D4AF37, #FFD700)` }}
                                >
                                    {project.tag}
                                </span>

                                <h3 className="font-display text-lg font-bold text-white mb-1.5 leading-tight group-hover:text-gold-pale transition-colors duration-300">
                                    {project.title}
                                </h3>

                                <p className="text-white/45 text-xs leading-relaxed line-clamp-2">
                                    {project.description}
                                </p>

                                {/* Tools */}
                                <div className="flex gap-1.5 mt-3 flex-wrap">
                                    {project.tools.slice(0, 3).map((tool) => (
                                        <span
                                            key={tool}
                                            className="px-2 py-0.5 text-xs rounded-full"
                                            style={{
                                                background: "rgba(255,255,255,0.06)",
                                                color: "rgba(255,255,255,0.35)",
                                                border: "1px solid rgba(255,255,255,0.06)",
                                            }}
                                        >
                                            {tool}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Hover overlay */}
                            <div
                                className="absolute inset-0 flex items-center justify-center z-20 transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                                style={{ background: "rgba(11,11,11,0.7)", backdropFilter: "blur(2px)" }}
                            >
                                <div
                                    className="flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-sm text-black transition-transform duration-300 group-hover:scale-105"
                                    style={{ background: "linear-gradient(135deg, #D4AF37, #FFD700)" }}
                                >
                                    {project.videoUrl ? <Play size={14} fill="currentColor" /> : <ExternalLink size={14} />}
                                    {project.videoUrl ? "Watch Project" : "View Project"}
                                </div>
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {/* ====== MODAL ====== */}
            {modalProject && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4"
                    style={{ background: "rgba(0,0,0,0.9)", backdropFilter: "blur(12px)" }}
                    onClick={() => setModalProject(null)}
                >
                    <div
                        className="relative w-full max-w-2xl rounded-2xl overflow-hidden"
                        style={{
                            background: "#111111",
                            border: "1px solid rgba(212,175,55,0.25)",
                            boxShadow: "0 0 80px rgba(212,175,55,0.15), 0 40px 80px rgba(0,0,0,0.5)",
                            animation: "fadeUp 0.3s ease forwards",
                        }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close */}
                        <button
                            onClick={() => setModalProject(null)}
                            className="absolute top-4 right-4 z-20 w-8 h-8 flex items-center justify-center rounded-full transition-all duration-200 hover:scale-110"
                            style={{ background: "rgba(212,175,55,0.15)", color: "#D4AF37" }}
                        >
                            <X size={15} />
                        </button>

                        {/* Media */}
                        {modalProject.videoUrl ? (
                            <iframe
                                src={modalProject.videoUrl}
                                title={modalProject.title}
                                className="w-full aspect-video"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            />
                        ) : (
                            <div
                                className="w-full aspect-video flex items-center justify-center relative overflow-hidden"
                                style={{ background: modalProject.color }}
                            >
                                <div
                                    className="absolute inset-0"
                                    style={{
                                        background: `radial-gradient(circle at center, ${modalProject.accentColor}20 0%, transparent 70%)`,
                                    }}
                                />
                                <span className="text-9xl relative z-10" style={{ opacity: 0.4 }}>
                                    {modalProject.emoji}
                                </span>
                            </div>
                        )}

                        {/* Info */}
                        <div className="p-6">
                            <div className="flex items-start justify-between gap-4 mb-4">
                                <div>
                                    <span
                                        className="px-3 py-1 text-xs font-bold rounded-full text-black inline-block mb-2"
                                        style={{ background: "linear-gradient(135deg, #D4AF37, #FFD700)" }}
                                    >
                                        {modalProject.tag}
                                    </span>
                                    <h3 className="font-display text-2xl font-bold text-white-matte">
                                        {modalProject.title}
                                    </h3>
                                </div>
                            </div>

                            <p className="text-white/60 text-sm leading-relaxed mb-5">
                                {modalProject.details}
                            </p>

                            {/* Tools used */}
                            <div>
                                <p className="text-gold-DEFAULT text-xs font-semibold tracking-[0.2em] uppercase mb-3">
                                    Tools Used
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {modalProject.tools.map((tool) => (
                                        <span
                                            key={tool}
                                            className="px-3 py-1.5 text-xs rounded-full font-medium"
                                            style={{
                                                background: "rgba(212,175,55,0.08)",
                                                border: "1px solid rgba(212,175,55,0.2)",
                                                color: "#D4AF37",
                                            }}
                                        >
                                            {tool}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
