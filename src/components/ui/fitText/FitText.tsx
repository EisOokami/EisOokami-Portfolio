"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface FitTextProps {
    children: ReactNode;
    className?: string;
}

export default function FitText({
    children,
    className = "",
}: Readonly<FitTextProps>) {
    const inner = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const element = inner.current;
        const box = element?.parentElement;

        if (!element || !box) {
            return;
        }

        const fit = () => {
            const ratio =
                element.getBoundingClientRect().width / box.clientWidth;

            if (box.clientWidth > 0 && Math.abs(ratio - 1) > 0.01) {
                const scale = Number(
                    element.style.getPropertyValue("--fit-scale") || 1,
                );

                element.style.setProperty("--fit-scale", String(scale / ratio));
            }
        };

        const resizeObserver = new ResizeObserver(() =>
            requestAnimationFrame(fit),
        );

        resizeObserver.observe(element);
        document.fonts?.ready.then(fit);

        return () => resizeObserver.disconnect();
    }, []);

    return (
        <div className="@container w-full">
            <div ref={inner} className={`w-max whitespace-nowrap ${className}`}>
                {children}
            </div>
        </div>
    );
}
