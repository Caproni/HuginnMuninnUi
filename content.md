# Content recommendations: Huginn // Muninn

Practical suggestions for new and improved content on `huginnmuninnresearch.com`, based on the current site, the May 2025 CV, and the linked [Rock Paper Science](https://rockpaperscience.co.uk) publication.

**Status (updated 2026-12-30):** ✅ **All recommendations implemented.** Summary of decisions:
- LinkedIn profile confirmed as `https://www.linkedin.com/in/edmundgeorgebennett` and added to `/about`, JSON-LD and the capability statement PDF.
- Response expectation phrased as "I aim to reply to enquiries within two working days" — adjust if you cannot keep this.
- The enquiry form is mailto-generated (no backend, no third-party form service) so it works on GitHub Pages without secrets; see `/privacy`.
- Topic filters added to `/blog`; the "Latest from Rock Paper Science" block and "Selected work" strip added to the home page.
- An author bio linking back to Huginn // Muninn was added to `../RockPaperScienceUi/src/app/blog-detail/blog-detail.component.html` (uncommitted in that repo). `rel="canonical"` was not needed because this site links to Rock Paper Science articles rather than duplicating their text.

## 1. Positioning and tone

The site currently says *what* the consultancy does, but not *why it is different*. The CV gives a strong, defensible positioning: senior technical leadership that connects analytical rigour (PhD physics, statistics) with commercial delivery (a pipeline-integrity capability estimated at £16m in new annual revenue streams).

**Recommended positioning statement (draft):**

> *Independent technical consultancy turning difficult data and physics problems into software and predictive services that survive contact with production.*

**Voice:** plain, specific and evidence-led. The CV's phrase "intellectual honesty and the principle of least action in the pursuit of a solution" is a distinctive voice — use it. Avoid generic "AI-powered, end-to-end, best-in-class" language; name the methods, constraints and outcomes instead.

**Audience:** technical decision-makers (CTOs, data/engineering leaders, R&D heads) in energy, engineering, maritime and defence.

---

## 2. High-priority content — ✅ COMPLETED (2026-12-30)

### 2.1 Sharpen the home page
- Replace the generic hero subtext with the positioning statement above plus **two or three concrete proof points** drawn from the CV, e.g.:
  - "£16m/yr new revenue streams from a predictive pipeline-integrity capability"
  - "Software serving 60M+ users in public service"
  - "PhD-level physics and statistics applied to industrial problems"
- Add a short **"Selected work" strip** with three links into `/projects` so visitors see evidence before reaching the CV.
- Add a single clear primary CTA ("Discuss a project" → `/contact`) and demote the others.

### 2.2 Turn `/projects` into real case studies
The current six cards are a good index, but each is only one paragraph. Add dedicated case-study pages (`/projects/<slug>`) for two or three flagship engagements, using a consistent structure:

1. **Context & constraint** — what the client/industry needed and why it was hard (anonymised if required).
2. **Approach** — architecture, data, models, validation strategy and how trade-offs were made.
3. **Outcome** — measurable result or deliverable, plus what was learned.
4. **Stack & methods** — e.g. Python, ML pipelines, cross-validation, RESTful APIs, dashboards, Azure/Kubernetes.

Candidate case studies from the CV:
| Slug | Subject | Angle |
| --- | --- | --- |
| `pipeline-integrity-predictive-analytics` | ROSEN predictive models for unpiggable pipelines | From research prototype to commercial capability; data engineering + ML deployment; failure mechanisms |
| `automated-report-creator` | GHD Digital software product | Turning repetitive expert reporting into a product used by clients |
| `maritime-rigid-body-simulation` | SEA defence research | Experimental design, simulation and analysis of trial data |
| `wind-energy-techno-economic-modelling` | GHD UK wind investments | Analytical rigour applied to capital decisions |

Keep client names only where permission exists; "a major European pipeline operator" is safer than naming a client unasked.

### 2.3 Add a "Services" or "How we work" section
A short section (either on the home page or a dedicated `/services` route) covering:
- **Software & data engineering** — architectures, pipelines, APIs, deployment (Python, Java, SQL, Docker, Kubernetes, Azure/GCP).
- **Data science & AI** — predictive modelling, LLMs for document/report workflows, dashboards, train/test and cross-validation discipline.
- **Physics & engineering simulation** — rigid-body dynamics, experimental design, uncertainty and validation against trials.
- **Engagement models** — advisory sprint, embedded technical leadership, end-to-end delivery; what a first two-week diagnostic looks like.

This answers "what could I hire you for?" much faster than a 2,000-word CV.

### 2.4 Add an About / origin page
A short `/about` page would give the brand a story and make the site feel human:
- Why "Huginn // Muninn" (the ravens of thought and memory in Norse mythology) suits a consultancy built on analysis and institutional memory.
- Working principles: intellectual honesty, least action (balancing effort against value and opportunity cost), practical collaboration, "fail fast / client first" (PSM I).
- Add the **LinkedIn link** mentioned in the CV footer — currently absent from the site.

---

## 3. Medium-priority content — ✅ COMPLETED (2026-12-30)

### 3.1 Connect the site more closely to Rock Paper Science
`/blog` already highlights six curated essays generated from `../RockPaperScienceUi/src/assets/blogs.json` (`npm run content:generate`). Extend this with:
- A **"Latest from Rock Paper Science"** block on the home page (3 most recent titles).
- Topic filters on `/blog` (climate, computing & code, physics, etc.) or a link to the full catalogue.
- A short **author bio** on Rock Paper Science linking back to Huginn // Muninn, with `rel="canonical"` on duplicated article pages to avoid search-index duplication.

### 3.2 Improve contact conversion
- Replace the plain email link with a **project enquiry form** (a static-form provider such as Formspree or a mailto-generated structured brief — no backend needed for GitHub Pages), plus the direct email as a fallback.
- Add a **"What to include in a first message"** checklist: the problem, data availability, timescale, constraints and decision-maker.
- State a response expectation (e.g. "I reply to enquiries within two working days") only if you can keep it.

### 3.3 Add a capability statement PDF
A one-page capability statement (distinct from the personal CV) suitable for procurement, bid teams and introductions: positioning, four capability areas, domain experience, two proof points and contact details. Keep it in `src/assets/` alongside the CV PDF.

### 3.4 Metadata and discovery
- Add `og:image` (a 1200×630 branded image) so links shared on LinkedIn/Twitter render well; currently only text OG tags exist.
- Add `sitemap.xml` and `robots.txt` to the site root for GitHub Pages.
- Add `application/ld+json` `Organization` / `Person` structured data with the same email and location as the Contact page.

---

## 4. Supporting and maintenance content — ✅ COMPLETED (2026-12-30)

| Item | Recommendation |
| --- | --- |
| **Accessibility statement** | Short page noting WCAG 2 AA intent, keyboard navigation, skip link and how to report a barrier (axe-core runs on every route in CI). |
| **Privacy note** | Only needed if an enquiry form or analytics is added; keep it short and specific. |
| **CV ↔ PDF sync** | The HTML CV (`/cv`) and `src/assets/EdmundBennettCv_20250516.pdf` are maintained separately. Treat the PDF as the source of truth on role/date changes and update both together. |
| **Review cadence** | Review roles, dates, proof points and blog highlights every quarter; avoid "2022 – present" silently going stale. |
| **Images & alt text** | Keep all images local in `src/assets/` with descriptive alt text; company logos are decorative next to headings — consider `alt=""` for logos to reduce screen-reader noise. |
| **No unapproved details** | Do not publish the street address or phone number from the CV PDF, client names, or confidential figures without permission. Keep `edmund@huginnmuninnresearch.com` as the single public contact address. |

---

## 5. Suggested order

1. **Home page copy + proof points** — highest impact, lowest effort, no new routes.
2. **Two flagship case studies** — strongest evidence for prospective clients; reuse CV facts without inventing client details.
3. **Services / how-we-work block** — converts interest into enquiries.
4. **About page + LinkedIn link** — brand story and trust.
5. **Contact enquiry form + OG image + sitemap** — conversion and sharing polish.
6. **Rock Paper Science cross-promotion & capability statement PDF** — ecosystem and procurement support.

---

## Draft copy snippets

**Home hero alternative (short):**
> *We turn hard data and physics problems into production software.*
> Principal-led consultancy in predictive analytics, simulation and data engineering — from architecture to deployed capability.

**Case-study template:**
> **Challenge** — What was failing or too slow, and what constraints mattered?
> **Approach** — Data, models, architecture, validation, and the trade-offs we chose.
> **Result** — What shipped, what changed, and what we would do differently.

**Contact page intro:**
> *Tell me what you are trying to decide, build or fix. A short note on the problem, the data you have and your timescale is enough to start.*
