# Patrik Karabinoš — Personal Portfolio

[![Status](https://img.shields.io/badge/status-in%20development-yellow)]()
[![Stack](https://img.shields.io/badge/stack-Angular%2021%20%E2%80%A2%20SSR%20%E2%80%A2%20i18n-3aa18e)]()
[![Languages](https://img.shields.io/badge/content-EN%20%E2%80%A2%20SK-253145)]()

Public CV and portfolio site for **Patrik Karabinoš** — DevSecOps Engineer · DevOps & Java.
Built with Angular 21 + Universal SSR. Bilingual (English / Slovak).

> The site is itself a portfolio piece. The code here is the same site you're reading on the live URL — no separate "marketing project" hiding the implementation.

**Live:** _(URL coming soon)_
**LinkedIn:** [patrik-karabinos](https://www.linkedin.com/in/patrik-karabinos)
**Email:** patrik.karabinos1331@gmail.com

---

## Why this project

I'm an engineer with ~5 years of Java + Angular delivery, currently targeting **DevOps / SecDevOps / DevSecOps** roles. This site exists to:

1. Replace a PDF CV with something interactive, indexable, and current.
2. Show — not just list — the personal projects built during a deliberate skill-deepening period (Raspberry Pi DevOps stack, Digital Ocean self-hosted services, MCP server, Personal CRM).
3. Be its own example: an SSR-rendered, accessible, performant, properly-secured production Angular app.

## Stack

| Layer | Choice |
|------|--------|
| **Framework** | Angular 21 (standalone components, new control flow `@if` / `@for`) |
| **Rendering** | Angular Universal (SSR) — public content must be server-rendered for SEO |
| **i18n** | `@angular/localize` with route prefixes (`/en`, `/sk`) |
| **Styling** | SCSS + CSS custom properties (no CSS-in-JS) |
| **Build / dev** | Angular CLI, Node.js |
| **Deploy** | Docker → Nginx reverse proxy on Digital Ocean (TBD) |
| **CI** | GitHub Actions (planned) |
| **Quality gates** | Lighthouse CI — Performance ≥ 90, A11y ≥ 95, SEO = 100, Best Practices ≥ 95 |

## Project structure

```
web-portfolio/
├── src/
│   ├── app/
│   │   ├── pages/          # Lazy-loaded route components
│   │   ├── sections/       # Hero, About, Skills, Experience, Projects, Contact
│   │   ├── components/     # Shared UI (header, footer, lang-switch, scroll-spy)
│   │   ├── services/       # MetaService, I18nService, ScrollSpyService
│   │   ├── models/         # TypeScript interfaces
│   │   └── data/           # Typed content data (EN + SK)
│   ├── assets/             # Public assets (images, CV PDFs, favicons)
│   ├── locale/             # i18n source XLF files
│   └── styles/             # Global SCSS + tokens + print stylesheet
├── docker/                 # Dockerfile, nginx.conf, docker-compose.yml
├── docs/                   # ROADMAP.md, CONTENT-EN.md, CONTENT-SK.md
├── server.ts               # SSR server entry
└── CLAUDE.md               # Project intelligence file
```

## Getting started

> Currently pre-Phase 0 — the Angular app has not yet been scaffolded. Setup commands below describe the target state.

```bash
# Install
npm install

# Dev (client-side rendering, fastest iteration)
npm start                       # → http://localhost:4200

# Dev (SSR / Universal)
npm run dev:ssr                 # → http://localhost:4200 with SSR

# Production build (SSR)
npm run build:ssr
npm run serve:ssr

# i18n
npm run extract-i18n            # Extract source strings to src/locale/messages.xlf

# Quality
npm run lint
npm test
npm run lighthouse              # Local Lighthouse CI run
```

## Roadmap

The site is built in numbered phases — see [`docs/ROADMAP.md`](docs/ROADMAP.md) (created in Phase 0).

| Phase | Scope | Tag |
|------|-------|-----|
| 0 | Scaffolding (Angular SSR, i18n, Docker dev, Lighthouse baseline) | v0.0.0 |
| 1 | Layout shell — sticky header, footer, language switch, nav | v0.1.0 |
| 2 | Hero + About sections | v0.2.0 |
| 3 | Skills matrix | v0.3.0 |
| 4 | Work Experience timeline | v0.4.0 |
| 5 | Personal Projects (DevOps centerpiece) | v0.5.0 |
| 6 | Commercial Projects gallery | v0.6.0 |
| 7 | Education + Languages + Volunteer + Interests + Contact | v0.7.0 |
| 8 | Print / downloadable PDF CV route | v0.8.0 |
| 9 | SEO polish — meta, JSON-LD, sitemap, robots, OG image, favicons | v0.9.0 |
| 10 | A11y + Lighthouse pass | v0.10.0 |
| 11 | Public deploy (DNS, CI/CD) | v1.0.0 |

## Git workflow

- `main` — Production. Each tag (`v0.N.0`) is potentially deployable. Lighthouse gate enforced before tagging.
- `develop` — Integration branch. Features merge here first.
- `feature/*` — One branch per section/feature (e.g. `feature/hero`, `feature/skills-matrix`).
- `content/*` — Copy-only changes (translations, copy edits).

**Commit format** — Conventional Commits:

```
<type>(<scope>): <short description>
```

Types: `feat`, `fix`, `refactor`, `style`, `docs`, `test`, `chore`, `security`, `content`, `a11y`, `seo`.

## Standards this project commits to

- **Accessibility:** WCAG 2.1 AA — semantic HTML, keyboard nav, color contrast, `prefers-reduced-motion`.
- **SEO:** SSR or full prerender, per-route meta + Open Graph, JSON-LD `Person` schema, `hreflang` for both locales, `sitemap.xml`, `robots.txt`.
- **Performance:** Initial JS ≤ 150KB gzipped, AVIF/WebP images with explicit dimensions, self-hosted fonts.
- **Security headers on deploy:** strict CSP, HSTS, X-Frame-Options DENY, X-Content-Type-Options nosniff, Referrer-Policy strict-origin-when-cross-origin, Permissions-Policy restrictive.
- **No third-party trackers** — no Google Analytics. If analytics is added, it'll be privacy-friendly (Plausible / Umami) and disclosed.

## License

Code is MIT.
Content (CV text, biographical data, photograph) is **© Patrik Karabinoš — All rights reserved**. Personal data is not for reuse.

---

_Have a role you think fits? Reach me at [patrik.karabinos1331@gmail.com](mailto:patrik.karabinos1331@gmail.com) or via [LinkedIn](https://www.linkedin.com/in/patrik-karabinos)._
