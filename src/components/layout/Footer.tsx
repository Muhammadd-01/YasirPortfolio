"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { MessageCircle, Instagram, Linkedin, Heart } from "lucide-react";

const quickLinks = [
    { label: "Home", href: "#hero" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
];

const socials = [
    { icon: <MessageCircle size={18} />, href: "https://wa.me/923001234567", label: "WhatsApp" },
    { icon: <Instagram size={18} />, href: "https://instagram.com/muhammadyasir", label: "Instagram" },
    { icon: <Linkedin size={18} />, href: "https://linkedin.com/in/muhammadyasir", label: "LinkedIn" },
];

export default function Footer() {
    const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });

    const scrollTo = (href: string) => {
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <footer
            ref={ref as React.RefObject<HTMLElement>}
            className="relative"
            style={{
                background: "#0B0B0B",
                borderTop: "1px solid rgba(212,175,55,0.2)",
            }}
        >
            {/* Top gold glow */}
            <div
                className="absolute top-0 left-0 right-0 h-px pointer-events-none"
                style={{
                    background:
                        "linear-gradient(90deg, transparent, #D4AF37, #FFD700, #D4AF37, transparent)",
                    filter: "blur(1px)",
                }}
            />

            <div
                className={`max-w-7xl mx-auto px-6 py-12 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                    }`}
            >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
                    {/* Brand */}
                    <div>
                        <a
                            href="#"
                            className="font-display font-black text-2xl block mb-3"
                            onClick={(e) => {
                                e.preventDefault();
                                window.scrollTo({ top: 0, behavior: "smooth" });
                            }}
                            style={{
                                background: "linear-gradient(135deg, #D4AF37, #FFD700, #FFF1B8)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                backgroundClip: "text",
                            }}
                        >
                            MUHAMMAD YASIR
                        </a>
                        <p className="text-white/40 text-sm leading-relaxed max-w-xs">
                            Video Editor · Photo Editor · Medical Expert.
                            <br />
                            Crafting cinematic excellence, one frame at a time.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <p className="text-gold-DEFAULT text-xs font-semibold tracking-[0.2em] uppercase mb-5">
                            Quick Links
                        </p>
                        <ul className="space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.href}>
                                    <button
                                        onClick={() => scrollTo(link.href)}
                                        className="text-white/50 hover:text-gold-DEFAULT text-sm transition-colors duration-300 flex items-center gap-2 group"
                                    >
                                        <span
                                            className="w-0 group-hover:w-3 h-px transition-all duration-300"
                                            style={{ background: "#D4AF37" }}
                                        />
                                        {link.label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social + CTA */}
                    <div>
                        <p className="text-gold-DEFAULT text-xs font-semibold tracking-[0.2em] uppercase mb-5">
                            Connect
                        </p>
                        <div className="flex gap-3 mb-6">
                            {socials.map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={s.label}
                                    className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-gold"
                                    style={{
                                        border: "1px solid rgba(212,175,55,0.25)",
                                        color: "#D4AF37",
                                        background: "rgba(212,175,55,0.05)",
                                    }}
                                >
                                    {s.icon}
                                </a>
                            ))}
                        </div>
                        <button
                            onClick={() => scrollTo("#contact")}
                            className="px-5 py-2.5 rounded-full text-sm font-bold text-black-DEFAULT transition-all duration-300 hover:opacity-90 hover:shadow-gold"
                            style={{ background: "linear-gradient(135deg, #D4AF37, #FFD700)" }}
                        >
                            Book a Consultation
                        </button>
                    </div>
                </div>

                {/* Divider */}
                <div
                    className="border-t mb-6"
                    style={{ borderColor: "rgba(212,175,55,0.1)" }}
                />

                {/* Bottom bar */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/30">
                    <p>
                        © {new Date().getFullYear()} Muhammad Yasir. All rights reserved.
                    </p>
                    <p className="flex items-center gap-1.5">
                        Crafted with{" "}
                        <Heart
                            size={12}
                            className="text-gold-DEFAULT"
                            fill="currentColor"
                        />{" "}
                        &amp; precision
                    </p>
                </div>
            </div>
        </footer>
    );
}
