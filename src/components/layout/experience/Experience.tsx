import Reveal from "@/components/ui/reveal/Reveal";
import SectionIntro from "@/components/ui/sectionIntro/SectionIntro";
import Tag from "@/components/ui/tag/Tag";
import { experience } from "@/lib/content";

export default function Experience() {
    return (
        <section
            id="experience"
            className="mt-30 scroll-mt-6 md:mt-40 lg:mt-55"
        >
            <Reveal>
                <h2 className="font-display text-[40px] leading-[0.95] font-bold tracking-[-0.04em] uppercase md:text-[52px] lg:text-[64px]">
                    Work experience<span aria-hidden="true"> /</span>
                </h2>
            </Reveal>
            <SectionIntro
                tone="dark"
                name="Experience"
                text="Hands-on internship experience building frontend interfaces, REST APIs, and relational databases with on-site engineering teams."
            />
            <div className="mt-10 flex flex-col gap-10 md:mt-14 md:gap-12">
                {experience.map((item) => (
                    <Reveal key={`${item.company}-${item.period}`}>
                        <article className="grid grid-cols-1 border-t border-white/14 pt-5 lg:grid-cols-[minmax(0,1fr)_min(740px,58vw)] lg:gap-x-12 lg:pt-6">
                            <div className="flex flex-col lg:gap-1.5">
                                <div className="flex items-center justify-between gap-4">
                                    <p className="text-xs font-semibold tracking-[0.06em] text-accent">
                                        {item.index}
                                    </p>
                                    <p className="text-[13px] tracking-[-0.01em] whitespace-nowrap text-white/55 lg:hidden">
                                        {item.period}
                                    </p>
                                </div>
                                <h3 className="mt-3.5 text-xl leading-tight font-medium tracking-[-0.02em] lg:hidden">
                                    {item.role}
                                </h3>
                                <p className="mt-1 text-sm leading-[1.4] tracking-[-0.01em] text-white/55 lg:mt-0 lg:text-[22px] lg:leading-tight lg:font-medium lg:tracking-[-0.02em] lg:text-white">
                                    {item.company}
                                    <span className="lg:hidden">
                                        {" "}
                                        - {item.location}
                                    </span>
                                </p>
                                <p className="hidden text-sm leading-[1.4] tracking-[-0.01em] text-white/55 lg:block">
                                    {item.location}
                                </p>
                            </div>
                            <div className="mt-3.5 flex flex-col gap-3.5 lg:mt-0 lg:gap-4">
                                <div className="hidden items-baseline justify-between gap-4 lg:flex">
                                    <h3 className="text-[22px] leading-tight font-medium tracking-[-0.02em]">
                                        {item.role}
                                    </h3>
                                    <p className="text-sm leading-[1.4] tracking-[-0.01em] whitespace-nowrap text-white/55">
                                        {item.period}
                                    </p>
                                </div>
                                <ul className="flex max-w-145 flex-col gap-2.5">
                                    {item.highlights.map((highlight) => (
                                        <li
                                            key={highlight}
                                            className="flex items-start gap-3 text-base leading-[1.45] tracking-[-0.015em] text-white/80"
                                        >
                                            <span
                                                aria-hidden="true"
                                                className="mt-2.5 size-1 shrink-0 rounded-full bg-white/55"
                                            />
                                            <span>{highlight}</span>
                                        </li>
                                    ))}
                                </ul>
                                <ul className="flex max-w-145 flex-wrap gap-1.5 pt-0.5 lg:pt-1">
                                    {item.tags.map((tag) => (
                                        <Tag key={tag} tone="dark">
                                            {tag}
                                        </Tag>
                                    ))}
                                </ul>
                            </div>
                        </article>
                    </Reveal>
                ))}
            </div>
        </section>
    );
}
