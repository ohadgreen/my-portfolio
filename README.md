# Ohad Green: portfolio site

Personal site in English (`/en/`) and Hebrew (`/he/`), built with [Astro](https://astro.build) as a static site.

## Run it locally

Node 24 (see `.nvmrc`).

```sh
npm install
npm run dev        # live-reloading dev server
npm run build      # production build into dist/
npm run preview    # serve dist/ to check the real build
npm test           # unit tests, then browser tests (needs Google Chrome)
```

## Where the text lives

| What | File |
|---|---|
| Name, headline, availability, links | `src/data/profile.ts` |
| "What I can build for you" | `src/data/services.ts` |
| Experience and education | `src/data/experience.ts` |
| Project cards and case studies | `src/content/projects/{en,he}/*.md` |
| Buttons, section titles, labels | `src/i18n/ui.ts` |
| Image descriptions on case studies | `src/lib/case-media.ts` |

Every English string has a Hebrew twin next to it; change both.

## Regenerating files

| Command | Rebuilds | Run it after changing |
|---|---|---|
| `npm run capture` | `public/cv/Ohad-Green-CV.pdf`, `public/og/{en,he}.png` (link previews) | profile, experience, or project titles/taglines |
| `npm run mockups` | `src/assets/x-caps/{en,he}/*.png` | `mockups/x-caps/*` |
| `npm run diagrams` | `src/assets/diagrams/*.svg` | `src/diagrams/*.mmd` |
| `npm run video -- <input.mp4> <name> [--poster <image>] [--crop <w:h:x:y>]` | `public/media/<name>.mp4` and its poster | a new screen recording |

`capture`, `mockups` and `diagrams` drive the local Google Chrome.

## Deploying

Cloudflare (a Worker that only serves static files) builds and publishes every push to `main`: build command `npm run build`, deploy command `npx wrangler deploy`. `wrangler.jsonc` tells it to publish `dist/`; the Node version comes from `.nvmrc`.

The site's public address is set by the `SITE_URL` environment variable in Cloudflare (it feeds the sitemap, link previews and the CV's links). The fallback in `astro.config.mjs` is `https://my-portfolio.ohad-green.workers.dev`.

## On 1 January 2027

In `src/data/profile.ts`, change `availability: 'from-jan-2027'` to `availability: 'now'`. Both languages switch together. Then run `npm run capture` (the CV and link previews show availability too) and push.
