# Roadmap

> Phased build plan. Each phase ends with a tag (`v0.N.0`). The Lighthouse gate is enforced before tagging `main`.

| Phase | Scope | Tag | Status |
|------|-------|-----|--------|
| 0 | Scaffolding — Angular 21 SSR, i18n (data-driven), Docker, GitHub Actions deploy through host Caddy | v0.0.0 | done |
| 1 | Layout shell — sticky header, footer, language switch, nav | v0.1.0 | done |
| 2 | Hero + About + sabbatical framing — bilingual | v0.2.0 | done |
| 3 | Skills matrix — all categories from the DevSecOps CV | v0.3.0 | done |
| 4 | Work experience timeline + sabbatical timeline entry | v0.4.0 | done |
| 5 | Active personal projects (DevOps centerpiece) | v0.5.0 | done |
| 6 | Commercial projects gallery | v0.6.0 | done |
| 7 | Education + Languages + Volunteer + Interests + Contact | v0.7.0 | done |
| 8 | Print stylesheet + downloadable PDF CV files | v0.8.0 | done |
| 9 | SEO polish — JSON-LD Person schema, sitemap, robots, OG meta, favicon | v0.9.0 | done |
| 10 | A11y + Lighthouse pass — meet all gates | v0.10.0 | pending |
| 11 | Public deploy (DNS, GHCR push, Caddy site snippet on VM) | v1.0.0 | infra-ready |

## Outstanding

- Generate a proper 1200×630 `og-image.png` for social sharing.
- Generate the full favicon set (`apple-touch-icon.png`, manifest icons) from `public/favicon.svg`.
- Replace the EN CV PDF in `src/assets/cv/` with a fresh export when it changes.
- Lighthouse CI run + remediation pass on a real deploy URL.

## i18n approach

This implementation uses a **runtime locale service** with typed `{ en, sk }` content objects rather than two separate `@angular/localize` build bundles. The `/en` and `/sk` routes are real, prerenderable and shareable; the locale is swapped via Angular signals — no page reload required.

If you ever need two compiled bundles per locale, switch the data layer to `$localize` tags and add `i18n` entries to `angular.json` — the content files are the only thing that has to change.

## Deploy

See [`../docker/README.md`](../docker/README.md).
