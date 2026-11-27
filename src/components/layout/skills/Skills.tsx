import Reveal from "@/components/ui/reveal/Reveal";
import SectionIntro from "@/components/ui/sectionIntro/SectionIntro";
import Tag from "@/components/ui/tag/Tag";
import { skills } from "@/lib/content";

export default function Skills() {
    return (
        <section
            id="skills"
            className="px-6 md:px-12 lg:px-[max(6rem,calc((100%-1808px)/2))] pt-22 pb-24 md:pt-30 md:pb-35"
        >
            <Reveal>
                <h2 className="font-display text-[40px] leading-[0.95] font-bold tracking-[-0.04em] uppercase md:text-[52px] lg:text-[64px]">
                    My technical
                    <br />
                    toolkit<span aria-hidden="true"> /</span>
                </h2>
            </Reveal>
            <SectionIntro
                tone="light"
                name="Skills"
                text="The technologies I use to design, build and ship web applications."
            />
            <div className="mt-10 grid gap-3 md:mt-14 md:grid-cols-2 md:gap-4 lg:max-w-225">
                {skills.map((skill, i) => (
                    <Reveal key={skill.group} delay={(i % 2) * 0.1}>
                        <div className="h-full rounded border border-black/14 p-5 md:p-7">
                            <div className="flex justify-between">
                                <h3 className="text-lg font-medium tracking-[-0.02em] md:text-xl">
                                    {skill.group}
                                </h3>
                            </div>
                            <ul className="mt-5 flex flex-wrap gap-1.5">
                                {skill.items.map((item) => (
                                    <Tag key={item} tone="light">
                                        {item}
                                    </Tag>
                                ))}
                            </ul>
                        </div>
                    </Reveal>
                ))}
            </div>
        </section>
    );
}
