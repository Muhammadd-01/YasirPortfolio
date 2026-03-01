import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Muhammad Yasir | Video Editor · Photo Editor · Medical Expert",
    description:
        "Muhammad Yasir — Professional Video Editor, Advanced Photo Editor & Medical Expert. Crafting cinematic visuals, enhancing digital presence, and delivering medical excellence.",
    keywords: [
        "Muhammad Yasir",
        "Video Editor Pakistan",
        "Professional Photo Editor",
        "Medical Expert",
        "Cinematic Video Editing",
        "Adobe Premiere Pro",
        "After Effects",
        "Photoshop",
        "Medical Consultant",
        "Content Creator",
        "Freelance Editor",
    ],
    authors: [{ name: "Muhammad Yasir" }],
    creator: "Muhammad Yasir",
    openGraph: {
        type: "website",
        locale: "en_US",
        url: "https://muhammadyasir.com",
        siteName: "Muhammad Yasir Portfolio",
        title: "Muhammad Yasir | Video Editor · Photo Editor · Medical Expert",
        description:
            "Crafting cinematic visuals. Enhancing digital presence. Delivering medical excellence.",
        images: [
            {
                url: "/og-image.jpg",
                width: 1200,
                height: 630,
                alt: "Muhammad Yasir Portfolio",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Muhammad Yasir | Video Editor · Photo Editor · Medical Expert",
        description:
            "Crafting cinematic visuals. Enhancing digital presence. Delivering medical excellence.",
        images: ["/og-image.jpg"],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
        },
    },
};

const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Muhammad Yasir",
    url: "https://muhammadyasir.com",
    jobTitle: [
        "Video Editor",
        "Photo Editor",
        "Medical Expert",
    ],
    knowsAbout: [
        "Video Editing",
        "Adobe Premiere Pro",
        "After Effects",
        "Photography",
        "Photoshop",
        "Medical Consultation",
        "Health Content",
    ],
    sameAs: [
        "https://www.instagram.com/muhammadyasir",
        "https://www.linkedin.com/in/muhammadyasir",
    ],
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="scroll-smooth">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,900;1,400;1,700&display=swap"
                    rel="stylesheet"
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
            </head>
            <body className="bg-black text-white-matte antialiased">
                {children}
            </body>
        </html>
    );
}
