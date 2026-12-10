# Developer Portfolio Website — AI Agent Build Specification

## 1. Objective
Build a complete, responsive, production-ready developer portfolio website from scratch based on this specification. The site must be fast, accessible, modern, and ready for immediate deployment (e.g., Vercel, Netlify, or GitHub Pages) with zero broken links, placeholder bloat, or unfinished components.

---

## 2. Recommended Tech Stack & Architecture
Use the following stack unless overridden by existing repository files:
- **Framework:** Next.js (App Router) with TypeScript **or** React + Vite + TypeScript (prefer static-export friendly setup).
- **Styling:** Tailwind CSS with clean CSS variables for theming (`--bg`, `--surface`, `--text`, `--muted`, `--accent`, `--border`).
- **Icons:** `lucide-react`
- **Animations:** Subtle CSS transitions or lightweight `framer-motion` (respect `prefers-reduced-motion`).
- **Data Layer:** Store all personal details, projects, experience, and skills in a single centralized config file (`src/data/portfolio.ts`) so the user can edit content in one place without touching UI components.

---

## 3. Developer Profile Data (`src/data/portfolio.ts`)
> **Note to User:** Replace the bracketed `[PLACEHOLDERS]` below before running your agent, or instruct the agent to keep clean realistic defaults wired to `src/data/portfolio.ts`.

- **Full Name:** `[Your Name]`
- **Role / Headline:** `[e.g., Full-Stack Software Engineer | UI/UX-Focused Developer]`
- **Location / Timezone:** `[City, Country]`
- **Availability Status:** `[e.g., Open to Full-Time Roles & Select Freelance Projects]`
- **Short Bio (2–3 sentences):** `[Write a concise summary of what you build, the problems you solve, and your core engineering focus.]`
- **Contact & Social Links:**
  - **Email:** `[you@example.com]`
  - **GitHub:** `[https://github.com/yourusername]`
  - **LinkedIn:** `[https://linkedin.com/in/yourusername]`
  - **Resume PDF Path:** `/resume.pdf` (include a clean placeholder file in `public/resume.pdf` or a printable `/resume` route)

---

## 4. Visual Design & UX Requirements
- **Aesthetic Direction:** Minimalist, high-contrast, editorial engineering style with generous whitespace and clear visual hierarchy.
- **Theme Support:** Dark mode by default with an accessible Light/Dark theme toggle persisted in `localStorage`.
- **Typography:**
  - Clean sans-serif (`Inter` or `Plus Jakarta Sans`) for UI and body text.
  - Monospace (`JetBrains Mono` or `Fira Code`) for tech stack tags, metadata, and subtle code accents.
- **Strict Design Rules:**
  - **DO NOT** use percentage skill bars, star ratings, or circular progress meters for skills.
  - **DO NOT** add heavy 3D canvases, auto-playing audio, or blocking splash screens.
  - Ensure all interactive elements have clear hover/focus states and meet WCAG AA contrast ratios.

---

## 5. Required Page Sections & Component Specifications

### A. Sticky Navigation Header
- Left: Developer name or monogram logo.
- Right: Anchor links (`Projects`, `Skills`, `Experience`, `Contact`), `Resume` button, and Light/Dark theme toggle.
- Mobile: Clean collapsible hamburger menu.

### B. Hero Section (Above the Fold)
- Availability badge (with subtle green status indicator).
- H1 Headline stating name and core value proposition.
- Concise 2-sentence introduction.
- Primary CTA button (`View Projects` -> scrolls to `#projects`) and Secondary CTA (`Get in Touch` -> scrolls to `#contact`).
- Direct icon links to GitHub, LinkedIn, and Email.

### C. Featured Projects Section (`#projects`)
Render 3–4 rich project cards in a responsive grid (1 column on mobile, 2 columns on desktop). Each project object in `src/data/portfolio.ts` must include:
1. **Title & One-Line Tagline**
2. **Category / Year** (e.g., `Full-Stack Web App • 2026`)
3. **Problem & Solution Summary** (2–3 concise lines explaining *why* it was built and *what* impact it had)
4. **Tech Stack Badges** (e.g., `Next.js`, `TypeScript`, `PostgreSQL`, `Tailwind CSS`)
5. **Key Highlights / Metrics** (bullet points such as performance gains, architecture choices, or user features)
6. **Action Links:** `Live Demo` (external link) and `Source Code` (GitHub repo link)
7. **Preview Visual:** Clean styled mockup frame or gradient preview card with fallback SVG/screenshot support so cards look polished even before custom screenshots are added.

*Optional Enhancement:* Include category filter pills (`All`, `Full-Stack`, `Frontend / UI`, `Backend / Tools`) if 4+ projects exist.

### D. Technical Skills Matrix (`#skills`)
Organize skills cleanly into 4 structured category cards (no progress bars):
- **Languages:** TypeScript, JavaScript (ES2024+), Python, SQL, HTML/CSS
- **Frontend & UI:** React, Next.js, Tailwind CSS, Accessibility (a11y), Responsive Design
- **Backend & Databases:** Node.js, Express, REST APIs, PostgreSQL, Prisma, Redis
- **Tools & Deployment:** Git, GitHub Actions, Docker, Vercel, Linux

### E. Experience & Education (`#experience`)
- Clean vertical timeline listing roles, internships, or major open-source/hackathon milestones.
- Each entry displays: `Role Title`, `Company / Organization`, `Date Range`, and 2–3 impact-focused bullet points starting with strong action verbs.
- Include a compact `Education` subsection right below.

### F. Contact Section (`#contact`)
- Direct invitation to connect for roles, collaborations, or inquiries.
- One-click **Copy Email** button with toast/inline `"Copied!"` confirmation feedback.
- Functional, accessible contact form (`Name`, `Email`, `Message`) with client-side validation that opens the visitor's email client via a pre-filled `mailto:` link.

### G. Footer
- Copyright notice with dynamic current year.
- Quick back-to-top link and social icon links.

---

## 6. SEO, Performance & Deployment Readiness
The agent must configure the following before finishing:
1. **SEO & Metadata:** Complete `<title>`, meta description, Open Graph tags, Twitter card metadata, and a clean SVG favicon (`public/favicon.svg`).
2. **Code Quality:** Strict TypeScript types with zero `any` errors, clean ESLint configuration, and modular components under `src/components/`.
3. **Build Verification:** Run `npm install` and `npm run build` to verify zero TypeScript, bundling, or linting errors.
4. **Deployment Config:** Ensure compatibility with zero-config deployment on Vercel and Netlify, and document environment variables in `.env.example`.

---

## 7. Agent Execution Checklist
When given this `README.md`, execute in this order:
1. Scaffold the project structure and install dependencies (`tailwindcss`, `lucide-react`, etc.).
2. Create `src/data/portfolio.ts` with well-structured types and realistic starter content mapped to Section 3–5.
3. Build modular, responsive components (`Navbar`, `Hero`, `Projects`, `Skills`, `Experience`, `Contact`, `Footer`, `ThemeToggle`).
4. Add metadata, favicon, `.env.example`, and smooth anchor scrolling.
5. Run the production build (`npm run build`) and fix any warnings or errors so the repository is 100% ready to deploy.