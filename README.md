# Developer Portfolio

Personal portfolio site for **Krishna Mahajan**, a MERN stack developer building
production-ready web apps with React, Node.js, Express, MongoDB, and
Python/FastAPI for AI features.

It is a fast, static single-page app built with React, Vite, TypeScript, and
Tailwind CSS — no backend required.

## Features

- Responsive one-page layout: hero, selected work, experience, services, about,
  and contact.
- Detailed case-study modals with architecture diagrams and project media.
- Command palette for quick navigation (`Ctrl`/`Cmd` + `K`).
- Light/dark theme with the choice persisted in `localStorage`, applied before
  first paint to avoid flashing.
- Contact form that opens the visitor's email client via a pre-filled `mailto:`
  link (no server or third-party form service).
- Copy-email button with toast feedback and downloadable resume.
- Accessibility touches: skip link, focus states, ARIA labels, and reduced-motion
  aware styling.
- SEO metadata, Open Graph/Twitter cards, and JSON-LD structured data.
- Hardened security headers via `public/_headers`, plus CI and Dependabot.

## Tech Stack

| Area      | Tools                                                        |
| --------- | ------------------------------------------------------------ |
| Framework | React 18, TypeScript                                         |
| Build     | Vite 6                                                       |
| Styling   | Tailwind CSS, PostCSS, Autoprefixer                          |
| Icons     | lucide-react                                                 |
| Fonts     | Self-hosted via `@fontsource`                                |
| Quality   | ESLint, `tsc`, GitHub Actions                                |
| Hosting   | Netlify (config included; static host agnostic)              |

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm

### Install and run

```bash
npm install
npm run dev
```

Vite prints a local URL (usually http://localhost:5173).

### Scripts

| Command           | Description                              |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Start the Vite dev server with HMR       |
| `npm run build`   | Type-check and build to `dist/`          |
| `npm run preview` | Preview the production build locally     |
| `npm run lint`    | Run ESLint with zero warnings allowed    |

## Project Structure

```text
.
├── public/               # Static assets copied to dist (resume, images, _headers)
│   └── theme-init.js     # Applies the saved theme before first paint
├── src/
│   ├── components/       # UI sections and shared components
│   ├── data/             # portfolio.ts — the single source of truth for content
│   ├── hooks/            # useTheme, useToast, useActiveSection
│   ├── lib/              # motion helpers
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── .github/              # CI workflow and Dependabot config
├── netlify.toml          # Build command, publish dir, Node version
└── vite.config.ts
```

## Customizing Content

Almost all copy and data live in [`src/data/portfolio.ts`](src/data/portfolio.ts):
profile, socials, projects, case studies, experience, services, certifications,
achievements, and testimonials. Edit that file to update the site without
touching layout components.

- Contact email: `profile.email` (used by the `mailto:` form and copy button).
- Resume: replace `public/resume.pdf`.
- Social links and project URLs: `profile` / `projects` in the data file.
- Theme persistence key: `portfolio-theme-v2` (see `public/theme-init.js` and
  `src/hooks/useTheme.ts`).

## Deployment

### Netlify

The repo is set up for Git-based deployment on Netlify:

1. Netlify → **Add new site → Import an existing project → GitHub**.
2. Select this repository. `netlify.toml` supplies the build command
   (`npm run build`), publish directory (`dist`), and Node version (20).
3. Deploy.

`public/_headers` is copied into the build output, so Netlify applies the
security and caching headers automatically — including for drag-and-drop
uploads of the `dist/` folder.

### Other static hosts

`vite.config.ts` uses a relative `base: './'`, so the build is portable to any
static host (Vercel, GitHub Pages, Cloudflare Pages, etc.). If a host does not
read `_headers`, configure the equivalent headers there:

- `Content-Security-Policy`
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy`
- `Strict-Transport-Security`

See [`public/_headers`](public/_headers) for the exact values.

## Continuous Integration

- `.github/workflows/ci.yml` runs `npm ci`, `npm audit --audit-level=high`,
  `npm run lint`, and `npm run build` on pushes and pull requests.
- `.github/dependabot.yml` checks for npm and GitHub Actions updates weekly.

## Contact

- Email: krishna.mahajan@somaiya.edu
- GitHub: [@KiloVMike](https://github.com/KiloVMike)
- LinkedIn: [Krishna Mahajan](https://www.linkedin.com/in/krishna-mahajan-7536612a9/)
