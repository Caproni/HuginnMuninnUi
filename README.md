# Huginn // Muninn

Angular single-page application for [Huginn // Muninn](https://huginnmuninnresearch.com), a consultancy offering software development, data science, physics simulation and engineering services.

## Tech stack

- **Angular 22** (standalone components, lazy-loaded routes, signals) and **TypeScript 6**
- **Bootstrap 5** (styling and collapsible navbar via `Collapse`), self-hosted **Playfair Display** font
- **ESLint 10** + `@angular-eslint` (flat config), **Prettier 3**
- **Karma/Jasmine** unit tests, **Playwright** + **axe-core** accessibility end-to-end tests
- **GitHub Pages** static hosting (GitHub Actions build → Pages deploy)

## Prerequisites

- Node.js `^22.22.3 || ^24.15.0 || >=26.0.0` (Node 24 recommended) and npm
- Google Chrome (for Karma and Playwright locally; Playwright uses `channel: 'chrome'`)

## Local development

```bash
npm ci
npm start
```

Open `http://localhost:4200/`. The site is entirely static — no backend API or environment configuration is required.

### Scripts

| Script                                    | Description                                                                                                     |
| ----------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `npm start`                               | Start dev server on port 4200                                                                                   |
| `npm run build` / `npm run build:prod`    | Development / production build into `dist/HuginnMuninnUi/`                                                      |
| `npm run lint`                            | Lint TypeScript and HTML templates with ESLint                                                                  |
| `npm run format` / `npm run format:check` | Format / verify formatting with Prettier                                                                        |
| `npm test` / `npm run test:ci`            | Interactive / single headless Karma run                                                                         |
| `npm run e2e`                             | Run Playwright smoke and axe accessibility tests (starts dev server automatically)                              |
| `npm run content:generate`                | Regenerate `src/app/_data/blog-highlights.ts` from `../RockPaperScienceUi/src/assets/blogs.json` when available |

## Project structure

```text
src/app/
  _data/              Site constants, case studies and generated blog highlights
  _interceptors/      HTTP error interceptor (feeds AlertService)
  _models/            Alert model
  _services/          Signal-based AlertService
  about/              Origin and working principles (/about)
  accessibility/      Accessibility statement (/accessibility)
  alert/              Dismissible alert display
  blog/               Curated writing and theme filters (/blog)
  case-study/         Case study detail (/projects/:slug)
  contact/            Enquiry form and direct contact (/contact)
  cv/                 CV with local images and PDF download (/cv)
  home/               Consultancy overview (/)
  navbar/             Bootstrap navbar
  no-page/            404 page
  privacy/            Privacy note (/privacy)
  projects/           Selected projects index (/projects)
  services/           Services and engagement models (/services)
  app.component.*     Root layout, skip link, <main>, footer
  app.routes.ts       Lazy-loaded route table with page titles
scripts/              Content generation helper
e2e/                  Playwright smoke and accessibility specs
src/assets/           Local images, PDFs, OG image, favicons and self-hosted fonts
src/sitemap.xml       Sitemap for search engines
src/robots.txt        Crawler directives
```

## Content maintenance

- `src/assets/EdmundBennettCv_20250516.pdf` is the source of truth for roles and dates; update `src/app/cv/cv.component.html` alongside it.
- Review roles, dates, proof points and blog highlights every quarter.
- Keep all images local in `src/assets/` with descriptive alt text (company logos next to role headings use `alt=""`).
- Do not publish the street address or phone number from the CV PDF, client names, or confidential figures without permission. Keep `edmund@huginnmuninnresearch.com` as the single public contact address.
- The enquiry form prepares a structured email in the visitor's mail client — no backend, cookies or third-party form service is used. See `content.md` for the content strategy and `recommendations.md` for the technical modernisation record.

## Deployment

- `.github/workflows/ci.yaml` runs lint, format check, unit tests, production build, e2e/accessibility tests and `npm audit --omit=dev` on pull requests and non-`main` pushes.
- `.github/workflows/deploy.yaml` repeats those checks on pushes to `main` (or manual dispatch), then uploads `dist/HuginnMuninnUi/` and deploys to GitHub Pages. No container, registry or deployment secrets are required.

**One-time setup:** in repository **Settings → Pages → Build and deployment**, set **Source: GitHub Actions** and save. To serve `huginnmuninnresearch.com`, add the custom domain under **Settings → Pages → Custom domain** and point DNS at GitHub Pages (note: GitHub Actions Pages deployments ignore `CNAME` files, so the custom domain must be configured in Settings). Enable **Enforce HTTPS** once the certificate is issued.

## Accessibility and security

- Skip-to-content link and `<main id="main-content" tabindex="-1">` with focus management on navigation.
- `aria-current="page"` on active nav links, `aria-live="polite"` for alerts, and `rel="noopener noreferrer"` on external links.
- Reduced-motion handling for smooth scrolling and the 404 hover animation; axe-core checks all routes in CI.
- Meta Content-Security-Policy in `src/index.html`; all fonts, images and favicons are served locally from `src/assets/`. Angular component styles require `style-src 'unsafe-inline'`.
- Critical CSS inlining is disabled (`optimization.styles.inlineCritical: false` in `angular.json`) because Beasties injects an inline script to activate the main stylesheet, which the strict `script-src 'self'` CSP would block.
