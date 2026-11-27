import Reveal from "@/components/ui/reveal/Reveal";
import SectionIntro from "@/components/ui/sectionIntro/SectionIntro";
import Tag from "@/components/ui/tag/Tag";
import { projects } from "@/lib/content";
import { LinkIcon, MonitorIcon } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";

export default function Projects() {
    return (
        <section id="projects" className="scroll-mt-6">
            <Reveal>
                <h2 className="font-display text-[40px] leading-[0.95] font-bold tracking-[-0.04em] uppercase md:text-[52px] lg:text-[64px]">
                    Selected works<span aria-hidden="true"> /</span>
                </h2>
            </Reveal>
            <SectionIntro
                tone="dark"
                name="Projects"
                text="Three full-stack applications I built end to end, each with its source code on GitHub."
            />
            <div className="mt-10 flex flex-col gap-14 md:mt-14 md:gap-16">
                {projects.map((project) => (
                    <Reveal
                        key={project.title}
                        className="flex flex-col gap-1 md:gap-2 lg:flex-row lg:gap-0"
                    >
                        <p
                            aria-hidden="true"
                            className="font-display text-[76px] leading-none font-light tracking-[-0.04em] text-white/42 md:text-[104px] lg:flex-1 lg:text-[clamp(110px,10.4vw,150px)]"
                        >
                            {project.index}
                        </p>
                        <article className="lg:w-[min(740px,58vw)]">
                            <a
                                href={project.repo}
                                target="_blank"
                                rel="noreferrer"
                                tabIndex={-1}
                                aria-hidden="true"
                                className="group relative block aspect-740/500 overflow-hidden rounded border border-white/10 bg-white/4 transition-colors duration-500 hover:border-white/26"
                            >
                                <span className="absolute top-[-32%] left-[-16%] h-[84%] w-[70%] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--color-accent)_16%,transparent),transparent)] transition-all duration-500 group-hover:top-[-24%] group-hover:left-[-8%] group-hover:bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--color-accent)_30%,transparent),transparent)]" />
                                <span className="absolute inset-0 grid place-items-center pt-[2%]">
                                    <span
                                        className={`block w-[94%] md:w-[88%] shadow-[0_24px_48px_rgba(0,0,0,0.6)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-[-3.6%]`}
                                    >
                                        {project.image ? (
                                            <Image
                                                src={project.image.src}
                                                alt={project.image.alt}
                                                sizes="(min-width: 1024px) 650px, 88vw"
                                                className="h-auto w-full rounded"
                                            />
                                        ) : (
                                            <span className="flex aspect-[1.48] w-full flex-col justify-center rounded border border-white/14 bg-black px-[7%] py-3 md:py-4">
                                                <span className="text-xs tracking-[0.06em] text-white/55 uppercase">
                                                    Architecture
                                                </span>
                                                <span className="mt-3 block divide-y divide-white/10 border-y border-white/10">
                                                    {project.architecture?.map(
                                                        ([layer, tech]) => (
                                                            <span
                                                                key={layer}
                                                                className="flex items-baseline justify-between gap-4 py-1.5 md:py-2.5"
                                                            >
                                                                <span className="text-sm text-white/55">
                                                                    {layer}
                                                                </span>
                                                                <span className="text-right text-sm tracking-[-0.015em] text-white/80 md:text-base">
                                                                    {tech}
                                                                </span>
                                                            </span>
                                                        ),
                                                    )}
                                                </span>
                                            </span>
                                        )}
                                    </span>
                                </span>
                            </a>
                            <p className="mt-3 text-sm text-white/55">
                                {project.category} |{" "}
                                <span className="whitespace-nowrap">
                                    {project.period}
                                </span>
                            </p>
                            <div className="mt-2.5 flex flex-col gap-2.5 md:mt-3 md:flex-row md:items-center md:justify-between md:gap-3">
                                <h3 className="text-xl font-medium tracking-[-0.02em] lg:text-[22px]">
                                    {project.title}
                                </h3>
                                <ul className="flex flex-wrap gap-1.5">
                                    {project.tags.map((tag) => (
                                        <Tag key={tag} tone="dark">
                                            {tag}
                                        </Tag>
                                    ))}
                                </ul>
                            </div>
                            <p className="mt-3 flex gap-6 text-base tracking-[-0.015em] text-white/80">
                                <a
                                    href={project.repo}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="relative items-center inline-flex gap-1.5 before:absolute before:inset-x-0 before:-inset-y-3 transition-colors hover:text-accent"
                                >
                                    <LinkIcon size={16} />
                                    Source code
                                    <span className="sr-only">
                                        {" "}
                                        for {project.title}
                                    </span>
                                </a>
                                {project.live && (
                                    <a
                                        href={project.live}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="relative items-center inline-flex gap-1.5 text-accent transition-colors before:absolute before:inset-x-0 before:-inset-y-3 hover:text-white print:text-inherit"
                                    >
                                        <MonitorIcon size={16} />
                                        Live demo
                                        <span className="sr-only">
                                            {" "}
                                            of {project.title}
                                        </span>
                                    </a>
                                )}
                            </p>
                            <p className="mt-4 max-w-130 text-base leading-[1.45] tracking-[-0.015em] text-white/80">
                                {project.description}
                            </p>
                        </article>
                    </Reveal>
                ))}
            </div>
        </section>
    );
}
