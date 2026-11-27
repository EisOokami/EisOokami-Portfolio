interface TagProps {
    children: string;
    tone: "dark" | "light";
}

export default function Tag({ children, tone }: Readonly<TagProps>) {
    return (
        <li
            className={`rounded-full border px-2.75 py-1.5 text-xs tracking-[-0.005em] ${tone === "dark" ? "border-white/35" : "border-black/35"}`}
        >
            {children}
        </li>
    );
}
