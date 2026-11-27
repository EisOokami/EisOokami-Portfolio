import FitText from "@/components/ui/fitText/FitText";
import MaskReveal from "@/components/ui/maskReveal/MaskReveal";
import { primaryContact, profile } from "@/lib/content";
import { pillPrimary } from "@/lib/ui";
import { cn } from "cn";

export default function Home() {
    return (
        <section
            id="home"
            className="px-6 md:px-12 lg:px-[max(6rem,calc((100%-1808px)/2))] pb-10 lg:pb-12 flex flex-col justify-center min-h-[85svh]"
        >
            <h1 className="pt-10 pb-5 md:pt-14 md:pb-3">
                <span className="sr-only">
                    {profile.name} - {profile.role}
                </span>
                <MaskReveal delay={0.35}>
                    <FitText className="font-display text-[calc(100cqi/5*var(--fit-scale,1))] leading-[0.86] font-bold tracking-tighter">
                        <span aria-hidden="true">
                            {profile.name.toUpperCase()}
                        </span>
                    </FitText>
                </MaskReveal>
            </h1>
            <div className="flex gap-7 animate-rise [animation-delay:0.7s] md:flex-row md:items-start md:justify-end w-full">
                <div className="order-first flex flex-col items-start gap-5 md:order-last md:max-w-90 lg:max-w-117.5">
                    <p className="text-lg leading-[1.28] tracking-[-0.02em] lg:text-[22px]">
                        {profile.intro}
                    </p>
                    <a
                        href={primaryContact.href}
                        target={
                            primaryContact.href.startsWith("http")
                                ? "_blank"
                                : undefined
                        }
                        rel="noreferrer"
                        className={cn(pillPrimary, "bg-accent hover:bg-black")}
                    >
                        {primaryContact.label}
                    </a>
                </div>
            </div>
        </section>
    );
}
