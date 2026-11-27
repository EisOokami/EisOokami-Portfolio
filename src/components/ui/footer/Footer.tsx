import { nav, profile, socials } from "@/lib/content";
import { navLink } from "@/lib/ui";
import { ArrowUpIcon } from "@phosphor-icons/react/dist/ssr";

export default function Footer() {
    return (
        <footer className="px-6 md:px-12 lg:px-[max(6rem,calc((100%-1808px)/2))] relative flex flex-col gap-10 pt-18 pb-7 md:gap-14 md:pt-24 md:pb-9">
            <div className="grid gap-7 md:grid-cols-3 md:gap-6 lg:grid-cols-[minmax(0,2.2fr)_minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-0">
                <nav aria-label="Footer" className="lg:pr-8">
                    <p className="border-b border-black/20 pb-2.5 text-xs tracking-[0.06em] uppercase font-semibold">
                        Navigation
                    </p>
                    <ul className="mt-3 flex flex-col gap-3 text-sm md:gap-1.5 max-md:[&_a]:py-1.5 text-black/70 md:mt-4">
                        {[{ label: "Home", href: "#home" }, ...nav].map(
                            (link) => (
                                <li key={link.href}>
                                    <a href={link.href} className={navLink}>
                                        {link.label}
                                    </a>
                                </li>
                            ),
                        )}
                    </ul>
                </nav>
                <div className="lg:pr-8">
                    <p className="border-b border-black/20 pb-2.5 text-xs tracking-[0.06em] uppercase font-semibold">
                        Socials
                    </p>
                    <ul className="mt-3 flex flex-col gap-3 text-sm md:gap-1.5 max-md:[&_a]:py-1.5 text-black/70 md:mt-4">
                        {socials.map((social) => (
                            <li key={social.label}>
                                <a
                                    href={social.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    className={navLink}
                                >
                                    {social.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            <div className="flex items-end justify-between gap-6 md:grid md:grid-cols-3 lg:grid-cols-[minmax(0,2.2fr)_minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-0">
                <p className="font-display text-[40px] leading-[0.95] font-bold tracking-[-0.04em]">
                    © 2026
                    <br />
                    {profile.name.toUpperCase()}
                </p>
                <p className="text-xs tracking-[0.06em] uppercase hidden leading-normal md:block">
                    {profile.city && (
                        <>
                            <span className="font-semibold">Location</span>
                            <br />
                            <span className="text-black/70">
                                {profile.city}
                            </span>
                        </>
                    )}
                </p>
                <a
                    href="#home"
                    aria-label="Back to top"
                    className="group grid size-11 print:hidden shrink-0 place-items-center justify-self-end rounded-full bg-accent text-white transition-colors duration-300 hover:bg-black"
                >
                    <ArrowUpIcon size={20} />
                </a>
            </div>
        </footer>
    );
}
