"use client";

import { useEffect, useState } from "react";

export function useDeviceDetect() {
    const [isMobile, setIsMobile] = useState(false);
    const [isLowEnd, setIsLowEnd] = useState(false);

    useEffect(() => {
        const checkDevice = () => {
            const width = window.innerWidth;
            const mobile = width < 768;
            setIsMobile(mobile);

            // Detect low-end device: mobile, or hardware concurrency <= 2
            const lowEnd =
                mobile ||
                (typeof navigator !== "undefined" && navigator.hardwareConcurrency <= 2);
            setIsLowEnd(lowEnd);
        };

        checkDevice();
        window.addEventListener("resize", checkDevice);
        return () => window.removeEventListener("resize", checkDevice);
    }, []);

    return { isMobile, isLowEnd };
}
