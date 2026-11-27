"use client";

import { domAnimation, LazyMotion, MotionConfig } from "framer-motion";
import { ReactNode } from "react";

interface MotionProviderProps {
    children: ReactNode;
}

export default function MotionProvider({
    children,
}: Readonly<MotionProviderProps>) {
    return (
        <LazyMotion features={domAnimation} strict>
            <MotionConfig reducedMotion="user">{children}</MotionConfig>
        </LazyMotion>
    );
}
