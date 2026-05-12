## Portable User Context
> Essential preferences that travel with the repo. Full profile: `AI-USER-PROFILE.md` (OneDrive, PC only).

- **Developer:** Patrik Karabinoš | Angular + Java (work), Angular + Node.js (personal). Currently job-searching: target role **DevOps / SecDevOps / DevSecOps Engineer**.
- **Language:** Slovak conversation, English in all code/docs/commits. Public site content is **EN + SK** (i18n).
- **Style:** Pragmatic over perfect. Comments for "why" not "what". async/await, const default.
- **AI rules:** Execute as user's style, not AI interpretation. Ask when unclear, don't over-ask. No unrequested features. No unrequested "improvements." **NEVER invent your own approach — do exactly what the user said. Max 2 attempts, then STOP and ask.** **NEVER dump internal thinking/debugging process — state the fix and apply it silently.**
- **Process:** Save roadmap/plan BEFORE coding. Show before save for new documents. Public deploy = visible to recruiters → extra care for content, images, accuracy.
- **Security:** Never commit `.env`/secrets. No real phone/email leaks in committed content beyond what's already on the public CV. CSP + security headers on deploy.
- **Commits:** `<type>(<scope>): <description>` — feat, fix, refactor, style, docs, test, chore, security, content (for copy changes).
- **Memory:** Save project learnings to this CLAUDE.md. General dev rules to `C:\Work\Projects\CLAUDE.md`. General preferences to AI-USER-PROFILE.md.

---

# Web Portfolio — CLAUDE.md

> Project intelligence file for Claude Code. Source of truth for how this CV/portfolio site is built, what decisions were made, and how to develop.

## Project Overview

Public personal portfolio + CV website for **Patrik Karabinoš**, used for job applications targeting **DevOps / SecDevOps / DevSecOps Engineer** roles in Slovakia and remote-EU. The site presents professional experience, the active personal-projects DevOps stack, and the voluntary career break (used to deepen DevSecOps skills).

**Stack:** Angular 21 (standalone components) + Angular Universal (SSR) + `@angular/localize` (EN/SK) + Docker for deploy.
**Reference design:** [lightweb.sk](https://www.lightweb.sk/) (Patrik Halgaš) — single-page, light theme, sticky nav, sectioned scroll. **His site is WordPress + Elementor; we are implementing the same *visual structure* in Angular, not copying his stack.**
**Target audience:** technical recruiters and hiring managers — site must be skimmable in 30 seconds and indexed by Google.

### Why Angular + SSR (not WordPress)
- Site is itself a portfolio piece — shows ability to ship a real Angular SSR app.
- SEO requires server-rendered HTML. Client-only Angular = invisible to Google.
- Future-proof: easy to add a `/blog` or interactive demos when wanted.

## Repository Structure

```
web-portfolio/                # THIS REPO (C:\Work\Projects\Personal\REPOS_WEB_PORTFOLIO\web-portfolio)
├── src/
│   ├── app/
│   │   ├── pages/            # Lazy-loaded page components (home, cv-print, 404)
│   │   ├── sections/         # Hero, About, Skills, Experience, Projects, Personal, Contact
│   │   ├── components/       # Shared UI (header, footer, lang-switch, theme-toggle, scroll-spy)
│   │   ├── services/         # MetaService, I18nService, ScrollSpyService
│   │   ├── models/           # TS interfaces (Experience, Project, Skill, etc.)
│   │   └── data/             # Typed data files exported from CV (single source of truth)
│   ├── assets/               # Public assets — see "Assets" section below
│   ├── locale/               # i18n source files (messages.en.xlf, messages.sk.xlf)
│   ├── environments/         # environment.ts, environment.prod.ts
│   └── styles/               # Global SCSS, tokens, print stylesheet
├── server.ts                 # Angular Universal server entry
├── angular.json
├── package.json
├── docs/
│   ├── ROADMAP.md            # Phased build plan
│   ├── CONTENT-EN.md         # EN copy (single source for translators)
│   └── CONTENT-SK.md         # SK copy
├── docker/                   # Deploy artifacts
│   ├── Dockerfile
│   ├── nginx.conf            # Reverse proxy + security headers
│   └── docker-compose.yml
└── CLAUDE.md                 # THIS FILE
```

## Assets

- `assets/headshot.jpg` — face crop already in place (copied from `C:\Users\Patri\OneDrive\Documents\CV\assets\headshot.jpg`). Used in hero and Open Graph.
- All photos must be optimized **before** commit (target: hero ≤ 200KB AVIF/WebP, fallback JPG). No raw 5MB exports.
- `assets/og-image.png` (1200×630) — generated for social sharing. Create during SEO polish phase.
- `assets/cv/` — downloadable PDF versions of both EN and SK CV, served via download buttons. Keep filenames stable: `karabinos-cv-en.pdf`, `karabinos-cv-sk.pdf`.
- `assets/favicon/` — full favicon set (16, 32, 180 apple-touch-icon, manifest icons).

## Source CV Files (READ ONLY REFERENCES)

These are the canonical content sources. Site copy is derived FROM them; the site never invents experience.

| File | Path | Purpose |
|------|------|---------|
| **CV EN (latest, DevSecOps)** | `C:\Users\Patri\OneDrive\Documents\CV\CV EN - Karabinoš DevSecOps (2026-04-20).html` | Primary content source. Newest framing for DevSecOps roles. Includes Active Personal Projects section. |
| **CV EN (full real experience)** | `C:\Users\Patri\OneDrive\Documents\CV\CV EN - Karabinoš (2025-12-03).pdf` | Full historical project list. Use for any experience missing from DevSecOps CV. |
| **CV SK** | `C:\Users\Patri\OneDrive\Documents\CV\CV SK - Karabinoš (2025-12-03).pdf` | Slovak translation reference for SK locale strings. |
| **Headshot** | `C:\Users\Patri\OneDrive\Documents\CV\assets\headshot.jpg` | Already copied to `assets/`. Do not re-copy without asking — re-export may differ. |

**Rule:** when content disagrees between CVs, the DevSecOps CV wins for tone/framing, the older PDF wins for completeness of historical projects.

## Content Strategy

### The Career Break (10/2024 – 09/2025, ~1 year)
This is **voluntary** ("dobrovoľne") and was used productively. Frame it as a deliberate skill-deepening period, **never** as a gap.

**Label on site:** "Sabbatical — DevOps & Security Self-Study" (or similar agreed phrasing — confirm with user before publishing).

**What to show during the break:**
- Personal CRM (Angular 21 + Node + PostgreSQL + Docker, security baseline, E2E)
- Raspberry Pi DevOps stack (Git server, Nexus, Jenkins, DDNS, reverse proxy)
- Digital Ocean self-hosted services (CRM in prod, FileBrowser+rclone, Uptime Kuma, Signal CLI alerting)
- MCP Spotify server (OAuth2, full tool surface)
- Claude Code agent/skill/hook ecosystem expertise

This narrative is the **strongest part of the CV for a DevOps/SecDevOps role** — give it prominent placement, not a hidden footer.

### Tone
- Confident but honest. No buzzword-stuffing.
- Active voice. "Built a Raspberry Pi DevOps stack" not "Was involved in building..."
- Numbers when available (e.g. "350+ E2E tests", "16-step migration").
- Slovak version is not a literal translation — it can be slightly more formal, as is normal for SK professional writing.

## Site Structure (mirroring lightweb.sk)

1. **Sticky header** — logo (initials or name), nav: About · Skills · Experience · Projects · Contact. Language switch (EN/SK). Optional theme toggle.
2. **Hero** — name, role tagline ("DevSecOps Engineer · DevOps & Java"), short summary, headshot, primary CTA (Download CV / Contact).
3. **About / Profile** — 2–3 paragraph narrative including the career break framing.
4. **Skills Matrix** — categorized table (CI/CD, Containers, AppSec, Security/IAM, Servers, Languages, Frontend, Frameworks, DBs, Testing, Observability, Architectures, AI/Automation).
5. **Work Experience** — chronological timeline: Scheidt & Bachmann → Siemens → brainit.sk → Jonckers. Each with company, role, dates, location, key contributions.
6. **Personal Projects (Active)** — DigitalOcean stack, Personal CRM, Raspberry Pi DevOps, MCP Spotify, AI CLI ecosystem. This is the DevOps-portfolio centerpiece.
7. **Commercial Projects** — IVIS, NASES OEK, MIRRI METAIS, SDMX, CRSR EUT, Next:IT Registry, AZU Archive, Gridscale X MDM/Prepay, SIQMA POS40. Collapsible/grid layout to avoid overwhelming.
8. **Education** — University of Žilina (Informatics), Technical Lyceum Prešov.
9. **Languages** — SK native, EN full professional, DE elementary.
10. **Volunteer** — University Pastoral Center Coordinator.
11. **Interests** — Foosball, Swimming, Piano, Psychology & Hypnosis, Salsa/Bachata/Kizomba.
12. **Contact** — email, phone, LinkedIn, location (Žilina). Form optional (only if backend exists — skip pure-frontend forms that fail silently).
13. **Footer** — copyright year, link to source repo (when public), language switch.

## Git Workflow

### Branch Strategy
- **`main`** — Production. Auto-deploys to public hosting on tag.
- **`develop`** — Integration. Features merge here, deploy to staging if/when set up.
- **`feature/*`** — One branch per section/feature (`feature/hero`, `feature/skills-matrix`, `feature/i18n-sk`).
- **`content/*`** — Copy-only changes (`content/sabbatical-framing`).

### Commit Conventions
```
<type>(<scope>): <short description>
```
Types: `feat`, `fix`, `refactor`, `style`, `docs`, `test`, `chore`, `security`, **`content`** (copy/translation), **`a11y`** (accessibility), **`seo`** (meta/sitemap/structured-data).
Scopes: `hero`, `skills`, `experience`, `projects`, `personal`, `contact`, `i18n`, `ssr`, `meta`, `assets`, `deploy`.

Examples:
- `feat(hero): add bilingual headline with role tagline`
- `seo(meta): add JSON-LD Person schema with social profiles`
- `content(experience): rephrase Siemens role with SW360/CVE emphasis`
- `a11y(skills): add aria-labels and keyboard nav for category tabs`

### Release Process
1. Feature branch from `develop` → commits → PR to `develop`
2. `develop` → manual review → PR to `main`
3. Tag main: `v0.1.0`, `v0.2.0`, etc. Each tag = potential deploy.
4. **Lighthouse gate before tagging main** (see "Quality Gates" below).

## Development Commands

```bash
npm install
npm start                       # Dev server (CSR) on http://localhost:4200
npm run dev:ssr                 # SSR dev server (Universal) on http://localhost:4200
npm run build                   # Production CSR build
npm run build:ssr               # Production SSR build (dist/web-portfolio/server + browser)
npm run serve:ssr               # Serve production SSR build locally
npm run prerender               # Static prerender all routes (alternative to live SSR)
npm run extract-i18n            # Extract i18n messages → src/locale/messages.xlf
npm run lint
npm test                        # Vitest / Karma (TBD — confirm during Phase 0)
npm run lighthouse              # Local Lighthouse CI run (target: ≥90/95/100/95)
```

## Architecture Decisions

### SSR & Rendering
- **Angular Universal (SSR) is mandatory.** Public content must be server-rendered.
- **Alternative considered:** full static prerender (`ng prerender`). Acceptable since the site has no per-request dynamic content. Decide during Phase 0 — prerender is simpler if the site stays fully static.
- **No client-only rendering** for any indexable section.

### i18n (EN + SK)
- `@angular/localize` with **route prefix strategy**: `/en/...`, `/sk/...`. Root `/` redirects based on `Accept-Language` (server-side).
- **English is the source locale**; Slovak is a translation target. Source IDs in code = EN strings.
- **One XLF per locale** in `src/locale/`. Translations committed to the repo (small site, no translation platform needed).
- **Content data** (`src/app/data/*.ts`) holds both locales as `{ en: '...', sk: '...' }` objects — chosen at render time via `LOCALE_ID`. Use this for long structured content (project descriptions, work history) so translators don't drown in HTML fragment IDs.
- **`hreflang`** alternates rendered in `<head>` for every page in both locales.
- **Date/number formatting** via Angular's `DatePipe`/`DecimalPipe` with the active locale.

### SEO
- Per-route `MetaService` sets: `<title>`, `<meta name="description">`, canonical, `og:*`, `twitter:*`, `hreflang` alternates.
- **JSON-LD `Person` schema** in `<head>` of home page — name, jobTitle, image, email, sameAs (LinkedIn, GitHub), worksFor history. Helps Google show a knowledge panel for the name.
- `robots.txt` allows all, points to `sitemap.xml`.
- `sitemap.xml` auto-generated at build time, includes both locale URLs with hreflang.
- No `noindex` on production. Staging environment (if any) is `noindex` + basic-auth protected.

### Accessibility (WCAG 2.1 AA)
- Semantic HTML — `<header>`, `<main>`, `<nav>`, `<section>`, `<article>`, proper heading hierarchy.
- Every image has meaningful `alt` (or empty `alt=""` for decorative).
- Color contrast ≥ 4.5:1 for text (verify navy/teal palette from CV).
- Full keyboard navigation, visible `:focus-visible` outlines.
- `prefers-reduced-motion` respected — disable scroll animations when set.
- Skip-to-content link.
- Form (if any) has labels, aria-live error messages, no placeholder-only labels.

### Performance
- **Image discipline** — `<picture>` with AVIF + WebP + JPG fallback. Explicit `width`/`height` always. `loading="lazy"` below the fold. `fetchpriority="high"` on the hero image.
- Critical CSS inlined for above-the-fold. No render-blocking webfonts — use `font-display: swap`, preload primary weights only.
- **Font choice (reference CV):** Rubik 300/400/500/600/700 via Google Fonts. Self-host fonts in production to avoid third-party request.
- Bundle budget: initial JS ≤ 150KB gzipped. SSR keeps initial render independent of JS anyway.
- No analytics, chat widget, or third-party scripts unless user explicitly approves.

### Theming & Visuals
- **Base palette** lifted from the DevSecOps CV (already user-approved):
  - `--navy: #253145` (primary)
  - `--teal: #3AA18E` (accent)
  - `--ink: #2B2B2B` (body text)
  - `--muted: #6B7280`
  - `--hair: #E5E7EB` (dividers)
- Light theme matches lightweb.sk reference. Optional dark theme = stretch goal (Phase polish).
- Sticky header collapses on scroll (smaller padding, subtle shadow).
- Section anchors with smooth-scroll (respect `prefers-reduced-motion`).

### Print / PDF
- A4-friendly print stylesheet — hides nav, footer, theme toggle; shows full content; ensures page-break-inside-avoid on entry blocks (mirror the DevSecOps CV's existing print CSS).
- **Optional `/cv/print` route** that renders a print-optimized layout — easier "Save as PDF" for recruiters who don't want the bundled PDFs.

### Security (deploy-time)
- **Strict CSP**: `default-src 'self'`, no inline scripts (use nonces if absolutely needed), no `unsafe-eval`. Allow `https://fonts.gstatic.com` only if not self-hosting fonts.
- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- TLS only — HTTP redirects to HTTPS.
- No secrets in repo. No `.env` committed.

### Hosting / Deploy
- **Target:** Digital Ocean (user already runs a droplet for CRM + other services) → reverse proxy via existing Nginx → new vhost for portfolio.
- **Alternative:** Cloudflare Pages or Vercel for free static deploy if prerender path is chosen.
- **Domain:** TBD with user (e.g. `karabinos.dev`, `patrik-karabinos.com`, subdomain on existing). Confirm before any DNS work.
- **CI/CD:** GitHub Actions on `main` tag → build → Docker image → push to registry → deploy to droplet. Standalone of the CRM stack.

## Feature Implementation Order

See `docs/ROADMAP.md` for the full plan (created during Phase 0).

**Phase 0 (v0.0.0):** Scaffolding — `ng new --ssr`, i18n, Docker dev, Lighthouse baseline, decide SSR vs prerender, decide hosting target.
**Phase 1 (v0.1.0):** Layout shell — sticky header, footer, language switch, nav, route skeleton.
**Phase 2 (v0.2.0):** Hero + About (with sabbatical framing) — both locales.
**Phase 3 (v0.3.0):** Skills matrix — all categories from DevSecOps CV.
**Phase 4 (v0.4.0):** Work Experience timeline.
**Phase 5 (v0.5.0):** Personal Projects section (DevOps centerpiece).
**Phase 6 (v0.6.0):** Commercial Projects gallery.
**Phase 7 (v0.7.0):** Education + Languages + Volunteer + Interests + Contact.
**Phase 8 (v0.8.0):** Print/PDF route + downloadable CV files.
**Phase 9 (v0.9.0):** SEO polish — meta, JSON-LD, sitemap, robots, OG image, favicon set.
**Phase 10 (v0.10.0):** A11y + Lighthouse pass — meet all gates.
**Phase 11 (v1.0.0):** Deploy + DNS + monitor — public launch.

## Quality Gates (Apply Before Tagging Main)

Before merging develop → main and tagging a release:
- [ ] Build succeeds: `npm run build:ssr` (or prerender build) with no errors and no new warnings
- [ ] Lint clean: `npm run lint`
- [ ] Unit tests pass (when present): `npm test`
- [ ] **Lighthouse mobile:** Performance ≥ 90, Accessibility ≥ 95, SEO = 100, Best Practices ≥ 95
- [ ] Both locales render without console errors — visit `/en` and `/sk`
- [ ] Meta tags present per route — view-source check title, description, og:image, hreflang
- [ ] No personal data leaks beyond what the public CV already shows
- [ ] All images optimized (no >500KB image in `assets/`)
- [ ] `robots.txt` and `sitemap.xml` reachable

## Security Checklist (Apply to Every Feature)

Before marking any feature complete:
- [ ] No secrets in code, environment variables, or commit messages
- [ ] No external script/font/image loaded without a clear reason (CSP-compatible)
- [ ] No user input rendered without escaping (forms are TBD — when added, sanitize)
- [ ] No PII beyond what's already on the public CV (email, phone, name, photo)
- [ ] Headshot and any photo committed have been intentionally cropped — no metadata with GPS/personal data (`exiftool` strip before commit)
- [ ] If a contact form is added: server-side validation, rate-limit, CAPTCHA, honeypot

## Coding Style

- Standalone components only — no `NgModule` boilerplate.
- TypeScript strict mode. Don't fight the type system; type data files thoroughly so views are trivial.
- SCSS with CSS custom properties for tokens; no CSS-in-JS.
- Templates: structural directives (`@if`, `@for` — new control flow) preferred over `*ngIf`/`*ngFor`.
- One section = one component, < 250 lines including template & styles. Extract sub-components if larger.
- Data files in `src/app/data/` are typed and live next to interfaces — never inline 50 lines of work history into a template.

## Notes for Claude

### Content workflow
- **Never invent CV facts.** If something isn't in the user's CV, ASK before adding.
- **Always read both CVs** when writing copy for a section (DevSecOps HTML for tone, older PDF for completeness).
- **Show all generated copy to user** before committing — bilingual content especially. SK translation must be reviewed by user (native speaker, AI-translation is a starting point only).
- **Sabbatical framing is sensitive** — agree wording with user once, lock it across both locales. Never re-phrase mid-development.

### Visual workflow
- **Reference site (lightweb.sk) is a structural reference, not a pixel template.** Don't pixel-copy. We aim for "same feeling, our own polish."
- **One CSS change at a time** when adjusting layout — per global rule.
- **Test on mobile first** for hero and skills sections — most recruiters open links on phone.

### Reference apps
- Personal CRM (`C:\Work\Projects\Personal\REPOS_CMR\crm`) — same dev style, same git workflow, same i18n approach if applicable. Reuse patterns where reasonable.

### Environment
- Node 25 in use on dev machine (matches CRM). Angular 21 supports it but may warn.
- No Windows env vars — `.env` files only.
- Repo not yet `git init`-ed. Initialize during Phase 0 with proper `.gitignore` (Angular default + `dist/`, `.env*`, `*.log`).

## Project State
- **Current phase:** Pre-Phase 0 (CLAUDE.md just created, no code yet)
- **Repo:** Not initialized. `git init` due in Phase 0.
- **Assets in place:** `assets/headshot.jpg`
- **Open decisions:** SSR vs full prerender · final domain · hosting target (DO droplet vs Cloudflare Pages) · sabbatical wording

## Open Questions for User (defer until Phase 0 kickoff)
1. **Domain name** — what hostname will this site live at?
2. **Sabbatical wording** — exact label and 1-paragraph framing in EN and SK?
3. **Public source repo?** — should the GitHub repo be public so it's itself a portfolio piece?
4. **SSR vs static prerender** — any future plans for a blog or dynamic content?
5. **Theme toggle (light/dark)** — wanted for v1 or post-launch?
6. **Contact form** — wanted, or `mailto:` link only (simpler, no spam risk)?

## Critical Lessons (filled as we learn)
- _(empty — populate as the project progresses)_

## Conventions
- Section IDs in URLs: `#about`, `#skills`, `#experience`, `#personal`, `#projects`, `#contact` — stable, hyphen-lowercase, never renamed after first publish (recruiters bookmark them).
- Image filenames: `kebab-case`. Project screenshots: `proj-<slug>.jpg`.
- Locale codes lowercase in URLs: `/en`, `/sk` — never `/EN`, `/SK`.
- Date format on site: `MMM YYYY` in EN (`Feb 2025`), `MM/YYYY` in SK (`02/2025`) — matches the CV.
- Phone number format: `+421 918 483 744` (with spaces) as shown on CV.
