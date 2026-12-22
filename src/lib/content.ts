import type { StaticImageData } from "next/image";
import kanbanchikShot from "../../public/preview-kanban-light.png";
import sliwkaShot from "../../public/e-commercesliwka.png";
import travelMapShot from "../../public/map-page1.webp";

export const profile = {
    name: "EisOokami",
    role: "Frontend & Full-Stack Developer",
    intro: "A frontend & full-stack developer building modern, accessible and reliable web applications with thoughtful interfaces.",
    about: "Lorem ipsum dolor sit amet consectetur adipiscing elit dolore cupidatat. Accusamus proident lorem veniam laborum est incididunt mollit nostrud.",
    seeking: "Full-time role or internship",
    education: "",
    languages: "",
    github: "https://github.com/EisOokami",
    email: "",
    linkedin: "",
    city: "",
};

export const socials = [
    { label: "Email", href: profile.email && `mailto:${profile.email}` },
    { label: "GitHub", href: profile.github },
    { label: "LinkedIn", href: profile.linkedin },
].filter((social) => social.href);

export const primaryContact = profile.email
    ? { label: "Send me an email", href: `mailto:${profile.email}` }
    : profile.linkedin
      ? { label: "Connect on LinkedIn", href: profile.linkedin }
      : { label: "See my work on GitHub", href: profile.github };

export const nav = [
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "What I do", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
];

export const services = [
    {
        title: "Frontend Development",
        text: "I build responsive, accessible interfaces in React and Next.js, with TypeScript keeping them maintainable as they grow.",
    },
    {
        title: "Backend & APIs",
        text: "I write the REST APIs behind them in Node.js and Express, with authentication, validation, rate limiting and logging built in.",
    },
    {
        title: "Databases & Workflow",
        text: "I model relational data in SQL and ship with Git and Docker Compose, from a Figma design to a deployed build.",
    },
];

export const projects: {
    index: string;
    title: string;
    category: string;
    description: string;
    image: { src: StaticImageData; alt: string };
    tags: string[];
    repo: string;
    live?: string;
}[] = [
    {
        index: "01.",
        title: "Kanbanchik",
        category: "Project Management / Kanban Application",
        description:
            "A Kanban workspace that keeps boards, tasks, deadlines and reporting in one place, with custom columns, team invites and drag-and-drop. I built the Next.js app and its Express REST API on MariaDB, including Google sign-in, two-factor authentication and a Gemini-powered assistant.",
        image: {
            src: kanbanchikShot,
            alt: "Kanbanchik board",
        },
        tags: [
            "Next.js",
            "TypeScript",
            "Express.js",
            "MariaDB",
            "Tailwind CSS",
        ],
        repo: "https://github.com/EisOokami/KanbanchikKanbanBoard",
    },
    {
        index: "02.",
        title: "Sliwka",
        category: "E-commerce / Web Application",
        description:
            "An electronics store where customers compare product variants, keep a wishlist and pay through Stripe Checkout, while staff run products, orders and coupons from a separate admin panel. I built the Next.js storefront and admin and the Express REST API on PostgreSQL, with roles, permissions and an audit log.",
        image: {
            src: sliwkaShot,
            alt: "Sliwka storefront",
        },
        tags: ["Next.js", "TypeScript", "Express.js", "PostgreSQL", "Stripe"],
        repo: "https://github.com/EisOokami/E-CommerceSliwka",
    },
    {
        index: "03.",
        title: "Interactive Travel Map",
        category: "Maps / Interactive Application",
        description:
            "Find places worth visiting on a Leaflet map, save favorites and turn them into a multi-day trip with a driving, cycling or walking route for each day; stops reorder by drag or by keyboard. I built the Next.js app and its Express REST API on MySQL/MariaDB, plus an AI assistant that suggests a better order for the day.",
        image: {
            src: travelMapShot,
            alt: "Interactive Travel Map",
        },
        tags: ["Next.js", "React", "TypeScript", "Leaflet", "Express.js"],
        repo: "https://github.com/EisOokami/InteractiveTravelMap",
    },
];

export const experience: {
    index: string;
    company: string;
    location: string;
    role: string;
    period: string;
    highlights: string[];
    tags: string[];
}[] = [
    {
        index: "01.",
        company: "Lorem ipsum",
        location: "Lorem ipsum",
        role: "Lorem ipsum",
        period: "",
        highlights: [
            "Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis.",
            "Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere.",
        ],
        tags: [""],
    },
    {
        index: "02.",
        company: "Lorem ipsum",
        location: "Lorem ipsum",
        role: "Lorem ipsum",
        period: "",
        highlights: [
            "Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis.",
            "Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere.",
        ],
        tags: [""],
    },
];

export const skills = [
    {
        group: "Frontend",
        items: [
            "Next.js",
            "React",
            "TypeScript",
            "JavaScript",
            "Tailwind CSS",
            "CSS3",
            "HTML5",
        ],
    },
    { group: "Backend", items: ["Node.js", "Express.js", "PHP"] },
    {
        group: "Databases",
        items: ["SQL", "MariaDB", "MySQL", "PostgreSQL", "Oracle Database"],
    },
    {
        group: "Other",
        items: [
            "Python",
            "Java",
            "Git",
            "Github",
            "Docker",
            "Adobe Photoshop",
            "Adobe Illustrator",
        ],
    },
];
