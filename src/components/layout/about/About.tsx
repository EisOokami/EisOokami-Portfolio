import Reveal from "@/components/ui/reveal/Reveal";
import { profile } from "@/lib/content";

export default function About() {
    return (
        <section id="about" className="mt-30 scroll-mt-6 md:mt-40 lg:mt-50">
            <Reveal>
                <h2 className="font-display text-[40px] leading-[0.95] font-bold tracking-[-0.04em] uppercase md:text-[52px] lg:text-[64px]">
                    A little bit
                    <br />
                    about me<span aria-hidden="true"> /</span>
                </h2>
            </Reveal>
            <Reveal className="mt-5 flex flex-col gap-2.5 md:mt-2 md:grid md:grid-cols-[6.5rem_minmax(0,1fr)] md:gap-x-8 md:pl-50 lg:ml-auto lg:w-[min(740px,58vw)] lg:pl-0">
                <p className="text-xs tracking-[0.06em] uppercase text-white/55">
                    [ About ]
                </p>
                <div className="md:max-w-130">
                    <p className="text-lg leading-[1.45] tracking-[-0.015em] text-white/80 lg:text-xl lg:leading-[1.4]">
                        {profile.about}
                    </p>
                    <dl className="mt-8 grid gap-5 border-t border-white/14 pt-5 sm:grid-cols-2 sm:gap-x-6">
                        {[
                            ["Looking for", profile.seeking],
                            ["Education", profile.education],
                            ["Based", profile.city],
                            ["Languages", profile.languages],
                        ]
                            .filter(([, value]) => value)
                            .map(([term, value]) => (
                                <div key={term}>
                                    <dt className="text-xs tracking-[0.06em] uppercase text-white/55">
                                        {term}
                                    </dt>
                                    <dd className="mt-1.5 text-base leading-[1.45] tracking-[-0.015em] text-balance text-white/80">
                                        {value}
                                    </dd>
                                </div>
                            ))}
                    </dl>
                </div>
            </Reveal>
        </section>
    );
}
