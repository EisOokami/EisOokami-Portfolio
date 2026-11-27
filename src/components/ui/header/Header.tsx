"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Fragment, useEffect, useRef, useState } from "react";
import { nav, profile, socials } from "@/lib/content";
import { navLink } from "@/lib/ui";

export default function Header() {
    const [open, setOpen] = useState(false);
    const [dark, setDark] = useState(false);
    const header = useRef<HTMLElement>(null);
    const menuButton = useRef<HTMLButtonElement>(null);
    const closeButton = useRef<HTMLButtonElement>(null);
    const dialog = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const element = header.current;

        if (!element) {
            return;
        }

        const hasDarkBackground = (startElement: Element | null) => {
            for (
                let currentElement = startElement;
                currentElement && currentElement !== document.documentElement;
                currentElement = currentElement.parentElement
            ) {
                const colorChannels =
                    getComputedStyle(currentElement).backgroundColor.match(
                        /[\d.]+/g,
                    );

                if (
                    colorChannels &&
                    (colorChannels[3] === undefined ||
                        Number(colorChannels[3]) > 0.5)
                ) {
                    const [red, green, blue] = colorChannels.map(Number);
                    const luminance =
                        0.2126 * red + 0.7152 * green + 0.0722 * blue;

                    return luminance < 128;
                }
            }

            return false;
        };

        let animationFrameId = 0;

        const updateThemeFromBackground = () => {
            animationFrameId = 0;

            const rect = element.getBoundingClientRect();
            const centerY = rect.top + rect.height / 2;
            const elementBelowHeader = document
                .elementsFromPoint(window.innerWidth / 2, centerY)
                .find((pointElement) => !element.contains(pointElement));

            setDark(hasDarkBackground(elementBelowHeader ?? null));
        };

        const scheduleThemeUpdate = () => {
            if (!animationFrameId) {
                animationFrameId = requestAnimationFrame(
                    updateThemeFromBackground,
                );
            }
        };

        const syncScrollPaddingWithHeaderHeight = () => {
            document.documentElement.style.scrollPaddingTop = `${element.offsetHeight}px`;
        };

        const headerResizeObserver = new ResizeObserver(() => {
            syncScrollPaddingWithHeaderHeight();
            scheduleThemeUpdate();
        });

        headerResizeObserver.observe(element);
        updateThemeFromBackground();

        window.addEventListener("scroll", scheduleThemeUpdate, {
            passive: true,
        });
        window.addEventListener("resize", scheduleThemeUpdate);

        return () => {
            headerResizeObserver.disconnect();
            cancelAnimationFrame(animationFrameId);

            document.documentElement.style.scrollPaddingTop = "";

            window.removeEventListener("scroll", scheduleThemeUpdate);
            window.removeEventListener("resize", scheduleThemeUpdate);
        };
    }, []);

    useEffect(() => {
        if (!open) {
            return;
        }

        const active = document.activeElement;
        const trigger =
            active instanceof HTMLElement && active !== document.body
                ? active
                : menuButton.current;

        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setOpen(false);
            }

            const items =
                dialog.current?.querySelectorAll<HTMLElement>("a, button");

            if (e.key !== "Tab" || !items?.length) {
                return;
            }

            const first = items[0];
            const last = items[items.length - 1];
            const edge = e.shiftKey ? first : last;

            if (
                !dialog.current?.contains(document.activeElement) ||
                document.activeElement === edge
            ) {
                e.preventDefault();
                (e.shiftKey ? last : first).focus();
            }
        };
        const onResize = () => window.innerWidth >= 768 && setOpen(false);

        document.body.style.overflow = "hidden";

        closeButton.current?.focus();

        window.addEventListener("keydown", onKey);
        window.addEventListener("resize", onResize);

        return () => {
            document.body.style.overflow = "";

            window.removeEventListener("keydown", onKey);
            window.removeEventListener("resize", onResize);

            trigger?.focus({ preventScroll: true });
        };
    }, [open]);

    return (
        <header
            ref={header}
            className={`sticky top-0 z-40 flex items-center justify-between px-6 py-5 transition-colors duration-300 md:items-start md:px-12 md:py-7 lg:px-[max(6rem,calc((100%-1808px)/2))] print:static ${dark ? "bg-black text-white" : "bg-white text-black"}`}
        >
            <div className="animate-fade [animation-delay:0.1s]">
                <a
                    href="#home"
                    className="text-sm font-semibold tracking-[-0.02em]"
                >
                    {profile.name}
                </a>
            </div>
            <div className="animate-fade [animation-delay:0.3s]">
                <nav aria-label="Primary" className="hidden md:block">
                    <ul className="flex gap-5">
                        {nav.map((link) => (
                            <li key={link.href}>
                                <a href={link.href} className={navLink}>
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
                <button
                    ref={menuButton}
                    type="button"
                    onClick={() => setOpen(true)}
                    aria-expanded={open}
                    aria-haspopup="dialog"
                    className={`inline-flex items-center rounded-full px-4 py-2 text-sm font-medium tracking-[-0.01em] transition-colors duration-300 border md:hidden print:hidden ${dark ? "border-white/35 hover:bg-white hover:text-black" : "border-black/50 hover:bg-black hover:text-white"}`}
                >
                    Menu
                </button>
            </div>
            <AnimatePresence>
                {open && (
                    <motion.div
                        ref={dialog}
                        id="mobile-menu"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Menu"
                        className="fixed inset-0 z-50 flex flex-col overflow-y-auto overscroll-contain bg-black px-6 pt-5 pb-9 text-white"
                        initial={{ y: "-100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "-100%" }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold tracking-[-0.02em]">
                                {profile.name}
                            </span>
                            <button
                                ref={closeButton}
                                type="button"
                                onClick={() => setOpen(false)}
                                className="inline-flex items-center rounded-full px-4 py-2 text-sm font-medium tracking-[-0.01em] transition-colors duration-300 border border-white/35 hover:bg-white hover:text-black"
                            >
                                Close
                            </button>
                        </div>
                        <ul className="mt-18">
                            {[{ label: "Home", href: "#home" }, ...nav].map(
                                (link, i) => (
                                    <motion.li
                                        key={link.href}
                                        initial={{ opacity: 0, y: 24 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{
                                            duration: 0.6,
                                            delay: 0.2 + i * 0.05,
                                            ease: [0.16, 1, 0.3, 1],
                                        }}
                                    >
                                        <a
                                            href={link.href}
                                            onClick={() => setOpen(false)}
                                            className="group flex items-center justify-between border-b border-white/12 py-3.5 transition-all duration-300 hover:border-white/40 hover:pl-3"
                                        >
                                            <span className="font-display text-[44px] leading-[0.95] font-bold tracking-[-0.04em] uppercase transition-colors group-hover:text-accent">
                                                {link.label}
                                            </span>
                                        </a>
                                    </motion.li>
                                ),
                            )}
                        </ul>
                        <div className="space-y-2 mt-5">
                            <p className="text-sm text-white/80">
                                {socials.map((social, i) => (
                                    <Fragment key={social.label}>
                                        {i > 0 && (
                                            <span aria-hidden="true"> | </span>
                                        )}
                                        <a
                                            href={social.href}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="relative before:absolute before:inset-x-0 before:-inset-y-3 hover:text-accent"
                                        >
                                            {social.label}
                                        </a>
                                    </Fragment>
                                ))}
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
