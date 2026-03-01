import dynamic from "next/dynamic";
import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ServicesSection from "@/components/sections/ServicesSection";
import PortfolioSection from "@/components/sections/PortfolioSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/layout/Footer";

// Dynamic imports for client-only components (no SSR)
const ThreeBackground = dynamic(
    () => import("@/components/three/ThreeBackground"),
    { ssr: false, loading: () => null }
);

const FloatingButtons = dynamic(
    () => import("@/components/layout/FloatingButtons"),
    { ssr: false, loading: () => null }
);

const LoadingScreen = dynamic(
    () => import("@/components/layout/LoadingScreen"),
    { ssr: false, loading: () => null }
);

export default function Home() {
    return (
        <main className="relative min-h-screen bg-black">
            {/* Luxury loading screen — shown on every page load */}
            <LoadingScreen />

            {/* Three.js particle background */}
            <ThreeBackground />

            {/* Navigation */}
            <Navbar />

            {/* Page sections */}
            <HeroSection />
            <AboutSection />
            <ServicesSection />
            <PortfolioSection />
            <TestimonialsSection />
            <ContactSection />
            <Footer />

            {/* Floating action buttons */}
            <FloatingButtons />
        </main>
    );
}
