# Nodalix Academy — website

Static marketing site for the Applied Enterprise AI Engineering programme.
React + TypeScript + Vite + Tailwind, deployed as static assets (Cloudflare Pages ready).

## Run

```bash
npm install
npm run dev       # local dev server
npm run typecheck # TypeScript, no emit
npm run build     # typecheck + production build into dist/
npm run preview   # serve the production build
```

Deploy `dist/` to Cloudflare Pages. `public/_redirects` provides the SPA fallback so
`/courses/...` and `/resources/...` deep links resolve on refresh, and
`public/_headers` sets caching and security headers.

## Deploy to Cloudflare Pages

### Project settings

| Setting | Value |
|---|---|
| Framework preset | None (Vite) |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | `/` (or `svojasLabs/` if this sits in a larger repo) |
| Node version | `22` (`.nvmrc`; set `NODE_VERSION=22` in Pages too) |

`wrangler.toml` pins the project name (`nodalix-academy-web`) and output directory
for CLI deploys. Rename it there or pass `--project-name` if yours differs.

### Environment variables

All `VITE_*` values are **compiled into the bundle at build time** and are
public. Changing one requires a new deployment — editing it in the dashboard
does not affect the running build.

| Variable | Required | Where | Purpose |
|---|---|---|---|
| `VITE_SITE_URL` | at launch | Pages env (Production **and** Preview) | Canonical origin for canonical/OG/JSON-LD, e.g. `https://nodalixacademy.in` |
| `VITE_ANALYTICS_PROVIDER` | optional | Pages env | `plausible`, `umami` or `ga4` |
| `VITE_ANALYTICS_SITE_ID` | with provider | Pages env | Plausible domain or Umami website id |
| `VITE_GA_MEASUREMENT_ID` | GA4 only | Pages env | `G-XXXXXXX` |
| `NODE_VERSION` | recommended | Pages env | `22` |
| `CLOUDFLARE_API_TOKEN` | CI only | GitHub **secret** | Token with `Cloudflare Pages: Edit` |
| `CLOUDFLARE_ACCOUNT_ID` | CI only | GitHub **secret** | Account id from the dashboard URL |
| `CLOUDFLARE_PAGES_PROJECT` | optional | GitHub **variable** | Overrides the project name |

Never put a secret in a `VITE_` variable: everything prefixed with `VITE_` is
readable in the shipped JavaScript.

### Repository layout (resolve before connecting Git)

There are currently **two nested, empty git repositories**: `..` (the parent
folder) and `.` (this project). Neither has a commit or a remote. If you run
`git add .` from the parent, Git will record `svojasLabs/` as an embedded
gitlink (submodule), and Cloudflare would receive no source files.

Pick one root:

```bash
# Recommended: this folder is the repo (it already contains .git)
rm -rf ../.git

# Alternative: the parent is the repo — drop the inner .git first
rm -rf .git
```

Then `git add . && git commit` from the chosen root, add the remote and push.
Nothing is lost by removing either directory: both have zero commits.

### Option A — Git integration (recommended)

1. Push the repository to GitHub.
2. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git.
3. Select the repo, set the build command / output directory / root directory from the table above.
4. Add the `VITE_*` variables under Settings → Environment variables for **both** Production and Preview.
5. Deploy. Every push to the production branch ships; other branches get preview URLs.

`.env` and `.env.*` are gitignored on purpose: local values never reach CI.

### Option B — GitHub Actions

`.github/workflows/deploy.yml` builds and deploys on every push to `main`, and
can be run manually from the Actions tab. Add `CLOUDFLARE_API_TOKEN` and
`CLOUDFLARE_ACCOUNT_ID` as repository secrets, and the `VITE_*` values as
repository **variables** (Settings → Secrets and variables → Actions →
Variables). The workflow fails loudly if the build fails; the build also warns
when analytics or `VITE_SITE_URL` are unset.

> If this site lives in a subdirectory of a larger repository, move
> `.github/workflows/` to that repository root and add
> `defaults.run.working-directory: svojasLabs` (plus adjust the artifact path
> to `svojasLabs/dist`).

### Option C — CLI

```bash
npx wrangler login
npm run deploy           # build + deploy to production
npm run deploy:preview   # build + deploy to a preview branch
```

### Custom domain

Once the domain exists (it is currently unregistered): Pages → Custom domains →
add the apex and `www`, then set `VITE_SITE_URL` to it and update the static
URLs in `index.html`, `public/sitemap.xml` and `public/robots.txt`, and redeploy.

## Structure

```
src/
  services/          # boundary layer — the only code that talks to the outside world
    contact.ts       #   contact config + WhatsApp/tel/mailto link builders
    seo.ts           #   per-route title, meta, canonical, JSON-LD
    analytics.ts     #   vendor-neutral event seam (window.dataLayer today)
  data/              # typed content modules (no JSX)
    program.ts       #   stack, architecture layers, curriculum tiers
    pricing.ts       #   plans + their pre-filled enquiry messages
    faq.ts           #   FAQ (also drives FAQPage structured data)
    site.ts          #   navigation used by header, footer and sitemap
    courses.ts       #   catalogue + lookup
    cohorts.ts       #   upcoming schedule
    instructor.ts    #   instructor profile + delivery modes
    posts.ts         #   resource articles as structured blocks
  components/
    ui/              # primitives: Section, Container, Badge, ButtonLink, SectionHeading
    layout/          # Header, Footer, Layout shell, floating WhatsApp CTA
  features/          # one folder per page section, split into sub-components
    hero/ architecture/ curriculum/ masterclass/ pricing/ delivery/
    cohorts/ instructor/ courses/ resources/ contact/ faq/
  pages/             # route composition only
  App.tsx            # route table
```

### Why this shape

A course catalogue site has no backend to split into services, so "microservice"
discipline is applied where it buys maintenance: **feature modules** that own one
section of the page, and **services** that own every external dependency. A section
can be redesigned, reordered or removed without touching content; content can change
without touching layout; swapping analytics or the booking provider touches one file.

Rules that keep it that way:

- `data/` imports no React and no components.
- `features/` never imports another feature (except shared `components/ui`).
- `services/` is the only place with URLs, phone numbers, SDK calls or `document.head`.
- `pages/` composes features; it holds no design decisions.

## Analytics

Analytics is a single provider adapter in `src/services/analytics.ts`. It is
**disabled unless the build has a complete configuration**, so the default build
injects no third-party scripts.

| variable | purpose |
|---|---|
| `VITE_ANALYTICS_PROVIDER` | `plausible`, `umami` or `ga4` |
| `VITE_ANALYTICS_SITE_ID` | Plausible domain, or Umami website id |
| `VITE_GA_MEASUREMENT_ID` | GA4 measurement id (GA4 only) |
| `VITE_SITE_URL` | canonical origin used in metadata and JSON-LD |

Set them in `.env` for local production builds, or in Cloudflare Pages →
Settings → Environment variables. Analytics only runs in `npm run build`
output (`import.meta.env.PROD`), never in `npm run dev`.

Events currently emitted: `whatsapp_click` (header, floating CTA, contact
card, enquiry builder with topic/mode), `plan_enquiry`, `cohort_enquiry`,
`syllabus_request`, `masterclass_register`, `masterclass_notify`,
`cal_booking_click`, `phone_click`, `email_click`, `email_copy`,
`contact_click` (footer LinkedIn / Luma / email), plus a `pageview` on every
client-side route change.

## Content placeholders (must resolve before launch)

Visible `TBC` / `Provisional` tags and `ProvisionalNote` blocks mark everything
unverified. Checklist:

- [ ] **Domain** — the site currently canonicalises to `https://nodalix-academy-web.pages.dev`, which is live, in four places: `index.html`, `public/sitemap.xml`, `public/robots.txt` and the `SITE_URL` fallback in `src/services/seo.ts`. `nodalixacademy.in` is not registered. When the real domain exists, update those four files and set `VITE_SITE_URL`, otherwise canonical and sitemap URLs will disagree.
- [ ] **Phone/WhatsApp** — `+91 98XXX XXXXX` is a placeholder; `tel:` links stay disabled until it is replaced in `src/services/contact.ts`.
- [ ] **Email** — `admissions@nodalixacademy.in` cannot receive mail while the domain has no MX records. Confirm the mailbox (or switch to a deliverable address).
- [ ] **Booking links** — `https://lu.ma/nodalix-academy` and `https://cal.com/nodalix-academy/15min` both returned 404 on `2026-11-30`. Both CTAs are currently hidden behind `lumaMasterclassReady` / `calBookingReady` in `src/services/contact.ts`; set the flag to `true` once the page responds 200.
- [ ] **Analytics activation** — `VITE_ANALYTICS_PROVIDER=plausible` is set, but no site ID exists yet (Plausible identifies a site by its domain, so the domain must exist first). Add `VITE_ANALYTICS_SITE_ID` to enable it; until then the build ships zero third-party scripts and logs a warning at build time.
- [ ] `src/data/instructor.ts` — instructor bio, proof points, cohort-size cap.
- [ ] `src/data/cohorts.ts` — real start dates, then set `provisional: false`.
- [ ] `src/data/courses.ts` — confirm or remove the three `status: 'planned'` intensives.
- [ ] `src/data/pricing.ts` — tuition, pause/refund policy, tax treatment.
- [ ] `src/data/posts.ts` — named author and review dates for each article.
- [ ] Replace the grid/hero visual only if real campus or session photography exists.

## Optimisation notes

- System font stack: no third-party font request on the critical path.
- Route-level content split into small modules; all icons are tree-shaken Lucide imports.
- No client-side data fetching, no database, no cookies, no third-party scripts by default.
- Analytics events fire through `services/analytics.ts` into `window.dataLayer` — nothing is collected unless a tag manager is added.
- Per-route canonical URLs, Open Graph tags, `sitemap.xml`, `robots.txt` and JSON-LD
  (`Organization`, `Course`, `FAQPage`, `BlogPosting`, `ItemList`).
- Accessibility: skip link, real tab/tabpanel semantics with arrow-key support,
  labelled radio groups, `aria-expanded` accordions, visible focus rings and
  `prefers-reduced-motion` handling.

## Legacy

The original single-file implementation is preserved at
`legacy/svojas_labs_applied_enterprise_ai_engineering.tsx` for content diffing.
It is not part of the build.
