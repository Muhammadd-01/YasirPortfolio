"use client";

import { useState, useRef } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Send, MessageCircle, Instagram, Linkedin } from "lucide-react";

type ServiceType = "" | "video" | "photo" | "medical" | "other";

interface FormData {
    name: string;
    email: string;
    service: ServiceType;
    message: string;
}

export default function ContactSection() {
    const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });
    const [form, setForm] = useState<FormData>({
        name: "",
        email: "",
        service: "",
        message: "",
    });
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate form submission
        await new Promise((r) => setTimeout(r, 1500));
        setLoading(false);
        setSubmitted(true);
    };

    const socials = [
        {
            label: "WhatsApp",
            icon: <MessageCircle size={20} />,
            href: "https://wa.me/923198305016",
            color: "#25D366",
            bg: "rgba(37,211,102,0.08)",
        },
        {
            label: "Instagram",
            icon: <Instagram size={20} />,
            href: "https://instagram.com/muhammadyasir",
            color: "#E1306C",
            bg: "rgba(225,48,108,0.08)",
        },
        {
            label: "LinkedIn",
            icon: <Linkedin size={20} />,
            href: "https://linkedin.com/in/muhammadyasir",
            color: "#0A66C2",
            bg: "rgba(10,102,194,0.08)",
        },
    ];

    return (
        <section
            id="contact"
            ref={ref as React.RefObject<HTMLElement>}
            className="relative py-24 px-6 overflow-hidden"
        >
            {/* Background */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    backgroundImage:
                        "radial-gradient(ellipse 50% 40% at 50% 100%, rgba(212,175,55,0.08) 0%, transparent 70%)",
                }}
            />

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header */}
                <div
                    className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                        }`}
                >
                    <span className="text-gold-DEFAULT text-xs font-semibold tracking-[0.25em] uppercase mb-4 block">
                        Get In Touch
                    </span>
                    <h2 className="font-display text-4xl md:text-5xl font-bold text-white-matte section-title mb-4">
                        Start a{" "}
                        <span
                            style={{
                                background: "linear-gradient(135deg, #D4AF37, #FFD700)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                backgroundClip: "text",
                            }}
                        >
                            Conversation
                        </span>
                    </h2>
                    <p className="text-white/50 text-sm md:text-base max-w-xl mx-auto">
                        Ready to elevate your visual identity or need medical content
                        expertise? Let&apos;s create something extraordinary together.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
                    {/* Left: Info */}
                    <div
                        className={`transition-all duration-700 delay-100 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
                            }`}
                    >
                        <div className="mb-10">
                            <h3 className="font-display text-2xl font-bold text-white-matte mb-3">
                                Let&apos;s Work Together
                            </h3>
                            <p className="text-white/55 text-sm leading-relaxed">
                                Whether you need a cinematic brand video, luxury photo editing, or
                                medically accurate content — Muhammad Yasir delivers at the highest
                                level. Every project receives personal attention and premium results.
                            </p>
                        </div>

                        {/* Contact details */}
                        <div className="space-y-4 mb-10">
                            {[
                                { label: "Phone", value: "+92 319 8305016" },
                                { label: "Email", value: "contact@muhammadyasir.com" },
                                { label: "Location", value: "Pakistan · Available Worldwide" },
                                { label: "Response", value: "Within 24 Hours" },
                            ].map((item) => (
                                <div key={item.label} className="flex items-start gap-4">
                                    <div
                                        className="w-2 h-2 rounded-full mt-1.5 shrink-0"
                                        style={{ background: "linear-gradient(135deg, #D4AF37, #FFD700)" }}
                                    />
                                    <div>
                                        <p className="text-gold/60 text-xs font-semibold uppercase tracking-wider mb-0.5">
                                            {item.label}
                                        </p>
                                        <p className="text-white/70 text-sm">{item.value}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Social links */}
                        <div>
                            <p className="text-gold/60 text-xs font-semibold uppercase tracking-wider mb-4">
                                Connect Directly
                            </p>
                            <div className="flex flex-wrap gap-3">
                                {socials.map((s) => (
                                    <a
                                        key={s.label}
                                        href={s.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl border transition-all duration-300 hover:scale-105 text-sm font-medium"
                                        style={{
                                            borderColor: `${s.color}30`,
                                            color: s.color,
                                            background: s.bg,
                                        }}
                                    >
                                        {s.icon}
                                        {s.label}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right: Form */}
                    <div
                        className={`transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
                            }`}
                    >
                        {submitted ? (
                            <div
                                className="rounded-2xl p-10 text-center"
                                style={{
                                    background: "#141414",
                                    border: "1px solid rgba(212,175,55,0.3)",
                                    boxShadow: "0 0 40px rgba(212,175,55,0.1)",
                                }}
                            >
                                <div className="text-5xl mb-4">✨</div>
                                <h3 className="font-display text-2xl font-bold text-white-matte mb-3">
                                    Message Sent!
                                </h3>
                                <p className="text-white/55 text-sm">
                                    Thank you for reaching out. Muhammad will get back to you
                                    within 24 hours.
                                </p>
                            </div>
                        ) : (
                            <form
                                onSubmit={handleSubmit}
                                className="rounded-2xl p-8 space-y-5"
                                style={{
                                    background: "#141414",
                                    border: "1px solid rgba(212,175,55,0.15)",
                                }}
                            >
                                {/* Name */}
                                <div className="space-y-2">
                                    <label className="text-white/60 text-xs font-semibold uppercase tracking-wider">
                                        Full Name *
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        value={form.name}
                                        onChange={handleChange}
                                        placeholder="Your full name"
                                        className="w-full px-4 py-3 rounded-xl text-sm text-white-matte placeholder-white/20 transition-all duration-300"
                                        style={{
                                            background: "rgba(255,255,255,0.04)",
                                            border: "1px solid rgba(212,175,55,0.2)",
                                            outline: "none",
                                        }}
                                        onFocus={(e) => {
                                            e.target.style.borderColor = "#D4AF37";
                                            e.target.style.boxShadow = "0 0 15px rgba(212,175,55,0.15)";
                                        }}
                                        onBlur={(e) => {
                                            e.target.style.borderColor = "rgba(212,175,55,0.2)";
                                            e.target.style.boxShadow = "none";
                                        }}
                                    />
                                </div>

                                {/* Email */}
                                <div className="space-y-2">
                                    <label className="text-white/60 text-xs font-semibold uppercase tracking-wider">
                                        Email Address *
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        value={form.email}
                                        onChange={handleChange}
                                        placeholder="your@email.com"
                                        className="w-full px-4 py-3 rounded-xl text-sm text-white-matte placeholder-white/20 transition-all duration-300"
                                        style={{
                                            background: "rgba(255,255,255,0.04)",
                                            border: "1px solid rgba(212,175,55,0.2)",
                                            outline: "none",
                                        }}
                                        onFocus={(e) => {
                                            e.target.style.borderColor = "#D4AF37";
                                            e.target.style.boxShadow = "0 0 15px rgba(212,175,55,0.15)";
                                        }}
                                        onBlur={(e) => {
                                            e.target.style.borderColor = "rgba(212,175,55,0.2)";
                                            e.target.style.boxShadow = "none";
                                        }}
                                    />
                                </div>

                                {/* Service */}
                                <div className="space-y-2">
                                    <label className="text-white/60 text-xs font-semibold uppercase tracking-wider">
                                        Service Type *
                                    </label>
                                    <select
                                        name="service"
                                        required
                                        value={form.service}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-xl text-sm text-white-matte transition-all duration-300 appearance-none cursor-pointer"
                                        style={{
                                            background: "#1a1a1a",
                                            border: "1px solid rgba(212,175,55,0.2)",
                                            outline: "none",
                                        }}
                                        onFocus={(e) => {
                                            e.target.style.borderColor = "#D4AF37";
                                        }}
                                        onBlur={(e) => {
                                            e.target.style.borderColor = "rgba(212,175,55,0.2)";
                                        }}
                                    >
                                        <option value="" disabled>
                                            Select a service...
                                        </option>
                                        <option value="video">🎬 Video Editing</option>
                                        <option value="photo">📸 Photo Editing</option>
                                        <option value="medical">🏥 Medical Expertise</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>

                                {/* Message */}
                                <div className="space-y-2">
                                    <label className="text-white/60 text-xs font-semibold uppercase tracking-wider">
                                        Message *
                                    </label>
                                    <textarea
                                        name="message"
                                        required
                                        rows={4}
                                        value={form.message}
                                        onChange={handleChange}
                                        placeholder="Tell me about your project..."
                                        className="w-full px-4 py-3 rounded-xl text-sm text-white-matte placeholder-white/20 transition-all duration-300 resize-none"
                                        style={{
                                            background: "rgba(255,255,255,0.04)",
                                            border: "1px solid rgba(212,175,55,0.2)",
                                            outline: "none",
                                        }}
                                        onFocus={(e) => {
                                            e.target.style.borderColor = "#D4AF37";
                                            e.target.style.boxShadow = "0 0 15px rgba(212,175,55,0.15)";
                                        }}
                                        onBlur={(e) => {
                                            e.target.style.borderColor = "rgba(212,175,55,0.2)";
                                            e.target.style.boxShadow = "none";
                                        }}
                                    />
                                </div>

                                {/* Submit */}
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full py-4 rounded-xl font-bold text-sm text-black-DEFAULT flex items-center justify-center gap-3 transition-all duration-300 hover:opacity-90 hover:shadow-gold disabled:opacity-60"
                                    style={{
                                        background: loading
                                            ? "rgba(212,175,55,0.5)"
                                            : "linear-gradient(135deg, #D4AF37, #FFD700)",
                                    }}
                                >
                                    {loading ? (
                                        <>
                                            <span
                                                className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full inline-block"
                                                style={{ animation: "spin 0.8s linear infinite" }}
                                            />
                                            Sending...
                                        </>
                                    ) : (
                                        <>
                                            <Send size={16} />
                                            Send Message
                                        </>
                                    )}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>

            <style jsx>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
        </section>
    );
}
