---
name: nextjs-to-elementor
description: "Build a WordPress/Elementor page as a 1:1 replica of a William Advisory Group Next.js source page (app/**/page.tsx + its components) using the elementor-mcp tools over the WP REST API. Use whenever the user wants to recreate, port, rebuild, or sync a page from this Next.js codebase onto the live Elementor site, or asks to build the home/about/services/industries/blog/contact/free-consultation page in Elementor to match the code."
compatibility: claude-code-only
---

# Next.js → Elementor (1:1 page builds via elementor-mcp)

Recreate a page from the **William Advisory Group** Next.js codebase onto the live
WordPress/Elementor site so it matches the source **section-for-section, token-for-token**.
Uses the **elementor-mcp** MCP tools (REST-based), NOT WP-CLI or browser automation.

This project's live target, credentials, permalink quirks, and the host-patched proxy are
documented in the `william-advisory-elementor-replica` memory. The proxy runs from
`emcp-proxy.mjs` in the **project root** (three host-specific patches — see that memory).
Do not revert `.mcp.json` to `npx`.

- **Live WP target (rebuild destination):** `https://syn342.syd4.hostyourservices.net/~williama/`
  (LiteSpeed on hostyourservices.net, WordPress in the `/~williama` userdir).
- **Production Next.js site (source of images/reference):** `https://www.williamadvisorygroup.com`.

## Golden rule of 1:1 fidelity

**The Next.js source is the single source of truth. Never invent content.** Each route is
an `app/**/page.tsx` that composes React components from `components/` and typed data from
`lib/`. Read the page file, then follow its imports into the components/data it renders.

| Content | Source file |
|---------|-------------|
| Route entry (metadata, which component renders) | `app/<route>/page.tsx` |
| Section markup & layout | the `components/*.tsx` the page imports (e.g. `home-hero.tsx`, `service-detail-page.tsx`, `industry-landing-page.tsx`, `services-page-sections.tsx`) |
| Services (copy, slugs, hero) | `lib/service-details.ts` |
| Industries | `lib/industries.ts`, `lib/industry-landing.ts` |
| Business valuation locations | `lib/business-valuation-locations.ts`, `lib/business-valuation-data.ts` |
| Testimonials | `lib/client-testimonials.ts` |
| Home services grid / FAQ / about pillars | `lib/home-service-grid-items.ts`, `lib/home-faq.ts`, `lib/about-pillars.tsx` |
| Blog posts / authors / categories | `content/blog-posts/*.mdx` (+ `content/blog.tsx`), `lib/blog-authors.ts`, `lib/blog-categories.ts` |
| Business info, site URL, SEO | `lib/seo.ts` (`SITE`, `SITE_NAME`); phone/email/nav live in `components/site-header.tsx` & `components/site-footer.tsx` |
| Colors, fonts, spacing, headings | `app/globals.css` (`:root` + `@layer base`) and font setup in `app/layout.tsx` |
| Header / Footer (global templates) | `components/site-header.tsx` / `components/site-footer.tsx` — see the `elementor-global-templates` skill |
| Images | `public/...` referenced via `next/image`; sideload from `https://www.williamadvisorygroup.com/<path>` and collect each used file into `new-site-images/` as an editable **image widget** (see "Editable images" below) |

Read the actual source files every time — do not rely on memory. Decompose the page into
ordered sections, then map each section to an Elementor container.

## Match every value EXACTLY — no eyeballing, no "close enough"

Every **numeric and stylistic value** must be copied verbatim from the source (Tailwind
classes → resolved px, plus `app/globals.css` tokens) into the Elementor setting — never
approximated, rounded, or invented:

- **Font family** per role: headings/titles = **Montserrat** (`--font-montserrat`), body =
  **Poppins** (`--font-sans`). Set `typography_font_family` explicitly on every text widget;
  do not rely on inherited defaults. Blog article headings use Poppins (see `.prose-article`).
- **Font size** — resolve the Tailwind class to px (root is `16px`): `text-base`=16, `text-lg`=18,
  `text-xl`=20, `text-2xl`=24, `text-3xl`=30, `text-5xl`=48, `text-7xl`=72. Headings from
  `@layer base`: h1 `48px`→`72px` md, h2 `30px`→`48px` md, h3 `20px`→`24px` md. Copy the
  mobile/base size into `typography_font_size` and the `md:` size into the desktop value.
- **Font weight, line-height, tracking** — headings are `font-extrabold` (800), tracking-tight
  (`letter-spacing -0.025em`), line-heights h1 `1.02` / h2 `1.05` / h3 `1.1`; body is
  `leading-relaxed` (1.625). Buttons `font-bold` (700). Don't leave them at Elementor defaults.
- **Padding / margin** — transcribe each section's exact Tailwind spacing (1 unit = 4px, e.g.
  `pt-14`=56px, `pb-8`=32px, `px-4`=16px, `px-6`=24px) into container `padding`, and the
  responsive variants (`md:` etc.) into `padding_tablet` / `padding_mobile`.
- **Container / column sizing** — the sitewide wrapper `.site-container` is `max-width:1400px`,
  `px-4` (16px) rising to `md:px-6` (24px), centered. Reproduce grid ratios as widths
  (e.g. footer `lg:grid-cols-4` → four 25% columns; a `2fr / 3fr` split → 40% / 60%).
- **Colors** — use the exact hex from `app/globals.css`: brand primary teal `#249dae`
  (`--primary`, buttons), heading navy `#0C335A` (nav + headings on light), dark navy
  `#151F2F` (`--secondary`, footer bg), white `#FFFFFF` (`--primary-foreground`). See
  `references/design-tokens.md` for the full map (neutrals are derived from the shadcn
  zinc oklch scale — hex approximations documented there).

After building, spot-check with `elementor-mcp-get-element-settings` and diff the value
against the source. If the source changes a value, the build must change too.

## Effects, links & interactions must match too (body AND header/footer)

Carry over every interactive/visual detail, not just the static layout:

- **Button/link targets** — every `href` (including `tel:+61296607061`,
  `mailto:info@williamadvisorygroup.com`, and internal routes) and its `target`/`rel` must
  match the source exactly. Whole-card links → the container `link` setting.
- **Hover states** — button hover (`hover:bg-primary/80`), nav link hover (`hover:bg-muted`),
  footer link hover (`text-white/95` → `hover:text-white`). Reproduce them, using a scoped
  `<style>` in an HTML widget where a native control can't express it.
- **Header/Footer effects** — replicate `site-header.tsx` / `site-footer.tsx`: fixed white
  header that hides on scroll-down (lg+, past 120px), Services/Industries dropdowns, the
  phone ghost button, the mobile burger → full-screen overlay with collapsible sub-panels,
  and the footer's dark-background inverted logo + "Website by Webhouse" credit. Match these
  token-for-token — see the `elementor-global-templates` skill.
- **JS/animation sections** — the clients marquee (`components/clients-marquee.tsx` +
  `.clients-marquee-*` CSS in `globals.css`) and any carousel/testimonial motion: where a
  native widget can't reproduce the interaction, embed a scoped HTML/CSS/JS block mirroring
  the source styling and controls.

## Editable images — collect into `new-site-images/` and place as widgets (never HTML)

The client must be able to swap images themselves in the Elementor/WordPress editor. So
images are handled two ways, together, on every page build:

1. **Copy every image the page actually uses into the repo folder `new-site-images/`.**
   - As you decompose the source page, note each real image reference (hero, logos, client
     marquee, testimonials, badges, section art, OG image). Resolve each to its file under
     `public/...` (assets are served from the site root, e.g. `public/home/hero.webp` →
     `/home/hero.webp`).
   - Copy that file into `new-site-images/`, preserving its subpath (e.g.
     `public/home/hero.webp` → `new-site-images/home/hero.webp`,
     `public/clients/acme.png` → `new-site-images/clients/acme.png`). Only copy images that
     are genuinely used — do not dump the whole `public/` tree. This folder is what the client
     uploads to their WordPress Media Library, so it must be exactly the live image set.
   - If `new-site-images/` already holds the file, leave it; just confirm it matches.

2. **Place every image as a native, editable Elementor image widget — never as raw HTML.**
   - Use `elementor-mcp-add-image` (or an `{ "elType":"widget","widgetType":"image" }` object)
     with the sideloaded `{ url, id }`. This gives the client a real image control.
   - Same for **background images**: prefer a container background via
     `background_image: { url, id }` over an `<img>` baked into an HTML widget.
   - **Do NOT** embed images as `<img src>` in an `add-html` widget, as inline CSS
     `background:url(...)`, or as base64 — those are not editable from the WP UI. The only
     images allowed inside an HTML widget are ones that literally cannot be a widget.
   - Every image widget keeps its `alt` text from the source `alt` attribute.

Net effect: the client uploads `new-site-images/` once to the Media Library, then edits or
replaces any picture directly through the Elementor image widgets.

## Prerequisites (verify once per session)

1. elementor-mcp connected: call `elementor-mcp-list-pages`. If it errors, the MCP didn't
   load — confirm `.mcp.json` `args` points at `emcp-proxy.mjs` in the project root, that the
   file exists, then reload the window. (Handshake proven working against the William host:
   79 `elementor-mcp-*` tools, server "MCP Tools for Elementor Server v2.2.0".)
2. Confirm Elementor version: `elementor-mcp-detect-elementor-version`.

## First: present the site page list so the user picks what to build next

Before building, **enumerate every page and show it to the user so they can choose which one
to build next.** Build the list fresh from `app/` + `lib/william-sitemap.ts` each time — read
the routes and data files, expand dynamic routes, and present it as a checklist noting what's
already built vs. pending. Current inventory:

**Core pages**
- Home — `app/page.tsx` (`/`)
- Services hub — `app/services/page.tsx` (`/services`)
- About — `app/about/page.tsx` (`/about`)
- Contact — `app/contact/page.tsx` (`/contact`)
- Free consultation — `app/free-consultation/page.tsx` (`/free-consultation`)
- Privacy Policy — `app/privacy-policy/page.tsx` (`/privacy-policy`)
- Thank You — `app/thank-you/page.tsx` (`/thank-you`)
- 404 — `app/not-found.tsx`

**Service detail pages** (top-level slugs, `app/[slug]/page.tsx` ← `lib/service-details.ts`,
rendered by `components/service-detail-page.tsx`)
- Growth & Strategy Consulting — `/growth-and-strategy-consulting`
- Outsourced CFO — `/outsourced-cfo`
- Business Valuations — `/business-valuations`
- Turnaround Management — `/turnaround-management`

**Business valuation locations** (`app/business-valuations/[location]/page.tsx` ←
`lib/business-valuation-locations.ts`) — `/business-valuations/<location>`

**Industries** (`app/industries/[slug]/page.tsx` ← `lib/industries.ts`, rendered by
`components/industry-landing-page.tsx`)
- Hub — `/industries`
- Building & Construction, Hospitality, Professional Services, Manufacturing, Retail
  (`/industries/<slug>`)

**Insights / blog**
- Hub — `/blog`
- Post — `/blog/<slug>` (`content/blog-posts/*.mdx`)
- Category — `/blog/category/<slug>` (`lib/blog-categories.ts`)
- Author — `/blog/author/<slug>` (`lib/blog-authors.ts`)

Ask the user which page to build, then proceed with the workflow below.

## Workflow

1. **Read the source route** `app/<route>/page.tsx` and follow its imports into the rendering
   `components/*.tsx` and `lib/*` data. List the page's sections in order (hero, services grid,
   industries, testimonials, FAQ, CTA, etc.).
2. **Identify or create the WP page**: `elementor-mcp-list-pages`. If it doesn't exist,
   `elementor-mcp-create-page`. Record the post ID.
3. **Collect + sideload images.** For each image the page uses: copy the file into
   `new-site-images/` (preserving its subpath — see "Editable images"), then
   `elementor-mcp-sideload-image` from production
   (`https://www.williamadvisorygroup.com/<path>`). Reuse the returned attachment id + url in
   **editable image widgets / container backgrounds — never HTML `<img>`**. Check
   `elementor-mcp-list-media` first to avoid duplicates.
4. **Build the body**: `elementor-mcp-delete-page-content(post_id)` then
   `elementor-mcp-import-template(post_id, [containers], position:-1)`. Use the container/flex
   model and design tokens — see `references/build-recipe.md` and `references/design-tokens.md`.
   Chunk large pages into multiple imports.
5. **Verify**: `elementor-mcp-get-page-structure(post_id)`. Compare section count and order
   against the source. Spot-check colors/fonts via `elementor-mcp-get-element-settings`.
6. **Publish** only when asked (`elementor-mcp-update-page-settings` status=publish). For the
   home page also set it as the static front page via WP REST settings (`show_on_front=page`,
   `page_on_front=<id>`).

## Critical gotchas

- **A "Proxy error" / timeout response can still mean the import SUCCEEDED.** Always verify with
  `get-page-structure` before retrying. Do NOT blind-retry — you'll double the content.
- **Chunk big imports.** One giant container tree times out the HTTP response. Import the hero
  first, verify, then append remaining sections with `position:-1`.
- **Mobile matters.** Every row container needs `flex_direction_mobile:"column"` and children
  `width_mobile:100`. Source breakpoints (Tailwind): sm 640, md 768, lg 1024, xl 1280.
- **Fonts:** headings/titles = Montserrat; body = Poppins. Both load via Google Fonts in
  `app/layout.tsx`. On the live WP theme, enqueue both faces (or a matching kit) so text
  doesn't fall back.

See `references/design-tokens.md` for the exact color/font/spacing → Elementor settings map,
and `references/build-recipe.md` for the container JSON recipe and widget patterns.
