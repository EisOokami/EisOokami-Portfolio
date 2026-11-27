import type { ReactNode } from "react";

interface MaskRevealProps {
    children: ReactNode;
    delay?: number;
}

export default function MaskReveal({
    children,
    delay = 0,
}: Readonly<MaskRevealProps>) {
    return (
        <div className="overflow-hidden pb-[0.02em]">
            <div
                className="animate-mask"
                style={{ animationDelay: `${delay}s` }}
            >
                {children}
            </div>
        </div>
    );
}
