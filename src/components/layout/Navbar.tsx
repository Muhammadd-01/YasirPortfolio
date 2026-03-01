"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

const navLinks = [
    { label: "Home", href: "#hero" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
                setMenuOpen(false);
            }
        };
        if (menuOpen) document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [menuOpen]);

    const handleNavClick = (href: string) => {
        setMenuOpen(false);
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
                scrolled
                    ? "glass-dark shadow-lg border-b border-gold/10 py-3"
                    : "bg-transparent py-5"
            )}
        >
            <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between" ref={menuRef}>
                {/* Logo */}
                <a
                    href="#"
                    className="font-display font-bold text-xl md:text-2xl text-gold-gradient tracking-wide"
                    onClick={(e) => {
                        e.preventDefault();
                        window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                >
                    M. YASIR
                </a>

                {/* Desktop navigation */}
                <ul className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <button
                                onClick={() => handleNavClick(link.href)}
                                className="text-white-soft hover:text-gold-DEFAULT text-sm font-medium tracking-wide transition-colors duration-300 relative group"
                            >
                                {link.label}
                                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gold-gradient group-hover:w-full transition-all duration-300" />
                            </button>
                        </li>
                    ))}
                </ul>

                {/* CTA Desktop */}
                <button
                    onClick={() => handleNavClick("#contact")}
                    className="hidden md:flex items-center gap-2 px-5 py-2.5 bg-gold-gradient text-black-DEFAULT font-semibold text-sm rounded-full hover:opacity-90 transition-all duration-300 shadow-gold"
                >
                    Book Consultation
                </button>

                {/* Mobile hamburger */}
                <button
                    className="md:hidden text-gold-DEFAULT p-2 rounded-md transition-colors hover:bg-gold/10"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </nav>

            {/* Mobile Menu Dropdown */}
            <div
                className={cn(
                    "md:hidden absolute top-full left-0 right-0 glass-dark border-b border-gold/10 overflow-hidden transition-all duration-400",
                    menuOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
                )}
            >
                <ul className="px-6 py-4 flex flex-col gap-4">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <button
                                onClick={() => handleNavClick(link.href)}
                                className="text-white-soft hover:text-gold-DEFAULT font-medium text-base w-full text-left py-2 border-b border-white/5 transition-colors duration-300"
                            >
                                {link.label}
                            </button>
                        </li>
                    ))}
                    <li>
                        <button
                            onClick={() => handleNavClick("#contact")}
                            className="w-full mt-2 py-3 bg-gold-gradient text-black-DEFAULT font-semibold rounded-full transition-opacity hover:opacity-90"
                        >
                            Book Consultation
                        </button>
                    </li>
                </ul>
            </div>
        </header>
    );
}
