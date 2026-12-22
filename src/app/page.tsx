import Header from "@/components/ui/header/Header";
import Home from "@/components/layout/home/Home";
import Projects from "@/components/layout/projects/Projects";
import Experience from "@/components/layout/experience/Experience";
import Services from "@/components/layout/services/Services";
import About from "@/components/layout/about/About";
import Skills from "@/components/layout/skills/Skills";
import Contact from "@/components/layout/contact/Contact";
import Footer from "@/components/ui/footer/Footer";

export default function Page() {
    return (
        <>
            <Header />
            <Home />
            <div className="overflow-clip">
                <main>
                    <div className="px-6 md:px-12 lg:px-[max(6rem,calc((100%-1808px)/2))] rounded-[20px] bg-black pt-16 print:[--color-black:#fff] print:[--color-white:#000] pb-24 text-white md:rounded-[28px] md:pt-20 lg:pt-24 lg:pb-36">
                        <Projects />
                        <Experience />
                        <Services />
                        <About />
                    </div>
                    <Skills />
                    <Contact />
                </main>
                <Footer />
            </div>
        </>
    );
}
