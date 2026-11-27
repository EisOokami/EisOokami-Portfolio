"use client";

import { ReactNode, useLayoutEffect, useRef } from "react";

interface RevealProps {
    children: ReactNode;
    className?: string;
    delay?: number;
    y?: number;
}

export default function Reveal({
    children,
    className,
    delay = 0,
    y = 24,
}: Readonly<RevealProps>) {
    const ref = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        const element = ref.current;

        if (
            !element ||
            element.getBoundingClientRect().top <= window.innerHeight ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
            return;
        }

        element.style.opacity = "0";
        element.style.transform = `translateY(${y}px)`;

        const intersectionObserver = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) {
                    return;
                }

                intersectionObserver.disconnect();

                const ease = `0.9s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`;

                element.style.transition = `opacity ${ease}, transform ${ease}`;
                element.style.opacity = "";
                element.style.transform = "";
            },
            { threshold: 0.2 },
        );

        intersectionObserver.observe(element);

        return () => intersectionObserver.disconnect();
    }, [delay, y]);

    return (
        <div
            ref={ref}
            className={`${className ?? ""} print:break-inside-avoid print:opacity-100! print:transform-none!`}
        >
            {children}
        </div>
    );
}
