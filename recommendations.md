# Recommendations: HuginnMuninnUi

Review of the Angular application, tests, Docker/nginx packaging, GitHub Actions deployment, code quality, accessibility, and content — with reference to the modernisation already completed in the sibling repo `../RockPaperScienceUi` (`recommendations.md`, Angular 22 / ESLint 10 / Playwright / GitHub Pages).

**Status (updated 2026-12-30):** ✅ **All recommendations completed.** Every item in Sections 1–6 has been implemented, using `../RockPaperScienceUi` as the reference implementation. Deployment was simplified on 2026-12-30: the site is static, so the Docker/GHCR/Azure pipeline was replaced with GitHub Pages (`.github/workflows/deploy.yaml`); Sections 3 and 5 remain as the historical record of the container-based setup.

| Check | Baseline (`30d85cc`) | Current |
| --- | --- | --- |
| Node.js | 22.11.0 local; `node:alpine3.17` (Node 18, EOL) in Docker | **24.24.0** local / **24** (CI via `actions/setup-node`) |
| Angular / TypeScript | 14.3.0 (EOL), NgModules, TS 4.8.4, zone.js 0.11.4 | **22.3.4** (standalone, lazy routes, signals), TS 6.0.3, zone.js 0.15.1 |
| `npm run build:prod` | Succeeds; 526.73 kB initial (111.90 kB transfer), 1 Bootstrap CSS selector warning (`legend+*`) | ✅ Succeeds; 627.67 kB initial (129.76 kB transfer) + 6 lazy chunks, no warnings, global Bootstrap JS removed, self-hosted fonts |
| `npm run lint` | **Fails** — `Cannot find builder "@angular-devkit/build-angular:tslint"` | ✅ **Passes** (ESLint 10 flat config + `@angular-eslint` 22, prefix `app-hmr`) |
| `npm run format:check` | Not configured | ✅ **Passes** (Prettier 3) |
| `npm run test:ci` | **1 failed, 11 succeeded** (12 smoke specs); `NG0304` errors; `async()` deprecated | ✅ **24 succeeded** (behavioral specs for components, routes, alerts, interceptor) |
| `npm run e2e` | **Broken** — `e2e/protractor.conf.js` deleted in `50ca80f` | ✅ **12 passed** (6 Playwright smoke + 6 axe-core accessibility checks) |
| `npm audit --omit=dev` | **9 vulnerabilities: 4 high, 5 moderate** | ✅ **0 vulnerabilities** (blocking CI gate) |
| Deployment | Root `nginx:alpine3.17-slim`, stock nginx (no SPA fallback), `npm install`, no `.dockerignore`; Azure workflow only, no PR CI, actions v1/v2/v3 | ✅ **GitHub Pages** static deployment via `.github/workflows/deploy.yaml` + `ci.yaml` on PRs; Docker/nginx/Azure/pat secrets removed; meta CSP and local assets |

---

## 1. Critical fixes (broken today) — ✅ COMPLETED (2026-12-30)

### 1.1 Replace the broken TSLint setup with ESLint
- `angular.json:101-113` configures `@angular-devkit/build-angular:tslint`, which does not exist in `@angular-devkit/build-angular` 14.2.11; `npm run lint` fails immediately. The lint `tsConfig` also references `e2e/tsconfig.json`, deleted in `50ca80f`.
- `tslint.json` expects an `app` selector prefix, but actual selectors are mixed (`hmr-app-root`, `app-hmr-*`).
- **Fix:** remove `tslint.json`, `tslint`, and `codelyzer`; switch the lint target to `@angular-eslint/builder:lint` with `lintFilePatterns: ["src/**/*.ts", "src/**/*.html"]`; add `eslint.config.js` modelled on `../RockPaperScienceUi/eslint.config.js` with a single prefix (`app-hmr` is the least disruptive choice — also rename `hmr-app-root` → `app-hmr-root`). Adopt Prettier 3 (`.prettierrc`, `.prettierignore`, `format` / `format:check`) at the same time.

### 1.2 Fix the unit tests and add a headless CI script
- `src/app/app.component.spec.ts:25-30` asserts `.content span` contains `"Huginn // Muninn app is running!"` — a CLI-generated test that no longer matches the template; this is the 1 failing spec (`TypeError: Cannot read properties of null`).
- The same spec declares only `AppComponent`, so `app-hmr-navbar`, `app-hmr-alert`, and `router-outlet` trigger repeated `NG0304` unknown-element errors. `navbar.component.spec.ts` similarly lacks router providers.
- `src/app/alert/alert.component.spec.ts` uses the removed `async()` helper from `@angular/core/testing`.
- `karma.conf.js:28` points coverage at `./coverage/bennett-family-site-ui` (copy-paste from another repo); there is no headless launcher or `test:ci` script.
- **Fix:** replace boilerplate with `provideRouter([])` + real assertions (title, rendered navbar/alert, outlet); modernize `async()` → `async/await`; add `test:ci` (`ng test --watch=false --browsers=ChromeHeadless`) and a `ChromeHeadlessNoSandbox` launcher as in `../RockPaperScienceUi/karma.conf.js`; fix the coverage directory to `./coverage/huginn-muninn-ui`; add behavioral specs for navigation, navbar collapse, CV content, and the 404 route.

### 1.3 Repair or remove the stale Protractor e2e setup
- `package.json:10` (`"e2e": "ng e2e"`) and `angular.json:114-125` still reference Protractor, but `e2e/` was deleted in `50ca80f`; `npm run e2e` downloads ChromeDriver 114 and fails with `Cannot find module ...\e2e\protractor.conf.js`.
- **Fix:** replace with Playwright (`playwright.config.ts`, `e2e/*.spec.ts`, `@playwright/test`) copying `../RockPaperScienceUi/playwright.config.ts` and `../RockPaperScienceUi/e2e/app.spec.ts`; cover home/CV/contact/navbar/404 and mobile collapse. Alternatively delete the `e2e` script and builder target if no e2e tests are wanted. Add `/playwright-report` and `/test-results` to `.gitignore`.

### 1.4 Fix production deep-link 404s in the container
- `Dockerfile:15-23` uses stock `nginx:alpine3.17-slim` with no `nginx.conf`. Default nginx uses `try_files $uri $uri/ =404`, so refreshing or deep-linking `/cv`, `/projects`, `/blog`, or `/contact` returns 404 in production even though in-app navigation works.
- **Fix:** add `nginx.conf` with SPA fallback `try_files $uri $uri/ /index.html;` (while returning 404 for missing `/assets/*`), `server_tokens off;`, gzip/caching, security headers, and optionally `/healthz` — following `../RockPaperScienceUi/nginx.conf` and `nginx-security-headers.conf`.

### 1.5 Implement or remove dead scaffolding
- `src/app/alert/alert.component.ts` + `.html`: `alerts: any[] = []` and an empty `*ngFor` `<div>` — mounted in `app.component.html:5-8` but never populated.
- `src/app/unauthorised/unauthorised.component.*`: `<p>unauthorised works!</p>`, not declared in `AppModule` and not routed.
- `src/app/blog/blog.component.ts`: unused `windowWidth`, `windowHeight`, `isActive`, `loadedPapers`, `HostListener` import, `OnInit`, and an unused `inOutAnimation` trigger.
- `src/app/home/home.component.ts:8-29`: `fadeInOut` and `blurInOut` animation triggers defined but never bound in the template — the only reason `@angular/animations` is a production dependency.
- **Fix:** delete `UnauthorisedComponent`, `src/assets/.gitkeep`, and the unused state/animations. For alerts, either remove `AlertWindowComponent` and `.alert-container` now, or port the signal-based `AlertService` + `AlertComponent` + `httpErrorInterceptor` from `../RockPaperScienceUi/src/app/_services/alert.service.ts` and `_interceptors/http-error.interceptor.ts` if HTTP features are planned.

---

## 2. Security and dependencies — ✅ COMPLETED (2026-12-30)

- ✅ **Upgrade Angular out of EOL (highest value).** Sequential 14 → 22 LTS following the exact migration path documented in `../RockPaperScienceUi/recommendations.md` §2: TypeScript 4.8 → 6.0, `zone.js` 0.11 → 0.15 (`zone.js` and `zone.js/testing` imports in `src/polyfills.ts` / `src/test.ts`), `@angular/build:application` builder, `browser` + `outputPath.browser`, `moduleResolution: "bundler"`, remove `baseUrl`, update `angular.json` Karma target. Upgrade Bootstrap 5.2.3 → 5.3.x (removes the `legend+*` CSS selector warning). Add `engines.node` and commit `package-lock.json`. **This alone clears all 9 audit findings.**
- ✅ **Remove unused/bloat dependencies.** `@angular/animations` (once dead triggers are removed), `@angular/cdk`, `@angular/forms`, and `@angular/platform-browser-dynamic` (after standalone bootstrap) are unused. Remove the global Bootstrap JS `scripts` array in `angular.json:30-32` and `:96-98` (77.48 kB raw / 20.45 kB transfer) and import `Collapse` directly in `NavbarComponent` (with `@types/bootstrap`), as in `../RockPaperScienceUi/src/app/navbar/navbar.component.ts`.
- ✅ **Host external images locally and harden external links.** `cv.component.html` loads 5 images from `bennettfamilyblobs.blob.core.windows.net` using `ngSrc`, and `no-page.component.css:13` uses a remote `background-image`. `NgOptimizedImage` expects local assets or a custom loader for remote hosts, and external blobs are a availability/CSP dependency — mirror `../RockPaperScienceUi/src/assets/` by copying the images into `src/assets/` (including `footprints.jpeg`). Add `rel="noopener noreferrer"` to the external `https://rockpaperscience.co.uk` link in `navbar.component.html:23`.
- ✅ **Fix `.gitignore` / lockfile hygiene.** `.gitignore:13` ignores `package-lock.json` even though it is tracked in git — remove that line (as done in `../RockPaperScienceUi/.gitignore`) so lockfile updates are intentional, and add `.venv/`.
- ✅ **Add SEO metadata.** `src/index.html` has only `<title>`; add `<meta name="description">` and Open Graph tags (see `../RockPaperScienceUi/src/index.html`), plus `favicon.svg` / `apple-touch-icon` as appropriate.

---

## 3. Docker, CI/CD, and hosting — ✅ COMPLETED (2026-12-30)

### 3.1 Harden the Dockerfile
- `node:alpine3.17` (Node 18 EOL) and `nginx:alpine3.17-slim` (Alpine 3.17 EOL), `npm install` instead of `npm ci`, root nginx process, no `.dockerignore` (copies `.git`, local `node_modules`, etc. into the build context), no `HEALTHCHECK`.
- **Fix:** `node:24-alpine` builder + `nginxinc/nginx-unprivileged:stable-alpine` runtime, non-root UID 101, `npm ci`, `.dockerignore`, `COPY --from=build /build/dist/HuginnMuninnUi /usr/share/nginx/html` (explicit path instead of relying on `--output-path=dist`), `EXPOSE 8080`, `HEALTHCHECK` against `/healthz`, plus `nginx.conf` from §1.4.

### 3.2 Add CI on pull requests
- There is no CI workflow: `.github/workflows/azure-container-webapp.yml` only runs on `push` to `main` and `workflow_dispatch`, so lint/test/audit/build failures are discovered after merge.
- **Fix:** add `.github/workflows/ci.yaml` mirroring `../RockPaperScienceUi/.github/workflows/ci.yaml` (Node 24, `npm ci`, `npm run lint`, `npm run test:ci`, `npm run build -- --configuration=production`, `npm run e2e`, blocking `npm audit --omit=dev`), and gate the deploy job on it (or duplicate the checks in the deploy workflow as `../RockPaperScienceUi/.github/workflows/deploy.yaml` does).

### 3.3 Modernize the Azure deployment workflow
- `actions/checkout@v3`, `docker/setup-buildx-action@v1`, `docker/login-action@v1.10.0`, `docker/build-push-action@v2`, `azure/webapps-deploy@v2` are years old; no `concurrency` control, no `:latest` tag, and the header comments still instruct creating a long-lived GitHub PAT with `repo` + `write:packages` for registry credentials.
- **Fix:** bump to `checkout@v4`, `setup-buildx-action@v3`, `login-action@v3` (using `GITHUB_TOKEN` with `packages: write`), `build-push-action@v6` with GHA layer cache, add `concurrency`, push `:<sha>` and `:latest`, and replace the publish-profile/PAT instructions with OIDC (`azure/login`) if the Azure Web App can be reconfigured.

### 3.4 Consider simplifying hosting to GitHub Pages — ✅ COMPLETED (2026-12-30)
- Like `RockPaperScienceUi`, this app is entirely static (no backend, no runtime `API_URL`). Adopted the GitHub Pages workflow from `../RockPaperScienceUi/.github/workflows/deploy.yaml` (plus a `CNAME` file), removing `Dockerfile`, `.dockerignore`, `nginx.conf`, `nginx-security-headers.conf`, `azure-container-webapp.yml`, and all GHCR/Azure secrets. **Sections 3.1 and 3.3 remain as the historical record of the container-based setup; §1.4's nginx SPA fallback is now handled by GitHub Pages.**

---

## 4. Code quality, architecture, and accessibility — ✅ COMPLETED (2026-12-30)

- ✅ **Go standalone + lazy routes.** Replace `app.module.ts` and `app-routing.module.ts` with `bootstrapApplication` in `src/main.ts` and `src/app/app.routes.ts` using `loadComponent`, per-route `title`, and `withInMemoryScrolling({ scrollPositionRestoration: 'top' })` — exactly as in `../RockPaperScienceUi`. All 9 components are small and self-contained, so this is low risk and enables code splitting.
- ✅ **Remove direct DOM manipulation in `NavbarComponent`.** `navbar.component.ts:16-21` uses `document.querySelector('.navbar-toggler')` and dispatches a synthetic `click` event — global, brittle with multiple navbars, and triggers change-detection concerns. Use typed `@ViewChild('navbarCollapse')` + `Collapse.getOrCreateInstance(element).hide()` as in `../RockPaperScienceUi/src/app/navbar/navbar.component.ts`. Add `[routerLinkActiveOptions]="{ exact: true }"` to the brand link, `ariaCurrentWhenActive="page"` on nav links, `aria-label` on `<nav>`, and `rel="noopener noreferrer"` on the external link. Remove the empty `ngOnInit`.
- ✅ **Fix layout and CSS issues.**
  - Move `html, body` rules out of `cv.component.css:1-4` and `no-page.component.css:1-5` into `src/styles.css` (component scoping does not apply to `html, body`).
  - Fix the broken selector `no-page-image:hover` → `.no-page-image:hover` in `no-page.component.css:33` (the same bug was fixed in `RockPaperScienceUi`).
  - Fix `.footer` in `styles.css:10-23`: `color: white` on `background-color: white` hidden only by an inline `style="color: black"` in `index.html:16`. Replace the `.wrapper`/`.push` negative-margin footer hack with a flex `min-height: 100vh` shell and move the footer into `AppComponent`, as in `../RockPaperScienceUi/src/app/app.component.html` + `styles.css`.
  - `cv.component.css:48-51` media query targets `.container-content` (no such element) instead of `.section-container-content`; `img { border-radius: 50% }` at line 24 rounds company logos too — scope it to the profile image. Remove unused `.navbar-nav > .project-title`, `.link-icon:hover`, and `.no-page-text`.
  - `font-family: Playfair` is declared in `styles.css` but the font is never loaded — add a local `@font-face`/Google Fonts link or switch to a system serif so the intended typography actually renders.
- ✅ **Accessibility.** Add a skip-to-content link, `<main id="main-content" tabindex="-1">` around `<router-outlet>`, focus management on `NavigationEnd`, and visible focus styles (see `../RockPaperScienceUi/src/app/app.component.ts`). Current `AppComponent` has no landmark elements and no focus target.
- ✅ **Naming consistency.** Standardize on `app-hmr-*` selectors (or `hmr-*`), update ESLint prefix accordingly, and run Prettier across the repo.

---

## 5. UI, content, and product completeness — ✅ COMPLETED (2026-12-30)

- ✅ **Finish or remove placeholder pages.** `/blog` (`blog.component.html`: `<p>blog works!</p>`) and `/projects` (`projects.component.html`: `<p>projects works!</p>`) are linked from the navbar while displaying Angular scaffolding text. Either build them out (project cards / links to `RockPaperScienceUi` articles), or remove those nav entries until there is content. A "Blog" nav item pointing to an empty placeholder is a visible defect on the live site.
- ✅ **Fix the 404 page.** `no-page.component.html` is only an empty `<div class="no-page-image">` with an 800px remote background; add a visible "Page not found" heading, message, and link back home, and host `footprints.jpeg` locally (see `../RockPaperScienceUi/src/app/no-page/`).
- ✅ **CV content and copy fixes.**
  - `cv.component.html:46`: "into into" typo; line 61: "Javascript" → "JavaScript".
  - `cv.component.html:42`: "2022 onwards" — verify and update role dates/current-employer status as of 2026.
  - `cv.component.html:58-65`: extra indentation on GHD `<li>` elements.
  - `index.html:16`: footer copyright still says `2023` → update to `2026` (matches `../RockPaperScienceUi/src/app/app.component.html`).
  - `contact.component.html:5` lists `bennettedmund@gmail.com` while the footer links `edmund@huginnmuninnresearch.com`; confirm the intended public address and make the contact email a `mailto:` link.
- ✅ **Home page polish.** Add call-to-action links to CV / Projects / Contact and keep `<h1>` + semantic sections; consider a small hero introduction of the consultancy's services.
- ✅ **Cross-site coherence.** Both apps are Huginn Muninn Research properties; align footer branding, fonts, favicons, and the link to `rockpaperscience.co.uk` (CNAME confirmed in `../RockPaperScienceUi/CNAME`). Longer term, consider sharing a small design-token/stylesheet package or extracting common navbar/footer components.

---

## 6. Repo hygiene and documentation — ✅ COMPLETED (2026-12-30)

- ✅ **Rewrite `README.md`.** It is still Angular CLI 11 boilerplate (references `--prod`, removed in Angular 12, and Protractor). Document prerequisites (Node 24, Chrome), scripts, project structure, Docker/nginx deployment, CI, and accessibility — following `../RockPaperScienceUi/README.md`.
- ✅ **Formatting & editor config.** Add Prettier 3 config (`.prettierrc`, `.prettierignore`), `format`/`format:check` scripts, and `build:prod`/`test:ci` ergonomics scripts as in `../RockPaperScienceUi/package.json`. Verify `.editorconfig` matches the chosen formatting.
- ✅ **Follow-up tests.** Once the quality gates are green, add Playwright smoke tests for routes, navbar collapse on mobile, and 404; consider a simple Lighthouse/accessibility check in CI.

---

## Suggested priority order

1. ✅ **Unblock quality gates:** ESLint, unit tests, `test:ci`, Playwright, CI on PRs. *(Completed 2026-12-30)*
2. ✅ **Fix deployment blockers:** migrated to GitHub Pages static hosting (eliminating the nginx SPA fallback bug, Dockerfile and Azure secrets), added PR CI and updated action versions. *(Completed 2026-12-30)*
3. ✅ **Modernize & secure:** Angular 22 LTS, TS 6, Node 24, removed unused deps + Bootstrap global JS, `npm audit --omit=dev` gate, local assets, external link `rel`. *(Completed 2026-12-30)*
4. ✅ **Refactor & polish:** standalone + lazy routes, `Collapse` in navbar, layout/CSS/footer/a11y cleanup, Prettier, naming consistency. *(Completed 2026-12-30)*
5. ✅ **Ship content & docs:** blog/projects pages, 404 message, CV/footer copy, SEO metadata, favicons, self-hosted fonts, axe accessibility checks, README rewrite. *(Completed 2026-12-30)*

## Reference implementations in `../RockPaperScienceUi`

| Concern | File(s) to mirror |
| --- | --- |
| Angular 22 upgrade, builders, scripts | `package.json`, `angular.json`, `tsconfig.json`, `src/main.ts`, `src/test.ts`, `src/polyfills.ts` |
| ESLint / Prettier | `eslint.config.js`, `.prettierrc`, `.prettierignore` |
| Standalone + lazy routes + titles | `src/app/app.routes.ts`, `src/app/app.component.*` |
| Navbar without direct DOM manipulation | `src/app/navbar/navbar.component.ts` |
| AlertService + HTTP error interceptor | `src/app/_services/alert.service.ts`, `src/app/_interceptors/http-error.interceptor.ts` |
| Tests / headless Karma / e2e | `karma.conf.js`, `playwright.config.ts`, `e2e/` |
| Static hosting, CI, security headers, nginx | `.github/workflows/ci.yaml`, `.github/workflows/deploy.yaml`, `nginx.conf`, `nginx-security-headers.conf` |
| Footer layout, 404 page, SEO metadata | `src/styles.css`, `src/app/no-page/`, `src/index.html` |
| Docs & hygiene | `README.md`, `.gitignore`, `recommendations.md` |

## Follow-up (outside initial scope)

- One-time GitHub Pages setup: set **Source: GitHub Actions** and configure the custom domain `huginnmuninnresearch.com` plus DNS/Enforce HTTPS under repository Settings → Pages (Actions deployments ignore `CNAME` files). Confirm the first `deploy.yaml` run succeeds.
- ✅ **Updated CV applied (2026-12-30):** CV page rebuilt from `EdmundBennettCv_20250516.pdf` (summary, skills, employment history, academic training) with a downloadable PDF at `src/assets/EdmundBennettCv_20250516.pdf`; `/projects` descriptions aligned with the new CV.
- Cross-repo design-token/component sharing with `../RockPaperScienceUi` (would require changes in both repositories).
- Revisit CSP `style-src 'unsafe-inline'` if Angular component styles are ever externalised.
