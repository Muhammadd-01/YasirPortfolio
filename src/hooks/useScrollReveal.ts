"use client";

import { useEffect, useRef, useState } from "react";

interface UseScrollRevealOptions {
    threshold?: number;
    rootMargin?: string;
    delay?: number;
}

export function useScrollReveal(options: UseScrollRevealOptions = {}) {
    const { threshold = 0.15, rootMargin = "0px 0px -50px 0px" } = options;
    const ref = useRef<HTMLElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsVisible(true);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold, rootMargin }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, [threshold, rootMargin]);

    return { ref, isVisible };
}

// Hook for multiple elements
export function useScrollRevealMultiple(count: number) {
    const refs = useRef<(HTMLElement | null)[]>([]);
    const [visibleItems, setVisibleItems] = useState<boolean[]>(
        Array(count).fill(false)
    );

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    const index = refs.current.indexOf(entry.target as HTMLElement);
                    if (entry.isIntersecting && index !== -1) {
                        setVisibleItems((prev) => {
                            const next = [...prev];
                            next[index] = true;
                            return next;
                        });
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
        );

        refs.current.slice(0, count).forEach((el) => {
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, [count]);

    const setRef = (index: number) => (el: HTMLElement | null) => {
        refs.current[index] = el;
    };

    return { setRef, visibleItems };
}
