<p align="center">
    <img src="public/logo.svg" alt="EisOokami logo" width="96" />
</p>

<h1 align="center">EisOokami Portfolio</h1>

<h3 align="center">A personal portfolio of a frontend & full-stack developer: projects, services, skills and contacts on one page.</h3>

<p align="center">
    <a href="https://github.com/EisOokami/EisOokami-Portfolio/stargazers"><img alt="Stars" src="https://img.shields.io/github/stars/EisOokami/EisOokami-Portfolio?style=social" /></a>
    <a href="https://github.com/EisOokami/EisOokami-Portfolio/commits"><img alt="Last commit" src="https://img.shields.io/github/last-commit/EisOokami/EisOokami-Portfolio" /></a>
    <a href="./LICENSE"><img alt="License" src="https://img.shields.io/badge/license-MIT-brightgreen" /></a>
    <a href="https://github.com/EisOokami"><img alt="Made by EisOokami" src="https://img.shields.io/badge/made%20by-EisOokami-ff69b4" /></a>
</p>

<h4 align="center">🚧 Status: in active development 🚧</h4>

<p align="center">
    <a href="#about">About</a> •
    <a href="#features">Features</a> •
    <a href="#layout">Layout</a> •
    <a href="#started">Getting Started</a> •
    <a href="#content">Editing Content</a> •
    <a href="#tech">Tech Stack</a> •
    <a href="#contribute">Contribute</a> •
    <a href="#author">Author</a> •
    <a href="#license">License</a>
</p>

<h2 id="about">📖 About</h2>

**EisOokami Portfolio** is a single-page site that presents my work as a frontend & full-stack developer: selected projects with screenshots, live demos and source code, what I do, a short bio, my skills and the ways to reach me.

The project structure:

| Folder / file           | What it is                                                                                       |
| ----------------------- | ------------------------------------------------------------------------------------------------ |
| `src/app/`              | Next.js App Router: root layout, fonts, metadata, global styles and the page itself              |
| `src/components/layout/` | Page sections: `Home`, `Projects`, `Services`, `About`, `Skills`, `Contact`                     |
| `src/components/ui/`    | Reusable pieces: header, footer, reveal and mask animations, fit-to-width text, tags, section intros |
| `src/lib/content.ts`    | All site content in one place: profile, socials, navigation, services, projects and skills      |
| `public/`               | Logo and project screenshots                                                                     |

<h2 id="features">✨ Features</h2>

- **One page, six sections**: hero, projects, services, about, skills and contact, with anchor navigation in a sticky header
- **Content-driven**: every text, link and project lives in [`src/lib/content.ts`](./src/lib/content.ts), no component edits needed
- **Projects showcase**: screenshot, category, period, description, tech tags and links to the repository and live demo
- **Motion**: scroll reveals and mask animations with [Framer Motion](https://motion.dev/) (`LazyMotion` keeps the bundle small)
- **Accessible**: animations respect `prefers-reduced-motion`, semantic markup and keyboard-friendly links
- **Responsive**: layout tuned for phones, tablets and wide screens, with headings that scale to fit their container
- **Print-friendly**: print styles swap colors and hide decorative elements, so the page works as a printable CV

<h2 id="layout">🎨 Layout</h2>

<p align="center">
    <img src="public/portfolio.png" alt="EisOokami Portfolio" width="900" />
</p>

<h2 id="started">🚀 Getting Started</h2>

<h3>Prerequisites</h3>

- [Git](https://git-scm.com)
- [Node.js](https://nodejs.org/) 20.9 or newer with npm

<h3>Cloning</h3>

```bash
git clone https://github.com/EisOokami/EisOokami-Portfolio.git
cd EisOokami-Portfolio
```

<h3>Starting locally</h3>

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The site needs no environment variables.

<h3>Deployment</h3>

The site is a regular Next.js app and deploys to [Vercel](https://vercel.com/) without extra configuration (`.vercelignore` is included). On any other host run `npm run build` and `npm start`.

<h3>Useful scripts</h3>

| Command         | What it does                      |
| --------------- | --------------------------------- |
| `npm run dev`   | Start Next.js in development mode |
| `npm run build` | Production build                  |
| `npm start`     | Run the production server         |
| `npm run lint`  | Run ESLint                        |

<h2 id="content">📝 Editing Content</h2>

Everything shown on the page comes from [`src/lib/content.ts`](./src/lib/content.ts):

| Export           | What it controls                                                                    |
| ---------------- | ----------------------------------------------------------------------------------- |
| `profile`        | Name, role, intro, bio, education, languages, location and contact links            |
| `socials`        | Links in the contact section and footer (empty values are hidden)                   |
| `primaryContact` | Main call-to-action: email, then LinkedIn, then GitHub, whichever is set first      |
| `nav`            | Header navigation anchors                                                           |
| `services`       | Cards in the "What I do" section                                                    |
| `projects`       | Project cards: title, category, description, period, screenshot, tags, repo and demo |
| `skills`         | Skill groups and their items                                                        |

To add a project, put its screenshot in `public/`, import it at the top of `content.ts` and add an entry to `projects`. The page title and description are generated from `profile` in [`src/app/layout.tsx`](./src/app/layout.tsx).

<h2 id="tech">💻 Tech Stack</h2>

#### **Frontend** ([Next.js 16](https://nextjs.org/) + [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/))

- **[Tailwind CSS 4](https://tailwindcss.com/)** for styling
- **[Framer Motion](https://motion.dev/)** for animations
- **[Phosphor Icons](https://phosphoricons.com/)** for icons
- **[next/font](https://nextjs.org/docs/app/getting-started/fonts)** with **[Inter](https://rsms.me/inter/)** and **Inter Tight**
- **[ESLint](https://eslint.org/)** and **[Prettier](https://prettier.io/)** for code quality

> See [package.json](./package.json)

#### **Infrastructure**

- **[Vercel](https://vercel.com/)** for hosting

<h2 id="contribute">📫 Contribute</h2>

This is a personal portfolio, but bug reports and suggestions are welcome.

1. Fork the project and clone your fork
2. Create a branch: `git checkout -b fix/your-fix`
3. Commit your changes following [Conventional Commits](https://www.conventionalcommits.org/) (`feat: ...`, `fix: ...`)
4. Push the branch: `git push origin fix/your-fix`
5. Open a Pull Request that explains the problem, and add screenshots for visual changes

<h3>Documentation that might help</h3>

[📝 How to create a Pull Request](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request)

[💾 Commit pattern](https://gist.github.com/joshbuchea/6f47e86d2510bce28f8e7f42ae84c716)

<h2 id="author">👤 Author</h2>

<table>
    <tr>
        <td align="center">
            <a href="https://github.com/EisOokami">
                <img src="https://github.com/EisOokami.png" width="100" alt="EisOokami" /><br />
                <sub><b>EisOokami</b></sub>
            </a>
        </td>
    </tr>
</table>

<h2 id="license">📝 License</h2>

This project is distributed under the [MIT License](./LICENSE).
