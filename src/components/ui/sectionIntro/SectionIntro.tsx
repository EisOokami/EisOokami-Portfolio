import Reveal from "../reveal/Reveal";

interface SectionIntroProps {
    name?: string;
    text: string;
    tone: "dark" | "light";
}

export default function SectionIntro({
    name,
    text,
    tone,
}: Readonly<SectionIntroProps>) {
    return (
        <Reveal className="mt-5 flex flex-col gap-2.5 md:mt-2 md:grid md:grid-cols-[6.5rem_minmax(0,1fr)] md:gap-x-8 md:pl-50 lg:ml-auto lg:w-[min(740px,58vw)] lg:pl-0">
            {name && (
                <p
                    className={`text-xs tracking-[0.06em] uppercase ${tone === "dark" ? "text-white/55" : "text-black/70"}`}
                >
                    [ {name} ]
                </p>
            )}
            <p
                className={`text-base leading-[1.45] tracking-[-0.015em] md:col-start-2 md:max-w-82.5 ${name ? "" : "lg:col-span-full "}${tone === "dark" ? "text-white/80" : "text-black/70"}`}
            >
                {text}
            </p>
        </Reveal>
    );
}
