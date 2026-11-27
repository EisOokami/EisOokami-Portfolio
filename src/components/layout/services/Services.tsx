import Reveal from "@/components/ui/reveal/Reveal";
import SectionIntro from "@/components/ui/sectionIntro/SectionIntro";
import { services } from "@/lib/content";

export default function Services() {
    return (
        <section id="services" className="mt-30 scroll-mt-6 md:mt-40 lg:mt-55">
            <Reveal>
                <h2 className="font-display text-[40px] leading-[0.95] font-bold tracking-[-0.04em] uppercase md:text-[52px] lg:text-[64px]">
                    What I do<span aria-hidden="true"> /</span>
                </h2>
            </Reveal>
            <SectionIntro
                tone="dark"
                text="I build web applications end to end - from clean, accessible interfaces to the APIs and databases behind them."
            />
            <div className="mt-10 flex flex-col gap-10 md:mt-14 md:gap-12">
                {services.map((service) => (
                    <Reveal
                        key={service.title}
                        className="flex flex-col gap-3 border-t border-white/14 pt-4.5 md:flex-row md:gap-0"
                    >
                        <h3 className="text-xl font-medium tracking-[-0.02em] md:w-84 md:shrink-0 lg:w-auto lg:flex-1 lg:text-[22px]">
                            {service.title}
                        </h3>
                        <div className="md:flex-1 lg:w-[min(740px,58vw)] lg:flex-none">
                            <p className="text-base leading-[1.45] tracking-[-0.015em] text-white/80 md:max-w-130">
                                {service.text}
                            </p>
                        </div>
                    </Reveal>
                ))}
            </div>
        </section>
    );
}
