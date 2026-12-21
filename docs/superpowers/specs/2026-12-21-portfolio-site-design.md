# Ohad Green — Personal Portfolio Site: Design

Date: 2026-12-21
Status: draft v3 (adds X-Caps as third project), awaiting approval

## 1. Intent and why

Ohad is a senior software engineer with 20 years of experience. His role at Novidea
ends on **31 Dec 2026**. From January 2027 he is looking for **both**:

- a new full-time software engineering role (senior level), and
- freelance / contract work building software solutions for clients.

The site is his "front door" for both. Visitors are **hiring managers / recruiters**
and **potential clients** with a business problem, in roughly equal measure.
Success means a visitor gets in touch by **email or LinkedIn**, or goes to
**GitHub** to look deeper.

Three projects are the proof of what he can do: two live, one in progress:

| Project | What it shows | Links |
|---|---|---|
| **YT Sentimentor** | Backend/system depth: LLM-based sentiment toward a chosen subject across YouTube comments, plus day-by-day trend. Java 21 / Spring Boot microservices, ActiveMQ, Spring AI + OpenAI, MongoDB, React/Vite, Docker Compose on Hetzner with CI auto-deploy, Prometheus/Grafana. | Live: https://ytsentimentor.com/ (Google sign-in required) · Source: https://github.com/ohadgreen/sentimentor-3m |
| **Spot My Kid** | Shipping a real product to real users: Chrome extension (MV3) that watches WhatsApp group albums and finds photos of your own child with on-device face recognition (SCRFD + ArcFace ONNX models via WASM). Nothing is uploaded; nothing is sent without a keystroke. English + Hebrew (RTL). | Chrome Web Store: https://chromewebstore.google.com/detail/spot-my-kid/hfgjpjadfihoccdaddiodopeepcpdjeo · Source: https://github.com/ohadgreen/WA-Face-Detector |
| **X-Caps** *(in progress)* | Two-sided marketplace design and a production-grade backend: an athlete (or tourist) at a spot finds a nearby photographer/drone operator, books a 15-minute session, gets a watermarked preview, and pays to unlock the full footage. Backend complete (phases 1–4): NestJS, Postgres + PostGIS geo-search, Redis, BullMQ worker + scheduler, ffmpeg preview/watermark pipeline, presigned S3/MinIO uploads, SMS OTP login, Expo push, Hebrew/English, concurrency-tested booking (12 racing requests on 2 slots → exactly 2). Mobile app not built yet; payments (#5) not built. | Source: `ohadgreen/ACS-Backend` (public? see section 12). No live demo. |

Source material for content:

- CV: `C:\Users\ohad.green_novidea\Documents\personal\Ohad Green CV.docx`
- Sentimentor architecture write-up: `C:\Users\ohad.green_novidea\IdeaProjects\sentimentor-mmm\docs\interview\architecture-talk.md`
  (plus `DEVELOPMENT.md`, `DEPLOY.md` in the same repo)
- Spot My Kid README and screenshots: `C:\Users\ohad.green_novidea\code\face-recog-extension\class-photo-filter\classphotos\README.md`,
  `C:\Users\ohad.green_novidea\code\face-recog-extension\class-photo-filter\screenshots\` (incl. `store/` and `SMK-notification.png`)
- X-Caps: `C:\Users\ohad.green_novidea\code\ACS\Backend\AGENTS.md` (current state, conventions, known gaps),
  `photographer-app-design.md` (product design and flows) and `docs/superpowers/specs/` in that repo
- Profile photo: `source-assets/profile.webp` in this repo (warm, outdoor, colourful background)

## 2. Positioning (the one idea the site carries)

> A senior engineer with 20 years of experience who turns real business needs into
> working software, and builds with modern AI.

- **For hiring managers:** 20 years across Intel, eBay, Odysii, Alcide (acquired by Rapid7),
  Enabley, Novidea; Java/Spring backend and SaaS depth (MongoDB, MySQL, Kafka, SQS, Redis,
  AWS, Kubernetes); led a team of three at eBay; end-to-end feature ownership.
- **For clients:** "customer-focused" made concrete: translating client requirements into
  technical designs; built a RAG content feature (Enabley); brought AI dev tools into his
  team (Novidea); both demos are working AI products.

## 3. Goals, non-goals, anti-goals

**Goals**
- A visitor understands within ~10 seconds who Ohad is, that he is available
  (full-time and freelance, from January 2027), and how to reach him.
- All three projects are presented so a non-technical client gets the "what problem it
  solves" and an engineer can drill into the architecture.
- Full **English and Hebrew** versions with a switch; Hebrew is fully right-to-left.
- Fast, mobile-friendly, accessible, indexed by search engines in both languages.
- Easy for Ohad to update (text in Markdown/data files, not buried in markup).

**Non-goals (v1)**
- No blog, no CMS, no contact form, no backend, no login.
- No pricing / rate card.
- No fourth project slot designed upfront beyond what the content structure naturally allows.

**Anti-goals (failure even if it "works")**
- Looks like a generic template portfolio.
- Buzzword soup / skill-bar graphics instead of concrete evidence.
- Hebrew that reads machine-translated, or broken RTL (mirrored icons, misaligned
  numbers, English fragments in the wrong direction).
- Presents X-Caps mockups as a working app. They are always captioned as a design concept.
- Exposes private details: no phone number, no Novidea/customer-confidential details
  beyond CV-level descriptions.

## 4. Constraints

- Static site only; free hosting; auto-deploy on push to GitHub.
- Two languages with content parity: every page exists in both.
- Contact: personal email `ohad.green@gmail.com` (mailto link), LinkedIn https://www.linkedin.com/in/ohad-green-4893a91/,
  GitHub https://github.com/ohadgreen. **No phone.**
- Fonts must cover both Latin and Hebrew.
- Ohad reviews all Hebrew copy before launch (Claude drafts it).

## 5. Approaches considered

| Approach | Trade-off | Decision |
|---|---|---|
| **A. Astro static site** with built-in i18n routing (`/en`, `/he`), content in Markdown/data files | Each language is a real, indexable page (Hebrew search matters for Israeli freelance clients); easy to add case studies/projects; near-zero JS, very fast. Slightly more setup than plain HTML. | **Chosen by Ohad.** |
| B. Single hand-written HTML page + JS text swap | Simplest; but search engines see one language, and case-study pages / additions mean copying HTML by hand. | Rejected. |
| C. React + Vite SPA (Sentimentor's frontend stack) | Familiar, but heavier, client-rendered (worse SEO) and adds nothing a mostly-text site needs. | Rejected. |

Hosting: free static host (Cloudflare Pages or GitHub Pages) with auto-deploy from GitHub,
**not** the Hetzner VM, so the front door stays up independently of the demo server.

## 6. Site structure

Routes (identical in both languages):

| Route | Content |
|---|---|
| `/` | Redirect to `/en/` or `/he/` based on browser language (fallback `/en/`). |
| `/en/`, `/he/` | Main single-scroll page (sections below). |
| `/en/projects/sentimentor/`, `/he/projects/sentimentor/` | Sentimentor case study. |
| `/en/projects/spot-my-kid/`, `/he/projects/spot-my-kid/` | Spot My Kid case study. |
| `/en/projects/x-caps/`, `/he/projects/x-caps/` | X-Caps case study (in progress). |
| `/cv/Ohad-Green-CV.pdf` | Downloadable CV (English). |

Main page sections, in order:

1. **Header** — name, anchor nav (Projects · Services · Experience · Contact), language
   switch (`EN | עב`) that goes to the same page in the other language and remembers the choice.
2. **Hero** — profile photo, name, headline (e.g. "Senior Software Engineer · 20 years ·
   building AI-powered products"), availability badge "Open to full-time roles and freelance
   projects · available from January 2027", two buttons: *Get in touch* (→ Contact) and
   *Download CV*.
3. **Projects** — three cards (Sentimentor, Spot My Kid, X-Caps last). Each: visual (Sentimentor: looping screen recording; Spot My Kid:
   store screenshots, or Ohad's screen recording if he provides one), one client-friendly line about the problem it
   solves, 3–4 key points, tech tags, primary link (live site / Chrome Web Store), *Source on GitHub*, and
   *Read the case study →*. X-Caps carries an **"In progress: backend complete, mobile app in
   design"** badge and its visual is the concept app screens, captioned **"Design concept"**; it has
   no live link. Sentimentor's live link carries a note: "Sign in with Google to try it".
4. **What I can build for you** (for clients) — 3–4 offerings grounded in the CV and demos,
   e.g. backend systems & APIs; AI features (LLM integration, RAG); browser extensions &
   automations; data pipelines/integrations. Each with one line of evidence.
5. **Experience** — compact timeline, newest first, one line per role
   (Novidea shown as *Sep 2024 – Dec 2026*), with key tech per role. Education line.
6. **About** — short paragraph adapted from the CV summary (customer-focused, explains
   complex systems clearly, learns fast through hands-on projects, collaborator/lead).
7. **Contact** — email, LinkedIn, GitHub as large, clear links. Short invitation line for
   both audiences.

Case study pages:

- **Sentimentor** — adapted from `architecture-talk.md`: problem, architecture diagram
  (rendered from the Mermaid source as a static SVG), the two flows, key engineering
  decisions, "honest gaps / next steps", links to live site (and source if public).
- **Spot My Kid** — adapted from the README: the parent's problem, how it works
  (detect → embed → match, all on-device), privacy design, thresholds/tuning story,
  bilingual/RTL, screenshots, Chrome Web Store link.

- **X-Caps** — the problem (athletes/tourists want footage of themselves without bringing a
  photographer), how the marketplace works (both sides), backend architecture (geo discovery,
  slot inventory with `FOR UPDATE SKIP LOCKED`, worker/scheduler split, presigned media pipeline,
  ffmpeg preview + watermark, entitlement check), the tests that pin the hard behaviours, what is
  next (mobile app, payments gateway for Israel), and the concept screens.

### X-Caps concept app screens

Scene: **a surfer at a Tel Aviv beach books a photographer.** The backend was designed around
drone operators at scenic spots; the site presents the broader marketplace (photographers and
amateur athletes), which the same backend model serves.

Five customer screens, each tied to a real backend capability:

| # | Screen | Backend capability shown |
|---|---|---|
| 1 | **Nearby** — map of beaches with available photographers ("Gordon Beach · 3 available") | PostGIS discovery |
| 2 | **Book** — photographer profile (name, rating, sample shots), session type "Surf · 15 min", price in ₪, time-slot chips | session types, 15-min slot grid, price snapshot |
| 3 | **Ready?** — "Your session starts in 5 min · Noa is on the beach" + *I'm ready* | readiness push + acknowledgement |
| 4 | **Preview** — short watermarked clip + watermarked photo thumbnails + *Unlock full set ₪89* | ffmpeg preview/watermark pipeline |
| 5 | **Unlocked** — full video + photos, *Download* / *Share* | entitlement check, presigned download |

- Built as HTML/CSS phone-frame mockups in this repo and exported to PNG (headless browser
  screenshots), in **English and Hebrew (RTL)**, so each language version of the site shows
  screens in its own language.
- App look: its own X-Caps identity (ocean/sand palette, distinct from the portfolio's accent),
  modern mobile UI conventions; the same font family as the site (Hebrew + Latin).
- Names, prices and ratings are fictional demo data.
- Imagery: Ohad's own sports photos if he has them; otherwise free-licence (Unsplash) surf photos,
  downloaded only after Ohad OKs the specific files.
- Ohad reviews screen 1 + 4 first (look and feel) before the rest are produced.

## 7. Bilingual / RTL behaviour

- `<html lang="he" dir="rtl">` on Hebrew pages; layout uses CSS logical properties
  (`margin-inline-start`, etc.) so it mirrors automatically.
- Tech names, code identifiers, URLs and emails stay in English and are isolated
  (`<bdi>` / `dir="ltr"`) so they render correctly inside Hebrew sentences.
- Directional icons (arrows) flip in RTL; logos and screenshots do not.
- `hreflang` alternate links between language versions for search engines.
- Language choice stored in `localStorage`; first visit uses `navigator.language`.

## 8. Visual direction (Claude's proposal — to be confirmed with mockups during build)

- Clean, light, generous whitespace; content-first, not template-looking.
- One warm accent colour drawn from the photo's colourful background, used sparingly
  (buttons, availability badge, links); neutral greys otherwise.
- One font family covering Latin + Hebrew (e.g. Rubik or Heebo).
- Real screenshots of both products as the main visuals; no stock imagery, no skill bars.
- Mobile-first: recruiters often open links on their phones.
- Ohad reviews a rendered mockup of the main page (both languages) before the rest is built.

## 9. Decisions from Ohad (review round)

- **Launch timing:** the site may go live before 31 Dec 2026. Until then the badge reads
  "available from January 2027"; on/after 1 Jan 2027 it changes to "available now" (a content
  edit + push).
- **Spot My Kid screenshots:** OK to use as published on the Chrome Web Store (children's names /
  group name visible). Sources: `source-assets/spot-my-kid/` in this repo (4 screenshots Ohad
  supplied: WhatsApp album label, review panel, match grid, add-watch form), plus
  `class-photo-filter/screenshots/` and `screenshots/store/`. Ohad may also provide a screen recording.
- `whatsapp-album-label.png` is Ohad's cropped version: bottom of the album, the message, and the
  "Geva 6 ✓" label only. No group header, names or phone numbers of other parents.
- **Sentimentor:** the sign-in wall is acceptable; the card shows a screen recording of the app
  plus the live link with a sign-in note.
- **Source links:** both repos are linked (URLs in section 1).
- **Screen recordings:** MP4 (H.264), played as `<video autoplay muted loop playsinline>` with a
  poster image; target ≤ 20 s and ≤ ~5 MB each. Preferred over GIF (smaller, sharper).
  Respect `prefers-reduced-motion` (show poster + play button instead of autoplay).

## 10. Other calls made by Claude

- **Analytics:** Cloudflare Web Analytics (cookieless), so no consent banner is needed and Ohad
  can see whether people visit.
- **SEO/sharing:** per-language `<title>`/description, Open Graph image (photo + name +
  headline) so links look good on LinkedIn/WhatsApp.
- **CV PDF:** generated from the CV with the Novidea dates updated and the **phone number removed**.
- **Launch address:** go live first on the free `*.pages.dev` address; Astro's `site` setting is
  switched to the custom domain once Ohad buys it (one config line + redeploy). Ohad creates the
  Cloudflare account and connects the GitHub repo himself; the plan holds that as his step.
- **CV source:** the attached `Ohad Green CV.docx` is the authoritative version (not the
  `Ohad Green CV-26.docx` / `.pdf` next to it).
- **Sentimentor screenshots:** captured by Claude from the locally running app with
  non-personal demo data.
- **Repo:** new git repo at `C:\Users\ohad.green_novidea\IdeaProjects\ohad-portfolio`, pushed to
  Ohad's GitHub account (`ohadgreen`).

## 11. Left to the builder

- Exact Astro project layout, component breakdown, and content file format.
- Choice between Cloudflare Pages and GitHub Pages (prefer Cloudflare Pages if it also hosts
  analytics).
- Image optimisation pipeline, exact font, exact accent colour (within section 8).
- Exact copy wording (Ohad reviews all copy, Hebrew especially).

## 12. Still open (does not block building)

- Is `ohadgreen/ACS-Backend` public, and should the site link to it? (If not, X-Caps has no
  source link.)
- Surf imagery source for the X-Caps screens (Ohad's photos vs. Unsplash).

- Domain name to buy (e.g. `ohadgreen.dev`); Ohad registers it. Until then the site runs on
  `*.pages.dev`.
