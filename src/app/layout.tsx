import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";
import MotionProvider from "@/components/ui/motionProvider/MotionProvider";
import { profile } from "@/lib/content";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const interTight = Inter_Tight({
    variable: "--font-inter-tight",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: `${profile.name} Portfolio`,
    description: `Portfolio of ${profile.name}, a frontend & full-stack developer building modern, accessible and reliable web applications with Next.js, TypeScript and Node.js.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="en"
            className={`${inter.variable} ${interTight.variable} antialiased`}
        >
            <body className="overflow-x-clip font-sans">
                <MotionProvider>{children}</MotionProvider>
            </body>
        </html>
    );
}
