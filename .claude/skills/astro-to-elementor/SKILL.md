---
name: astro-to-elementor
description: "Build a WordPress/Elementor page as a 1:1 replica of an Astro source page (src/pages/*.astro) using the elementor-mcp tools over the WP REST API. Use whenever the user wants to recreate, port, rebuild, or sync a page from this Astro codebase onto the live Elementor site, or asks to build the home/about/services/team/contact/pricing/resources page in Elementor to match the code."
compatibility: claude-code-only
---

# Astro → Elementor (1:1 page builds via elementor-mcp)

Recreate a page from the TY Francis Astro codebase onto the live WordPress/Elementor
site so it matches the source **section-for-section, token-for-token**. Uses the
**elementor-mcp** MCP tools (REST-based), NOT WP-CLI or browser automation.

This project's live target, credentials, permalink quirks, and the patched proxy are
documented in the `tyfrancis-elementor-replica` memory. The proxy runs from
`wordpress/emcp-proxy.mjs` (three host-specific patches) — do not revert `.mcp.json`
to `npx`.

## Golden rule of 1:1 fidelity

**The Astro source is the single source of truth. Never invent content.** For each page:

| Content | Source file |
|---------|-------------|
| Page body sections & copy | `src/pages/<page>.astro` |
| Shared data (team, testimonials) | `src/data.ts` |
| Business info, nav, footer nav | `src/consts.ts` (`BUSINESS`, `NAV`, `FOOTER_NAV`) |
| Colors, fonts, spacing, breakpoints | `src/styles/global.css` `:root` + per-section CSS |
| Header / Footer (global templates) | `src/components/Header.astro` / `Footer.astro` — see `elementor-global-templates` skill |
| Hero markup | `src/components/PageHero.astro` |
| Images | `src/pages` refs → `public/images/...`; copy each used file into `new-site-images/` and place it as an editable **image widget** (see "Editable images" below) |

Read the actual `.astro` file every time — do not rely on memory of it. Decompose the
page into ordered sections, then map each section to an Elementor container.

## Match every value EXACTLY — no eyeballing, no "close enough"

Fidelity is not just content and section order. Every **numeric and stylistic value**
must be copied verbatim from the source CSS (`global.css` `:root` + the per-section
rules) into the Elementor setting — never approximated, rounded, or invented:

- **Font family** per role: titles/headings `futura-pt`, main body `neutra-text`,
  small subheads/labels the system UI stack. Set `typography_font_family` explicitly on
  every text widget; do not rely on inherited defaults.
- **Font size** — read the exact px (e.g. hero h1 `46px`, section h2 `34px`, body
  `16.5px`, sub `17px`) and set `typography_font_size` to that number. Copy the mobile
  size from the `@media` query into `typography_font_size_mobile`.
- **Font weight, line-height, letter-spacing** — match the rule (headings weight `400`
  line-height `1.15`; buttons `600`; etc.). Don't leave them at Elementor defaults.
- **Padding / margin** — transcribe each section's exact padding (e.g. `.reasons .body`
  `64px 60px`, `.expertise .intro` `46px 56px`) into the container `padding`, and the
  mobile-reduced values into `padding_mobile`. Same for widget `_margin`.
- **Container / column sizing** — reproduce the grid ratios as widths: `2fr 1.5fr 1.5fr`
  → `40% / 30% / 30%`; `2fr / 3fr` → `40% / 60%`. Respect `--maxw:1180px`, the `55px`
  side gutters, `min-height` values, and `flex-gap` from the source.
- **Colors** — use the exact hex from `:root` (charcoal `#202022`, plum `#330E2C`,
  btn-plum `#79388B`, orange `#F1A500`, muted greys like `#eaeaea`/`#dadada`/`#b6b3b9`),
  not a global-kit slot that might differ by a shade.

After building, spot-check with `get-element-settings` and diff the value against the
CSS. If the source changes a value, the build must change too.

## Effects, links & interactions must match too (body AND header/footer)

Carry over every interactive/visual detail, not just the static layout:

- **Button/link targets** — every `href` (including `tel:`/`mailto:` and hash anchors),
  `target`/`rel`, and which element is the click target (e.g. whole-card links via the
  container `link` setting) must match the Astro markup exactly.
- **Hover states** — button hover bg/text colors (`button_background_hover_color`,
  `hover_color`), nav link hover color (`#f8c46f`), footer link hover (`#F1A500`), card
  hover, etc. Reproduce them, using scoped `<style>` in an HTML widget where a native
  control doesn't exist.
- **Header/Footer effects** — replicate the source behaviours from `Header.astro` /
  `Footer.astro`: the call-pill and nav hover/active colors, dropdown/submenu and mobile
  burger behaviour, the linked `©` → `/locations/`, social-icon hover, subscribe form,
  radii (pill `999px`) and paddings. Match these token-for-token just like the body.
- **Carousels/JS sections** (reasons, testimonials) — preserve the exact copy and, where
  a native widget can't reproduce the interaction, embed a scoped HTML/CSS/JS carousel
  that mirrors the source styling and controls.

## Editable images — collect into `new-site-images/` and place as widgets (never HTML)

The client must be able to swap images themselves in the Elementor/WordPress editor.
So images are handled two ways, together, on every page build:

1. **Copy every image the page actually uses into the repo folder `new-site-images/`.**
   - As you decompose the source page, note each real image reference (hero, logos,
     partner/badge strips, team photos, section art, background images, OG image).
     Resolve each to its file under `public/images/...`.
   - Copy that file into `new-site-images/`, preserving its subfolder path
     (e.g. `public/images/team/helen.jpg` → `new-site-images/team/helen.jpg`,
     `public/images/badges/...` → `new-site-images/badges/...`). Only copy images that
     are genuinely used somewhere on the site — do not dump the whole `public/images/`
     tree. This folder is what the client uploads to their WordPress Media Library, so it
     must contain exactly the live image set and nothing stale.
   - If `new-site-images/` already holds the file, leave it; just confirm it matches.

2. **Place every image as a native, editable Elementor image widget — never as raw HTML.**
   - Use `elementor-mcp-add-image` (or an `{ "elType":"widget", "widgetType":"image" }`
     object) with the sideloaded `{ url, id }`. This gives the client a real image
     control they can click and replace in the editor.
   - The same applies to **background images**: prefer a container background set via
     `background_image: { url, id }` (an editable control) over an `<img>` baked into an
     HTML widget.
   - **Do NOT** embed images as `<img src>` inside an `add-html` / HTML widget, as inline
     CSS `background:url(...)`, or as base64. Those are not editable from the WordPress UI
     and defeat the purpose. The only images allowed inside an HTML widget are ones that
     literally cannot be a widget (e.g. an image baked into a scoped-CSS carousel) — and
     even then, prefer refactoring so the client can still swap it.
   - Every image widget keeps its `alt` text from the source `alt` attribute.

Net effect: the client uploads the `new-site-images/` folder once to the Media Library,
then edits or replaces any picture directly through the Elementor image widgets.

## Prerequisites (verify once per session)

1. elementor-mcp connected: call `elementor-mcp-list-pages`. If it errors, the MCP
   didn't load — check `.mcp.json` points at `wordpress/emcp-proxy.mjs` and restart.
2. Confirm Elementor version: `elementor-mcp-detect-elementor-version`.

## First: present the site page list so the user picks what to build next

Before building, **enumerate every page on the site and show it to the user so they can
choose which one to build next.** Build the list fresh from `src/pages/` each time (it
changes) — read the folder, expand dynamic routes, and present it as a checklist noting
what's already built vs. pending. Current inventory:

**Core pages** (`src/pages/*.astro`)
- Home — `index.astro` (`/`)
- About — `about.astro` (`/about/`)
- Services — `services.astro` (`/services/`)
- Team — `team.astro` (`/team/`)
- Contact — `contact.astro` (`/contact/`)
- Pricing — `pricing.astro` (`/pricing/`)
- Resources — `resources.astro` (`/resources/`)

**Section index / location pages**
- Industries — `industries/index.astro` (`/industries/`)
- Locations — `locations/index.astro` (`/locations/`)
- Marrickville — `locations/marrickville.astro` (`/locations/marrickville/`)

**Team bio pages** (dynamic `[slug].astro`, one per `TEAM` member in `src/data.ts`)
- Helen Francis, Tannous Francis JP, Angela Worthington, Alycia, Kym Hurst,
  Lauren Tran, Juliet (`/<slug>/`)

**Utility / legal**
- Privacy Policy — `privacy-policy.astro` (`/privacy-policy/`)
- Thank You — `thank-you.astro` (`/thank-you/`)
- 404 — `404.astro`

Ask the user which page to build, then proceed with the workflow below for that page.

## Workflow

1. **Read the source page** `src/pages/<page>.astro` end to end. List its sections in
   order (hero, expertise, reasons, family band, testimonials, CTA, etc.).
2. **Identify or create the WP page**: `elementor-mcp-list-pages`. If it doesn't exist,
   `elementor-mcp-create-page`. Record the post ID.
3. **Collect + sideload images.** For each image the page uses: copy the file into
   `new-site-images/` (preserving its subpath — see "Editable images" above), then
   `elementor-mcp-sideload-image` from the Vercel deploy
   (`https://ty-francis.vercel.app/images/...`). Reuse the returned attachment id + url
   in **editable image widgets / container backgrounds — never HTML `<img>`**. Check
   `elementor-mcp-list-media` first to avoid duplicates.
4. **Build the body**: `elementor-mcp-delete-page-content(post_id)` then
   `elementor-mcp-import-template(post_id, [containers], position:-1)`. Use the
   container/flex model and design tokens — see `references/build-recipe.md` and
   `references/design-tokens.md`. Chunk large pages into multiple imports.
5. **Verify**: `elementor-mcp-get-page-structure(post_id)`. Compare section count and
   order against the source. Spot-check colors/fonts via `elementor-mcp-get-element-settings`.
6. **Publish** only when asked (`elementor-mcp-update-page-settings` status=publish).
   For the home page also set it as the static front page via WP REST settings
   (`show_on_front=page`, `page_on_front=<id>`).

## Critical gotchas (learned from the LocalWP build)

- **A "Proxy error" / timeout response can still mean the import SUCCEEDED.** Always
  verify with `get-page-structure` before retrying. Do NOT blind-retry — you'll double
  the content.
- **Chunk big imports.** One giant container tree times out the HTTP response. Import
  the hero first, verify, then append remaining sections with `position:-1`.
- **Mobile matters.** Every row container needs `flex_direction_mobile:"column"` and
  children need `width_mobile:100`. Source breakpoints: 1024px and 760px.
- **Fonts:** headings/titles = `futura-pt`; main body = `neutra-text` (falls back to
  futura-pt); small subheadings/labels = system UI stack. Both custom faces load via
  the Adobe kit — confirm the kit is enqueued on the live theme, else text falls back.

See `references/design-tokens.md` for the exact color/font/spacing → Elementor settings
map, and `references/build-recipe.md` for the container JSON recipe and widget patterns.
