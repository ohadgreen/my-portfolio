# Ohad Green Portfolio Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A bilingual (English/Hebrew, RTL) static portfolio site for Ohad Green, presenting three projects, services, experience and contact, deployed free on Cloudflare Pages.

**Architecture:** Astro static site with i18n routing (`/en/…`, `/he/…`). Copy lives in typed data files and a Markdown content collection, one file per project per language. Media (screenshots, MP4 loops, X-Caps concept screens, diagrams, CV PDF, OG images) is produced by small Node scripts that drive the installed Chrome through Playwright, and the output is committed. Playwright e2e tests run against `astro preview`.

**Tech Stack:** Astro (latest major at scaffold time, TypeScript strict), `@astrojs/sitemap`, `@fontsource-variable/rubik` (self-hosted, Latin + Hebrew), Vitest, `@playwright/test` (channel `chrome`, so no browser download), `ffmpeg-static`, `mermaid` (rendered in a page by Playwright). **npm**, not pnpm: pnpm 12 blocks the postinstall scripts of `sharp` and `ffmpeg-static`.

**Spec:** `docs/superpowers/specs/2026-12-21-portfolio-site-design.md`

## Global Constraints

- Repo root: `C:\Users\ohad.green_novidea\IdeaProjects\ohad-portfolio`. All paths below are relative to it.
- Static output only (`output: 'static'`), `trailingSlash: 'always'`, `site` from env `SITE_URL`, defaulting to `https://ohad-portfolio.pages.dev`.
- Locales are exactly `en` and `he`; every page exists in both (content parity). `he` pages: `<html lang="he" dir="rtl">`; `en`: `<html lang="en" dir="ltr">`.
- Layout CSS uses logical properties only (`margin-inline-*`, `padding-inline-*`, `inset-inline-*`, `text-align: start/end`). No `left`/`right` in layout rules.
- Inside Hebrew text, tech names, code identifiers, URLs, emails, dates and prices are wrapped in `<bdi>` or `dir="ltr"`.
- Contact values, verbatim: email `ohad.green@gmail.com` (as `mailto:`), LinkedIn `https://www.linkedin.com/in/ohad-green-4893a91/`, GitHub `https://github.com/ohadgreen`. **No phone number anywhere** (site, CV PDF, OG images).
- Project links, verbatim: Sentimentor live `https://ytsentimentor.com/` (note: "Sign in with Google to try it"), source `https://github.com/ohadgreen/sentimentor-3m`. Spot My Kid store `https://chromewebstore.google.com/detail/spot-my-kid/hfgjpjadfihoccdaddiodopeepcpdjeo`, source `https://github.com/ohadgreen/WA-Face-Detector`. X-Caps: no live link; source `https://github.com/ohadgreen/ACS-Backend` **only if Ohad confirms it is public** (spec §12). Otherwise omit.
- Novidea role dates: *Sep 2024 – Dec 2026*. Availability badge: "Open to full-time roles and freelance projects · available from January 2027" (switches to "available now" on 1 Jan 2027).
- X-Caps always shows the badge "In progress: backend complete, mobile app in design", and its screens are captioned "Design concept". Mockup names, prices and ratings are fictional.
- External links: `target="_blank" rel="noopener"`. Every `<img>` has an `alt` attribute (empty only if decorative).
- MP4 loops: H.264, ≤ 20 s, ≤ 5 MB, no audio, `muted loop playsinline preload="metadata"` with a poster. Autoplay only when `prefers-reduced-motion` is not `reduce`.
- Font: Rubik variable, self-hosted (no requests to Google Fonts).
- Commits: conventional prefixes, ending with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- **Human gates** (stop and wait for Ohad): Gate A after Task 2 (main page look, both languages); Gate B in Task 5 (X-Caps screens 1 and 4 plus imagery); Gate C in Task 7 (all Hebrew copy). Pushing to GitHub needs Ohad's explicit OK. Ohad creates the GitHub repo, the Cloudflare account and the Pages project himself.

## Review Focus

- **Mixed-direction text in Hebrew.** Date ranges, ₪ prices and tech names inside RTL sentences must not reorder ("Sep 2024 – Dec 2026" must not read backwards). Pinned in Task 2 (experience dates) and Task 5 (prices in concept screens).
- **Narrow phones (360 px).** No horizontal scroll on any page in either language, since recruiters open links on phones. Pinned in Task 2, then extended to all routes in Task 4.
- **Root URL with JavaScript off.** `/` must still land on `/en/` (noscript meta refresh). Pinned in Task 1.
- **Explicit deep links beat the stored preference.** A visitor with `he` stored who opens a shared `/en/projects/sentimentor/` link stays in English. Only `/` uses the stored choice. Pinned in Task 1.
- **Link previews.** `og:image` and canonical/`hreflang` URLs must be absolute (`https://…`), or LinkedIn/WhatsApp previews break. Pinned in Task 6.

---

## File Structure

```
astro.config.mjs            i18n, site, trailingSlash, sitemap
package.json                scripts: dev, build, preview, test:unit, test:e2e, mockups, diagrams, capture, video
vitest.config.ts            unit tests in tests/unit
playwright.config.ts        e2e in tests/e2e, channel chrome, webServer = build + preview :4321
src/i18n/locale.ts          LOCALES, Locale, Localized<T>, isLocale, dirOf, otherLocale, switchLangPath, pickLocale
src/i18n/ui.ts              UI strings { en: {...}, he: {...} }, UiKey, t()
src/data/profile.ts         name, headline, contact links, availability state
src/data/experience.ts      roles (Localized text + ISO-ish date strings) + education
src/data/services.ts        3–4 offerings with one evidence line each
src/content.config.ts       `projects` collection schema
src/content/projects/{en,he}/{sentimentor,spot-my-kid,x-caps}.md   card frontmatter + case-study body
src/layouts/BaseLayout.astro         <html lang dir>, meta, hreflang, OG, font, global.css
src/components/*.astro      Header, LangSwitch, Hero, ProjectCard, ProjectMedia, Services, Experience, About, Contact
src/styles/global.css       tokens (accent, neutrals, spacing), logical-property layout
src/pages/index.astro       root: picks locale → location.replace; noscript refresh → /en/
src/pages/[lang]/index.astro               main page
src/pages/[lang]/projects/[slug].astro     case study
src/pages/404.astro                        bilingual 404
src/pages/cv-print.astro                   print CV (noindex, excluded from sitemap)
src/pages/og-card/[lang].astro             1200×630 OG card (noindex, excluded)
src/assets/                profile.webp, spot-my-kid/*, sentimentor/*, x-caps/{en,he}/*.png, diagrams/*.svg
src/diagrams/{sentimentor,x-caps}.mmd      Mermaid sources
public/media/              *.mp4 + *-poster.jpg
public/cv/Ohad-Green-CV.pdf, public/og/{en,he}.png, public/robots.txt, public/favicon.svg
mockups/x-caps/            index.html, styles.css, strings.js, img/   (concept screens, not deployed)
scripts/lib/browser.mjs    launchChrome(), withPreviewServer(fn)
scripts/export-mockups.mjs, render-diagrams.mjs, capture-site.mjs, compress-video.mjs
tests/unit/*.test.ts, tests/e2e/*.spec.ts
.github/workflows/ci.yml
```

---

### Task 1: Scaffold, locale core, base layout and root redirect

**Files:**
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `vitest.config.ts`, `playwright.config.ts`, `.gitignore` (node_modules, dist, .astro, test-results, playwright-report), `.nvmrc` (`22`)
- Create: `src/i18n/locale.ts`, `src/i18n/ui.ts`, `src/layouts/BaseLayout.astro`, `src/styles/global.css`, `src/pages/index.astro`, `src/pages/[lang]/index.astro` (placeholder `<h1>` only)
- Move: `source-assets/profile.webp` → `src/assets/profile.webp`
- Test: `tests/unit/locale.test.ts`, `tests/e2e/routing.spec.ts`

**Interfaces:**
- Produces:
  - `LOCALES = ['en','he'] as const`, `type Locale`, `type Localized<T = string> = Record<Locale, T>`
  - `isLocale(s: string): s is Locale`, `dirOf(l: Locale): 'ltr' | 'rtl'`, `otherLocale(l: Locale): Locale`
  - `switchLangPath(pathname: string, target: Locale): string`: swaps the first path segment
  - `pickLocale(stored: string | null, navigatorLanguages: readonly string[]): Locale`
  - `ui: Record<Locale, Record<UiKey, string>>`, `t(locale: Locale, key: UiKey): string`
  - `BaseLayout` props: `{ locale: Locale; title: string; description: string; path: string /* path without locale prefix, e.g. '/projects/x-caps/' */; noindex?: boolean }`
  - `STORAGE_KEY = 'lang'` (localStorage key), exported from `locale.ts`

- [ ] **Step 1: Scaffold.** Run `npm create astro@latest . -- --template minimal --typescript strict --install --no-git --skip-houston`, then `npm i @astrojs/sitemap @fontsource-variable/rubik` and `npm i -D vitest @playwright/test`. Record the resolved Astro major in the commit message. Configure `astro.config.mjs`: `site: process.env.SITE_URL ?? 'https://ohad-portfolio.pages.dev'`, `trailingSlash: 'always'`, `i18n: { locales: ['en','he'], defaultLocale: 'en', routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false } }`. Playwright: `use: { baseURL: 'http://localhost:4321', channel: 'chrome' }`, `webServer: { command: 'npm run build && npm run preview -- --port 4321', port: 4321, reuseExistingServer: !process.env.CI }`.

- [ ] **Step 2: Write the failing unit tests** in `tests/unit/locale.test.ts`:

```ts
expect(switchLangPath('/en/', 'he')).toBe('/he/');
expect(switchLangPath('/he/projects/x-caps/', 'en')).toBe('/en/projects/x-caps/');
expect(pickLocale('he', ['en-US'])).toBe('he');          // stored wins
expect(pickLocale(null, ['he-IL', 'en'])).toBe('he');
expect(pickLocale(null, ['iw'])).toBe('he');              // legacy Hebrew code
expect(pickLocale('fr', ['de-DE'])).toBe('en');           // invalid stored, no match → en
expect(dirOf('he')).toBe('rtl');
expect(Object.keys(ui.he).sort()).toEqual(Object.keys(ui.en).sort()); // UI parity
```

- [ ] **Step 3: Run** `npx vitest run tests/unit/locale.test.ts`. Expected: FAIL (module not found).

- [ ] **Step 4: Implement `src/i18n/locale.ts` and `src/i18n/ui.ts`** to the interfaces above. Seed `ui` with `nav.projects`, `nav.services`, `nav.experience`, `nav.contact`, `lang.switch` (en: `עברית`, he: `English`); later tasks add keys.

- [ ] **Step 5: Run** the unit tests. Expected: PASS.

- [ ] **Step 6: Write the failing e2e tests** in `tests/e2e/routing.spec.ts`:
  - `/en/` has `html[lang=en][dir=ltr]`; `/he/` has `html[lang=he][dir=rtl]`.
  - Both have `link[rel=alternate][hreflang=en]`, `[hreflang=he]` and `[hreflang=x-default]`, each with an absolute `https://` href pointing to the counterpart path.
  - `/` with `locale: 'he-IL'` → URL ends `/he/`; with `'en-US'` → `/en/`.
  - `/` with `javaScriptEnabled: false` → URL ends `/en/` (Review Focus).
  - With `localStorage.lang = 'he'` (set via `addInitScript`), `goto('/en/')` stays on `/en/` (Review Focus: deep link beats stored preference).

- [ ] **Step 7: Run** `npx playwright test tests/e2e/routing.spec.ts`. Expected: FAIL.

- [ ] **Step 8: Implement.**
  - `BaseLayout.astro`: `<html lang dir>`, Rubik import, `global.css`, canonical plus the three alternates built with `new URL(..., Astro.site)`, `<slot/>`.
  - `src/pages/[lang]/index.astro`: `getStaticPaths` over `LOCALES`.
  - `src/pages/index.astro`: a bundled `<script>` that calls `location.replace('/' + pickLocale(localStorage.getItem(STORAGE_KEY), navigator.languages) + '/')`, plus `<noscript><meta http-equiv="refresh" content="0; url=/en/"></noscript>`.
  - `global.css`: tokens and a reset using logical properties.

- [ ] **Step 9: Run** `npx vitest run && npx playwright test`. Expected: all PASS.

- [ ] **Step 10: Commit** (`git init` already done): `feat: scaffold Astro site with en/he routing and locale helpers`.

---

### Task 2: Main page with real copy (both languages) → Gate A

**Files:**
- Create: `src/data/profile.ts`, `src/data/experience.ts`, `src/data/services.ts`, `src/content.config.ts`, `src/content/projects/{en,he}/{sentimentor,spot-my-kid,x-caps}.md` (frontmatter now, body in Task 4)
- Create: `src/components/{Header,LangSwitch,Hero,ProjectCard,ProjectMedia,Services,Experience,About,Contact}.astro`
- Modify: `src/pages/[lang]/index.astro`, `src/i18n/ui.ts`, `src/styles/global.css`
- Test: `tests/unit/content.test.ts`, `tests/e2e/main-page.spec.ts`

**Interfaces:**
- Consumes: Task 1 `Locale`, `Localized`, `t`, `switchLangPath`, `STORAGE_KEY`, `BaseLayout`.
- Produces:
  - `profile: { name: Localized; headline: Localized; email: string; linkedin: string; github: string; availability: 'from-jan-2027' | 'now' }`
  - `experience: Array<{ company: string; role: Localized; start: string /* 'YYYY-MM' */; end: string | null; summary: Localized; tech: string[] }>` (newest first), plus `education: Localized`
  - `services: Array<{ id: string; title: Localized; evidence: Localized }>` (3–4 entries)
  - `projects` collection: frontmatter `{ slug: 'sentimentor' | 'spot-my-kid' | 'x-caps'; order: number; title: string; tagline: string; points: string[] /* 3–4 */; tags: string[]; status: 'live' | 'in-progress'; links: { live?: string; liveNote?: string; store?: string; source?: string }; media: Media }`
  - `Media = { kind: 'video'; src: string; poster: string; alt: string } | { kind: 'images'; images: ImageMetadata[]; alt: string[]; caption?: string }`
  - `ProjectMedia.astro` props `{ media: Media }`: renders a video or images. Task 3 adds the playback behaviour.
  - `formatMonth(ym: string, locale: Locale): string` in `src/i18n/locale.ts` (en `Sep 2024`, he `ספט׳ 2024` via `Intl.DateTimeFormat`)

- [ ] **Step 1: Write the failing unit tests** in `tests/unit/content.test.ts`. They read `src/content/projects` from disk with `fs` and parse frontmatter with `gray-matter` (add it as a dev dependency):
  - Each of the 3 slugs exists in both `en/` and `he/` (parity).
  - `points.length` is between 3 and 4 in every file.
  - `x-caps` has `status: in-progress` and no `links.live`.
  - `experience[0].company === 'Novidea'`, `start === '2024-09'`, `end === '2026-12'`.
  - `formatMonth('2024-09','en') === 'Sep 2024'`.
  - `profile.email === 'ohad.green@gmail.com'`.

- [ ] **Step 2: Run** `npx vitest run tests/unit/content.test.ts`. Expected: FAIL.

- [ ] **Step 3: Write the content.** Write the data files and the six project frontmatter files from the spec §1–2, §6 and the CV (`C:\Users\ohad.green_novidea\Documents\personal\Ohad Green CV.docx`; extract its text with a `zipfile` read of `word/document.xml`). Draft the Hebrew yourself in natural, non-literal Hebrew (Gate C reviews it). Until Tasks 3 and 5 provide media, use `kind: 'images'`:
  - Spot My Kid: `src/assets/spot-my-kid/panel-review-matches.png` (move all of `source-assets/spot-my-kid/` there).
  - Sentimentor: `src/assets/sentimentor/placeholder.png`, a Playwright screenshot of the public `https://ytsentimentor.com/` landing page at 1280×800.
  - X-Caps: a neutral placeholder with caption `t('xcaps.concept')`.

- [ ] **Step 4: Implement `content.config.ts` and the components.**
  - Section order: Header, Hero, Projects (sorted by `order`), Services, Experience, About, Contact.
  - Hero: photo, name, headline, availability badge (`t('availability.'+profile.availability)`), and buttons *Get in touch* (`#contact`) and *Download CV* (`/cv/Ohad-Green-CV.pdf`).
  - `LangSwitch`: `<a href={switchLangPath(Astro.url.pathname, other)} hreflang={other} data-lang={other}>`, whose click handler stores `STORAGE_KEY`.
  - Experience dates are rendered inside `<bdi class="role-dates">`.
  - ProjectCard: live link + note, store link, source link, `Read the case study →` (`/${locale}/projects/${slug}/`). The X-Caps badge uses `t('xcaps.badge')`. The arrow glyph flips in RTL via `transform: scaleX(-1)` under `[dir=rtl]`.
  - Visual direction per spec §8: pick the accent from the profile photo's palette and record it as `--accent` in `global.css`.

- [ ] **Step 5: Run** the unit tests. Expected: PASS.

- [ ] **Step 6: Write the failing e2e tests** in `tests/e2e/main-page.spec.ts`, run for both `/en/` and `/he/`:
  - Contact has links with hrefs exactly `mailto:ohad.green@gmail.com`, the LinkedIn URL and `https://github.com/ohadgreen`.
  - Page text does not match `/\+?972|0?52[\s-]?676[\s-]?9977/`.
  - Exactly 3 project cards, and the X-Caps card contains `t(locale,'xcaps.badge')` and `t(locale,'xcaps.concept')`.
  - The Sentimentor card shows `t(locale,'sentimentor.liveNote')`.
  - The Novidea `.role-dates` element is a `bdi` (Review Focus: mixed direction).
  - The lang-switch href equals the counterpart path.
  - At viewport 360×740, `document.documentElement.scrollWidth <= 360` (Review Focus: narrow phones).
  - Every `img` has an `alt` attribute.
  - Every `a[target=_blank]` has `rel` containing `noopener`.

- [ ] **Step 7: Run** `npx playwright test tests/e2e/main-page.spec.ts`. Expected: FAIL, then implement until PASS.

- [ ] **Step 8: Commit:** `feat: main page sections with en/he content`.

- [ ] **Step 9: Gate A.** Capture full-page screenshots of `/en/` and `/he/` at 1280 px and 390 px wide into `review/` (gitignored). Show them to Ohad and **stop until he approves the look**. Apply his changes and commit each round: `style: …`.

---

### Task 3: Project media: screenshots, MP4 loops, playback behaviour

**Files:**
- Create: `scripts/compress-video.mjs`, `src/assets/spot-my-kid/*` (in place since Task 2), `public/media/`
- Modify: `src/components/ProjectMedia.astro`, `src/content/projects/{en,he}/{sentimentor,spot-my-kid}.md`
- Test: `tests/unit/media.test.ts`, `tests/e2e/media.spec.ts`

**Interfaces:**
- Consumes: the Task 2 `Media` type and `ProjectMedia` props.
- Produces: `node scripts/compress-video.mjs <input> <name>` writes `public/media/<name>.mp4` and `public/media/<name>-poster.jpg`.

Plan deviation from spec §10 ("Sentimentor screenshots captured by Claude"): the live app sits behind Google sign-in, which automation cannot pass. **Ohad records both MP4s** with the Windows Snipping Tool (screen recording, ≤ 20 s, no audio). Ask him for `sentimentor` and, optionally, `spot-my-kid`. Until a file arrives, the card keeps its images media.

- [ ] **Step 1: Write the failing unit test** in `tests/unit/media.test.ts`: for every `public/media/*.mp4`, the size is ≤ 5 × 1024 × 1024 bytes and a matching `-poster.jpg` exists. The test passes vacuously while the folder is empty, so the meaningful run is in Step 5.

- [ ] **Step 2: Implement `scripts/compress-video.mjs`** using `ffmpeg-static` (`npm i -D ffmpeg-static`). Run it with `execFile` and an argument array:
  - Video: `-y -i <in> -t 20 -an -vf scale='min(1280,iw)':-2 -c:v libx264 -crf 28 -preset slow -pix_fmt yuv420p -movflags +faststart`.
  - Poster: `-ss 1 -frames:v 1 -q:v 3`.
  - If the output exceeds 5 MB, retry with `-crf 32`.

- [ ] **Step 3: Write the e2e tests** in `tests/e2e/media.spec.ts`, on `/en/`. Each test calls `test.skip(await page.locator('video[data-loop]').count() === 0, 'no video media yet')`, so they go live in Step 5:
  - With `reducedMotion: 'reduce'`, after scrolling the card into view the `video` has `paused === true` and the `controls` attribute.
  - With `reducedMotion: 'no-preference'`, after scrolling into view `paused === false`.
  - The `video` has `muted`, `loop`, `playsinline`, `preload="metadata"` and a `poster`.

- [ ] **Step 4: Implement the playback** in `ProjectMedia.astro`: render the video *without* the `autoplay` attribute. A bundled script finds `video[data-loop]`: if `matchMedia('(prefers-reduced-motion: reduce)').matches`, it sets `controls`. Otherwise an `IntersectionObserver` calls `play()` when the video enters the viewport and `pause()` when it leaves. Images media renders `<Image>` (Astro assets) with `widths` for responsive sizes.

- [ ] **Step 5: When Ohad delivers the recordings**, run `node scripts/compress-video.mjs <file> sentimentor` (and `spot-my-kid`), switch those cards' `media` to `kind: 'video'`, then run `npx vitest run && npx playwright test`. Expected: PASS.

- [ ] **Step 6: Commit:** `feat: project media with reduced-motion aware MP4 loops`.

---

### Task 4: Case study pages and architecture diagrams

**Files:**
- Create: `src/pages/[lang]/projects/[slug].astro`, `src/diagrams/sentimentor.mmd`, `src/diagrams/x-caps.mmd`, `scripts/lib/browser.mjs`, `scripts/render-diagrams.mjs`, `src/assets/diagrams/{sentimentor,x-caps}.svg`, `src/pages/404.astro`
- Modify: the bodies of `src/content/projects/{en,he}/*.md`
- Test: `tests/e2e/case-studies.spec.ts`

**Interfaces:**
- Consumes: the `projects` collection and `BaseLayout`.
- Produces:
  - `launchChrome(): Promise<Browser>`, which calls `chromium.launch({ channel: 'chrome' })`.
  - `withPreviewServer<T>(fn: (baseUrl: string) => Promise<T>): Promise<T>`, which wraps Astro's `preview()` JS API on port 4322 and stops the server in `finally`.
  - `npm run diagrams` renders every `src/diagrams/*.mmd` file to `src/assets/diagrams/*.svg`. It loads `node_modules/mermaid/dist/mermaid.esm.min.mjs` into a blank page and calls `mermaid.render`.

- [ ] **Step 1: Write the failing e2e tests** in `tests/e2e/case-studies.spec.ts`, for each slug × locale:
  - The page returns 200, has `html[lang]`/`[dir]` right, and has an `h1` equal to the frontmatter title.
  - It contains a "back to projects" link to `/${locale}/#projects`.
  - The Sentimentor and X-Caps pages contain an `img` whose src includes `diagrams`.
  - The X-Caps page contains the "Design concept" caption.
  - The 360 px no-horizontal-scroll check from Task 2 now runs over **all** routes (Review Focus).
  - `/nope/` serves the 404 page, which has links to both `/en/` and `/he/`.

- [ ] **Step 2: Run.** Expected: FAIL.

- [ ] **Step 3: Write the diagram sources and render them.**
  - Sentimentor: copy the Mermaid block from `C:\Users\ohad.green_novidea\IdeaProjects\sentimentor-mmm\docs\interview\architecture-talk.md` §1.
  - X-Caps: write a flowchart of `Customer app / Operator app → NestJS API → Postgres+PostGIS, Redis, BullMQ worker (ffmpeg, push, scheduler tick) → S3-compatible storage (presigned)`, from `C:\Users\ohad.green_novidea\code\ACS\Backend\AGENTS.md`.
  - Diagram labels stay in English in both languages.
  - Run `npm run diagrams`.

- [ ] **Step 4: Write the case-study bodies** (en, then he) per spec §6:
  - Sentimentor: from `architecture-talk.md`, covering problem, components, the two flows, key decisions, and honest gaps.
  - Spot My Kid: from `C:\Users\ohad.green_novidea\code\face-recog-extension\class-photo-filter\classphotos\README.md`. Use the four `src/assets/spot-my-kid/` screenshots.
  - X-Caps: from `AGENTS.md` and `photographer-app-design.md`. Present it as the athlete/photographer marketplace, and say the backend was designed around drone operators. Include "what's next" (the mobile app, and a payment gateway for Israel). The concept screens are added in Task 5.
  - Never include Novidea or customer details beyond the CV-level text.

- [ ] **Step 5: Implement `[slug].astro`**: `getStaticPaths` over the collection entries (`params: { lang, slug }`), render the body, and add the back link and the project's links.

- [ ] **Step 6: Run** `npx playwright test`. Expected: PASS.

- [ ] **Step 7: Commit:** `feat: case study pages with architecture diagrams`.

---

### Task 5: X-Caps concept app screens → Gate B

**Files:**
- Create: `mockups/x-caps/index.html`, `mockups/x-caps/styles.css`, `mockups/x-caps/strings.js`, `mockups/x-caps/img/` (approved imagery only), `scripts/export-mockups.mjs`
- Create (generated): `src/assets/x-caps/{en,he}/{01-nearby,02-book,03-ready,04-preview,05-unlocked}.png`
- Modify: `src/content/projects/{en,he}/x-caps.md` (card media + case study gallery)
- Test: `tests/unit/mockups.test.ts`, `tests/e2e/x-caps.spec.ts`

**Interfaces:**
- Consumes: `launchChrome()` from Task 4.
- Produces: `npm run mockups -- [--screens 1,4]` loads `file://…/mockups/x-caps/index.html?lang=<en|he>&screen=<n>` at viewport 390×844, `deviceScaleFactor: 2`, and screenshots the `.phone` element into `src/assets/x-caps/<lang>/<nn>-<name>.png`.

Screen content, fixed by spec §6:

| # | File | Content |
|---|---|---|
| 1 | `01-nearby` | Stylised SVG map of the Tel Aviv shoreline (no map tiles, to avoid licensing). Pins and list: "Gordon Beach · 3 available", "Hilton Beach · 1 available". |
| 2 | `02-book` | Photographer "Noa", ★ 4.9, 3 sample shots, session "Surf · 15 min", **₪120**, slot chips 10:15 / 10:30 (selected) / 10:45 / 11:00 |
| 3 | `03-ready` | Push-style card "Your session starts in 5 min · Noa is on the beach", primary button *I'm ready* |
| 4 | `04-preview` | 6-second clip frame with a diagonal "X-CAPS PREVIEW" watermark, 4 watermarked thumbnails, *Unlock full set ₪89* |
| 5 | `05-unlocked` | Full video + "24 photos", *Download* / *Share* |

- [ ] **Step 1: Settle the imagery with Ohad.** Ask whether he has his own surf photos. If not, propose 6–8 specific Unsplash photos (URL, photographer, size) and **download only after his OK**, into `mockups/x-caps/img/`.
  - Also ask whether `ohadgreen/ACS-Backend` is public. If yes, add `links.source` to both `x-caps.md` files.

- [ ] **Step 2: Write the failing unit test** in `tests/unit/mockups.test.ts`: all 10 PNGs exist, each is 780×1688 px (read the IHDR bytes 16–23), and the `en` and `he` versions of each screen differ (they are not byte-identical).

- [ ] **Step 3: Build screens 1 and 4.**
  - `strings.js` holds `{ en: {...}, he: {...} }`. `index.html` sets `dir` from `lang` and shows only `screen=n`.
  - Prices and times sit inside `<bdi>` (Review Focus: mixed direction).
  - The palette is ocean/sand, distinct from the site's `--accent`. Rubik is loaded from `../../node_modules/@fontsource-variable/rubik/index.css`.
  - Run `npm run mockups -- --screens 1,4`.

- [ ] **Step 4: Gate B.** Show Ohad screens 1 and 4 in both languages. **Stop until he approves the look.**

- [ ] **Step 5: Build screens 2, 3 and 5** in the approved style, then run `npm run mockups` (all 10).

- [ ] **Step 6: Write the failing e2e tests** in `tests/e2e/x-caps.spec.ts`:
  - The X-Caps card image on `/en/` has a src derived from `x-caps/en/`, and on `/he/` from `x-caps/he/`.
  - The case study has 5 screen images, each with a caption containing `t(locale,'xcaps.concept')`.

- [ ] **Step 7: Wire the screens in.** In `x-caps.md`, the card media is `kind: 'images'` with `01-nearby` and `04-preview`. The case-study body gets all five screens with alt text from `strings.js`. Run the tests. Expected: PASS.

- [ ] **Step 8: Commit:** `feat: X-Caps concept app screens (en/he)`.

---

### Task 6: CV PDF, OG images, sitemap and robots

**Files:**
- Create: `src/pages/cv-print.astro`, `src/pages/og-card/[lang].astro`, `scripts/capture-site.mjs`, `public/cv/Ohad-Green-CV.pdf`, `public/og/{en,he}.png`, `public/robots.txt`, `public/favicon.svg`
- Modify: `astro.config.mjs` (sitemap integration), `src/layouts/BaseLayout.astro` (OG/Twitter meta, `noindex`)
- Test: `tests/e2e/seo.spec.ts`, `tests/unit/artifacts.test.ts`

**Interfaces:**
- Consumes: `withPreviewServer`, `launchChrome`, `profile`, `experience`, `services`.
- Produces:
  - `npm run capture` runs `astro build`, then uses `withPreviewServer` to write `/cv-print/` as an A4 PDF (`page.pdf({ format: 'A4', printBackground: true })`) to `public/cv/Ohad-Green-CV.pdf`, and screenshots `/og-card/en/` and `/og-card/he/` at 1200×630 to `public/og/`.
  - Re-run `npm run capture` whenever experience or profile data changes.

- [ ] **Step 1: Write the failing tests.**
  - `tests/e2e/seo.spec.ts` (both locales):
    - `meta[property="og:image"]` content starts with `https://` and ends with `/og/<locale>.png`.
    - `og:locale` is `en_US` or `he_IL`.
    - `/cv-print/` and `/og-card/en/` have `meta[name=robots][content*=noindex]`.
    - `/sitemap-index.xml` lists the main page and case studies of both locales, and contains no `cv-print` or `og-card` URLs.
    - `/cv-print/` text does not match the phone regex from Task 2.
  - `tests/unit/artifacts.test.ts`: the PDF exists and starts with `%PDF`, and both OG PNGs are 1200×630.

- [ ] **Step 2: Run.** Expected: FAIL.

- [ ] **Step 3: Implement.**
  - `cv-print.astro`: a one-to-two page English CV from `profile`, `experience` (Novidea *Sep 2024 – Dec 2026*), `services` and education, with **no phone number**.
  - `og-card/[lang].astro`: photo, name, headline and availability.
  - Add `@astrojs/sitemap` with `i18n: { defaultLocale: 'en', locales: { en: 'en', he: 'he' } }` and a `filter` that excludes `cv-print` and `og-card`.
  - `robots.txt`: `Sitemap: <site>/sitemap-index.xml`.
  - Run `npm run capture`.

- [ ] **Step 4: Run** `npx vitest run && npx playwright test`. Expected: PASS.

- [ ] **Step 5: Commit:** `feat: CV PDF, OG images and sitemap`.

---

### Task 7: Hebrew review (Gate C), CI and deploy

**Files:**
- Create: `.github/workflows/ci.yml`, `README.md` (how to run, update copy, re-run `capture`/`mockups`/`video`, and the domain switch)
- Modify: whatever Gate C changes

- [ ] **Step 1: Gate C.** Produce `review/hebrew-copy.md`, listing every Hebrew string (from `ui.ts`, data files and `he/*.md`) next to its English source. Send it to Ohad together with `/he/` screenshots. **Stop until he approves.** Apply his edits, re-run `npm run capture` and `npm run mockups` if affected strings changed, and commit `content: Hebrew copy review`.

- [ ] **Step 2: Add CI.** `ci.yml` runs on push and PR on `ubuntu-latest` with Node 22: `npm ci`, `npx vitest run`, `npx playwright test` (channel `chrome` is preinstalled on GitHub runners). Commit: `ci: run unit and e2e tests`.

- [ ] **Step 3: Push the repo.** Ask Ohad to create an empty GitHub repo (suggested name `ohadgreen/ohad-portfolio`, public). Add `origin` and **push only after his explicit OK**. Confirm that CI passes on GitHub.

- [ ] **Step 4: Ohad's steps** (give exact instructions):
  - Create a Cloudflare account and go to Workers & Pages → Create → Pages → Connect to Git → select the repo.
  - Build command `npm run build`, output `dist`, env `NODE_VERSION=22`.
  - Enable Web Analytics for the project in the dashboard. Cloudflare injects it, so the site needs no code for it.

- [ ] **Step 5: Verify the live site.** Run the e2e suite against it with `PLAYWRIGHT_BASE_URL=https://<project>.pages.dev npx playwright test --grep-invert @local` (make `playwright.config.ts` honour `PLAYWRIGHT_BASE_URL` and skip `webServer` when it is set). Expected: PASS. Spot-check a LinkedIn link preview with the LinkedIn Post Inspector.

- [ ] **Step 6: After launch** (tracked in the README, not done now):
  - On 1 Jan 2027, set `profile.availability = 'now'`, run `npm run capture`, then commit and push.
  - When the domain is bought, set `SITE_URL` in the Cloudflare env, add the custom domain in Pages, and run `npm run capture` so the OG image and CV links use it.
