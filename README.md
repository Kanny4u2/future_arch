# FutureARCH homepage (Next.js)

FutureARCH homepage. Next.js 16 (App Router), React 19, TypeScript.

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
```

Only the homepage exists. Links to other pages (`/about.html`, `/contact.html`, …) are placeholders and will 404 here.

## Editing text styles

All type lives in tokens at the top of `styles/base.css`. Change a token there and every section follows.

- Families: `--font-heading` (Manrope) and `--font-body` (Inter)
- Sizes: `--fs-display`, `--fs-h2`, `--fs-h3`, `--fs-h4`, `--fs-lead`, `--fs-lg`, `--fs-body`, `--fs-sm`, `--fs-xs`, `--fs-2xs`, `--fs-3xs`
- Weights: `--fw-regular`, `--fw-medium`, `--fw-semibold`, `--fw-bold`, plus `--fw-heading` for every heading
- Line heights and spacing: `--lh-*`, `--ls-heading`

Headings and descriptions are reusable, so don't style them per section:

- **Component:** `components/ui/SectionHeading.tsx` renders a title, an optional kicker and a description.
  Props: `as` (h1/h2/h3), `size` (display/section/sub), `descriptionSize` (lead/body/small), `align` (left/center), `tone` (light/dark).
  Highlight words with `<span className="accent">`.
- **Classes:** `styles/typography.css` holds `.heading-display`, `.heading-section`, `.heading-sub`, `.heading-card`, `.text-kicker`, `.text-lead`, `.text-body`, `.text-small`, `.accent` and the `.on-dark` modifier.

Never set font sizes or weights as raw numbers; `styles/typography.test.ts` fails if you do.

## Project structure

```
app/
  layout.tsx            <html>, fonts, favicons, metadata, global stylesheet
  page.tsx              the homepage: sections in order
content/                ALL copy, links, figures and image paths, as typed data
  site.ts               main nav, contact details, phones, socials, footer links
  offices.ts            office cards, branch details, map pins
  who-we-are.ts  how-we-work.ts  what-we-do.ts  projects.ts  aiser.ts  clients.ts
components/
  layout/               SiteHeader (client), SiteFooter
  sections/             one folder/file per homepage section
    Hero  WhoWeAre  presence/  how-we-work/  what-we-do/  featured-projects/  aiser/  Closing  clients/
  ui/                   shared building blocks: CountUp, WithArrow, spaced()
  icons/                every SVG icon, defined once and referenced by name from content/
  effects/              RevealOnScroll (adds .in to .reveal elements on scroll)
hooks/                  useScrolled, useDismiss (outside click / Escape)
lib/                    pure logic: map & tel URL builders, counter maths, class helpers
styles/
  index.css             imports the files below IN ORDER (the cascade depends on it)
  base.css              design tokens (colours, fonts, spacing), reset
  ui.css                pieces shared by several sections (.btn, .eyebrow, .container, .reveal)
  <section>.css         one file per section, same names as the components
public/                 images, client logos, office photos, favicons, Pearl Coast PDF
```

### Common edits

| Change                                     | Where                                                   |
| ------------------------------------------ | ------------------------------------------------------- |
| Phone number, email, social link, nav item | `content/site.ts`                                       |
| Office address / hours / map location      | `content/offices.ts`                                    |
| Add or edit a featured project             | `content/projects.ts` (+ image in `public/images/`)     |
| Service categories, journey steps, metrics | `content/what-we-do.ts`                                 |
| Client logos                               | `content/clients.ts` (+ file in `public/images/logos/`) |
| Colours / fonts                            | CSS variables at the top of `styles/base.css`           |
| A section's look                           | `styles/<section>.css`                                  |

Components are server components by default. Only the interactive pieces are client components
(`"use client"`): header, office branches panel, AISER dialog/link, CountUp, RevealOnScroll.

## Testing

```bash
npm run check            # typecheck + lint + format check + unit/component tests (fast, run often)
npm test                 # unit + component tests only (Vitest)
npm run test:watch
npm run test:e2e         # browser tests (Playwright) against a production build
npm run test:e2e:update  # accept intentional visual changes (re-captures screenshots)
npm run format           # Prettier
```

**Unit and component tests** (Vitest + Testing Library, `*.test.ts(x)` next to the code):

- `lib/*.test.ts`: URL builders, counter maths, class helpers.
- `content/content.test.ts`: every referenced image/PDF exists in `public/`, keys are unique, links,
  phones and emails are well formed. Catches typos when content is edited.
- Component tests: header (scroll state, burger menu, language dropdown), footer, office branches
  panel (open/switch/close by click, button and Escape), AISER dialog, count-up, logo marquee,
  and the page itself (section order, one h1, alt text, in-page anchors).

**Browser tests** (`e2e/`, Playwright, desktop 1440px and iPhone 13 profiles, using the installed
Google Chrome):

- `health.spec.ts`: no console errors, no failed requests, every image loads.
- `interactions.spec.ts`: header, language menu, mobile menu, branch panel, AISER dialog,
  counters, scroll reveal.
- `responsive.spec.ts`: no sideways scrolling or clipped content from 320px to 1920px.
- `visual.spec.ts`: screenshot comparison (full page, first screen, branch panel, footer).
  Baselines live in `e2e/__screenshots__/`. After an intentional visual change, run
  `npm run test:e2e:update` and review the new images before committing them.

### Known issue (inherited from the live site)

At 320px wide, the footer's Company and Resources columns are about 25px too wide and get clipped.
The live site behaves the same way. It is recorded as a `test.fixme` in `e2e/responsive.spec.ts`.
