import FitText from "@/components/ui/fitText/FitText";
import Reveal from "@/components/ui/reveal/Reveal";
import { profile } from "@/lib/content";
import { AtIcon } from "@phosphor-icons/react/dist/ssr";

export default function Contact() {
    return (
        <section
            id="contact"
            className="px-6 md:px-12 lg:px-[max(6rem,calc((100%-1808px)/2))] relative isolate flex flex-col items-center gap-4 pt-10 md:gap-4.5"
        >
            <span className="pointer-events-none absolute -top-20 left-1/2 -z-10 aspect-square w-[95%] -translate-x-1/2 rounded-full bg-linear-to-b from-accent/10 to-accent/0 md:w-[55%] print:hidden" />
            <Reveal>
                <p className="text-center text-sm font-medium tracking-[-0.015em] text-balance md:text-base">
                    Hiring for a frontend or{" "}
                    <span className="whitespace-nowrap">full-stack</span> role?
                    I&apos;d like to hear about it.
                </p>
            </Reveal>
            <Reveal className="w-full" y={40}>
                <h2>
                    <span className="sr-only">Get in touch</span>
                    <FitText className="font-display text-[calc(100cqi/3.375*var(--fit-scale,1))] leading-[0.86] font-bold tracking-tighter md:text-[calc(100cqi/6.316*var(--fit-scale,1))]">
                        <span
                            aria-hidden="true"
                            className="flex flex-col items-center md:flex-row"
                        >
                            <span>
                                GET IN
                                <span className="hidden md:inline">&nbsp;</span>
                            </span>
                            <span className="flex items-center">
                                T
                                {profile.email ? (
                                    <a
                                        href={`mailto:${profile.email}`}
                                        tabIndex={-1}
                                        className="group mx-[0.03em] grid size-[0.75em] place-items-center rounded-full bg-accent transition-colors duration-300 hover:bg-black print:[print-color-adjust:exact]"
                                    >
                                        <span className="opacity-0 transition-opacity duration-300 group-hover:opacity-100 text-white">
                                            <AtIcon size={100} />
                                        </span>
                                    </a>
                                ) : (
                                    <span className="mx-[0.03em] size-[0.75em] rounded-full bg-accent print:[print-color-adjust:exact]" />
                                )}
                                UCH
                            </span>
                        </span>
                    </FitText>
                </h2>
            </Reveal>
        </section>
    );
}
