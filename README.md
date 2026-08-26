# NEXT-REACTBANK

A fintech/digital-banking frontend built with the Next.js App Router that **takes its content from
[payload-boilerplate](https://github.com/rhyoharianja/payload-boilerplate)** over the REST API.
The CMS owns the content and the block definitions; this application owns the components and
renders the pages. The two run on different origins and share nothing but HTTP.

The design system, components, layout, and styling are adopted from the
[SecureVest](https://securevest.electronthemes.workers.dev/) template — its tokens and component
behaviour were extracted from the source site's CSS and markup, not copied from screenshots.

![ReactBank homepage rendered from the CMS](docs/screenshots/frontend-home.png)

<p>
  <a href="https://github.com/rhyoharianja/reactbank-starter/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/rhyoharianja/reactbank-starter/actions/workflows/ci.yml/badge.svg" /></a>
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-15.5-000000?logo=nextdotjs&logoColor=white" />
  <img alt="React" src="https://img.shields.io/badge/React-19-087EA4?logo=react&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind-4.3-06B6D4?logo=tailwindcss&logoColor=white" />
  <img alt="Payload CMS" src="https://img.shields.io/badge/Payload-3%20(REST)-000000?logo=payloadcms&logoColor=white" />
  <img alt="Design System" src="https://img.shields.io/badge/Design%20System-in--app-d1de6f?logoColor=black" />
  <img alt="Storybook" src="https://img.shields.io/badge/Storybook-13%20components-114a43" />
  <img alt="UI dependencies" src="https://img.shields.io/badge/UI%20dependencies-zero-3a4b05" />
</p>

---

## How the two halves talk

```
┌────────────────────────┐                          ┌────────────────────────┐
│  payload-boilerplate   │   GET /api/pages         │     NEXT-REACTBANK     │
│        :3001           │ ◄──────────────────────  │         :3030          │
│                        │   GET /api/globals/...   │                        │
│  content + block       │   GET /api/posts         │  components +          │
│  definitions           │ ──────────────────────►  │  rendering             │
└────────────────────────┘        JSON              └────────────────────────┘
```

- **Fetching happens on the server** (React Server Components), not in the browser. The CMS address
  can be an internal one, and draft tokens never reach the browser.
- **Different origins**, so Payload must list the frontend origin under `cors`. Without it the
  pages come up empty with no clear error on the server side.
- **A dead CMS does not take the frontend down.** Every fetch fails soft: a page becomes a clean
  404, a list becomes empty. What it deliberately does **not** do is fall back to the old static
  data — now that the content lives in the CMS, showing stale articles while the CMS is down means
  serving something wrong with nobody noticing.
- **Unknown blocks are skipped**, not fatal. An older frontend will receive a newer block at some
  point; losing one block is far cheaper than losing the whole page.

Page slugs are served by the dynamic `(site)/[slug]` route, so `/about-us`, `/services`,
`/platform` and the rest come from `pages` documents in the CMS rather than from individual route
files. Routes that do have their own file (`/blog`, `/case-study`, `/sign-in`, `/storybook`,
`/design-system`) still win, because Next gives static segments priority.

## Running it

Prerequisite: **the CMS must be up first** on `:3001` (see the boilerplate README — it needs
PostgreSQL, then `pnpm seed:admin` and `pnpm seed:content`).

```bash
cp .env.example .env.local   # point at the CMS
npm install
npm run dev                  # http://localhost:3030
npm run build
npm run typecheck
```

Requires Node.js >= 20.9.

| Variable              | Used for                                                                    |
| --------------------- | --------------------------------------------------------------------------- |
| `CMS_URL`             | Server-side fetching (SSR). In production usually an internal address.       |
| `NEXT_PUBLIC_CMS_URL` | Fallback when `CMS_URL` is unset; also used when the client needs the value. |

> Do not run `next build` while `next dev` is still alive in the same folder — both use the same
> `.next` directory and the dev server will throw `MODULE_NOT_FOUND`.

## Screens

| Products & services | Financial calculators |
| --- | --- |
| ![Products and services](docs/screenshots/frontend-services.png) | ![Instalment calculator](docs/screenshots/frontend-calculator.png) |

| Blog | Mobile |
| --- | --- |
| ![Article list](docs/screenshots/frontend-blog.png) | ![Homepage on mobile](docs/screenshots/frontend-mobile.png) |

The mobile navigation panel — the mega menu flattened into accordion groups:

<img alt="Mobile menu panel" src="docs/screenshots/frontend-mobile-menu.png" width="360" />

## Design system

The **[/design-system](src/app/%28site%29/%28docs%29/design-system/page.tsx)** page covers the
principles, colours, typography, spacing & section rhythm, radii & elevation, motion, and the list
of utility classes.

![Design system page — colour section](docs/screenshots/design-system-colors.png)

Every token is defined once in the `@theme` block in
[src/app/globals.css](src/app/globals.css). Never hardcode a colour or spacing value in a
component — go through the tokens.

| Token                                                | Value     | Used for                                        |
| ---------------------------------------------------- | --------- | ----------------------------------------------- |
| `primary`                                            | `#d1de6f` | primary actions, accents, statistics            |
| `secondary`                                          | `#114a43` | header, dark sections, footer, secondary button |
| `title_black`                                        | `#0d0d0d` | headings on light backgrounds                   |
| `paragraph_black`                                    | `#404040` | body text on light backgrounds                  |
| `paragraph_white`                                    | `#cccccc` | body text on dark backgrounds                   |
| `background`                                         | `#fbfbfb` | page background                                 |
| `border`                                             | `#e5e5e5` | card outlines and dividers                      |
| `cool_blue` / `marine` / `wine_berry` / `navy_green` | —         | card and chart accents                          |

Typeface: **Onest** (Google Fonts) via `next/font`, exposed as `--font-onest` and consumed through
the `--font-primary` token.

**Utilities & component classes**

- Layout: `container`, `container-fluid`
- Section rhythm: `section-spacing-lg`, `section-spacing-md`, `section-spacing-lg-md`, `section-spacing-md-lg`
- Buttons: `button-base` + `button-primary` / `button-secondary` / `button-solid-black` /
  `button-solid-white` / `button-outline-primary` / `button-outline-white` / `button-outline-dark` —
  all pills (100 px radius) with the fill-from-below hover effect
- Nav & cards: `nav-link`, `glass-card`, `hover-underline`, `thumb-zoom`
- Controls: `tab-pill`, `tab-card`, `toggle-switch`, `range-slider`, `transaction-table`
- Motion: `marquee-track`, `rotate-slow`, `fade-up`, `counter-number`

## Storybook

An in-app component catalogue at
**[/storybook](src/app/%28site%29/%28docs%29/storybook/page.tsx)** — 13 entries across six
categories. Each page carries every variant and state of the component (live, not screenshots),
copy-ready code, a props table, and accessibility notes.

| Index | Component page |
| --- | --- |
| ![Storybook index](docs/screenshots/storybook-index.png) | ![Storybook form component](docs/screenshots/storybook-form.png) |

Available slugs: `button`, `tabs`, `logo`, `section`, `card`, `form`, `accordion`, `carousel`,
`video-popup`, `counter`, `table`, `marquee`, `sections`.

To add an entry: create `src/components/docs/stories/<Name>Stories.tsx`, then register it in
[registry.ts](src/components/docs/registry.ts). The route, the sidebar, the index page, and the
previous/next navigation all derive themselves from that registry.

## Structure

```
src/
  app/
    globals.css           # THE design system source
    (site)/               # public site — header & footer from CMS globals
      [slug]/             # pages assembled from the CMS
      (docs)/             # /design-system and /storybook
      blog/ blog-genre/ blog-author/ case-study/   # CMS collections
      preview/            # Payload Live Preview (drafts, force-dynamic)
    (preview)/block-preview/  # single-block preview for the editor
    api/seed-data/        # sample data for seeding the CMS
  blocks/
    registry.tsx          # CMS blockType → React component map (39 blocks)
    types.ts
  components/
    docs/                 # docs shell: sidebar, Story, CodeBlock, registry
      stories/            # one file per storybook entry
    layout/               # Header (tabbed mega menu), Footer
    sections/             # 31 page-block files
    ui/                   # primitives
  lib/
    cms.ts                # REST client: pages + globals
    content-api.ts        # posts/case-studies collections + mapping to props
    pages.ts, richText.tsx, block-defaults.ts, blockPreview.ts
    content.ts, site.ts   # fallback data & constants not yet moved into the CMS
    utils.ts              # cn(), IDR formatting, annuity & future-value maths
```

### CMS blocks → components

39 `blockType`s are mapped in [src/blocks/registry.tsx](src/blocks/registry.tsx):

`about` · `advantages` · `awards` · `benefits` · `blogGrid` · `blogPreview` · `calculatorTabs` ·
`callToAction` · `cardGrid` · `caseStudies` · `clientReviews` · `codeSample` · `contactPanel` ·
`creditTiers` · `documents` · `eligibilityForm` · `faq` · `featureGrid` · `fxRates` ·
`globalInfrastructure` · `hero` · `heroLight` · `integrations` · `loanCalculator` ·
`loanCategories` · `loanForm` · `pageHero` · `pricingPlans` · `prose` · `savingsCalculator` ·
`securityProtocols` · `servicesGrid` · `stepFlow` · `team` · `techStack` · `testimonials` ·
`transactionHistory` · `trustIndicators` · `videoFeature`

Nested blocks (slots) are rendered into a `ReactNode` inside the registry, **not** passed down as a
`renderSlot` function — React Server Components forbid functions from crossing into client
components, and with the wrong pattern any page holding a single `'use client'` block fails with a
500.

### Primitives (`components/ui`)

`Button` · `Card` / `FeatureCard` / `Stat` · `Section` / `SectionHeading` / `SectionLabel` ·
`Accordion` (`faq` & `numbered` variants) · `Tabs` (`pill` & `card` variants, arrow-key navigation) ·
`Carousel` (scroll-snap, autoplay, dots + arrows) · `Counter` (counts up on entering the viewport) ·
`VideoPopup` (`<dialog>` modal) · `Marquee` · `Logo`

Form controls live in a single [Form.tsx](src/components/ui/Form.tsx) module: `Input`, `Textarea`,
`Select`, `Field`, `FieldRow`, `FormActions`, `Checkbox`, `Toggle`, `PasswordField`, `UploadCard` —
all sharing the same base classes and the same `tone` prop.

No third-party UI dependencies: Swiper, GSAP, and the chart library used by the source template are
replaced with in-house implementations built on CSS, SVG, and `IntersectionObserver`.

## Preview & revalidation

- `(site)/preview` is what Payload's Live Preview loads inside its iframe. Because the origins
  differ, the session cookie is not sent along — drafts are fetched with a token passed through the
  query string. The route is `force-dynamic`: a cached preview page hides exactly the change the
  editor just saved.
- Public pages use `revalidate = 60` plus cache tags (`page:<slug>`, `pages`, `global:<slug>`), so
  changes can be pushed from the CMS without a rebuild.

## Notes

- No image assets: every visual (debit card, thumbnails, charts, map, avatars, logo) is drawn with
  CSS gradients or inline SVG.
- The calculators (instalments, savings projection, eligibility, currency conversion) run entirely
  in the client; no data is sent to a server.
- Forms are not wired to a backend yet — no action or endpoint is attached. The player inside
  `VideoPopup` is still a placeholder.
- Figures, exchange rates, testimonials, and customer names are sample data for display purposes.
- The README screenshots were captured from a production build with Playwright
  (1440×900 and 414×896 viewports, `prefers-reduced-motion: reduce`).

## Author

**Suryo Galih Kencana Harianja** — <harianja.suryo@gmail.com>

If this project saved you time:

[![PayPal](https://img.shields.io/badge/PayPal-donate-00457C?logo=paypal&logoColor=white)](https://www.paypal.com/paypalme/sgkharianja)
[![Saweria](https://img.shields.io/badge/Saweria-support-FF5C5C?logo=buymeacoffee&logoColor=white)](https://saweria.co/rhioharianja)

## Licence

[MIT](LICENSE)
