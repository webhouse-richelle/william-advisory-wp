---
name: elementor-global-templates
description: "Build site-wide global Header and Footer as Elementor Pro Theme Builder templates (and set the global color/typography kit) so every page inherits them, replicating src/components/Header.astro and Footer.astro. Use when the user wants a global/site-wide header or footer, a Theme Builder template, or asks to make the nav/footer apply across all pages instead of per-page."
compatibility: claude-code-only
---

# Elementor global templates (Header / Footer / Kit)

Recreate the Astro `Header.astro` and `Footer.astro` as **Elementor Pro Theme Builder**
documents displayed site-wide, so page bodies contain only their own content (matching
the Astro layout where Header/Footer live in `Layout.astro`, not each page).

Pairs with the `astro-to-elementor` skill (page bodies) and the
`tyfrancis-elementor-replica` memory (live target, tokens, proxy).

## Sources of truth

| Template | Source | Data |
|----------|--------|------|
| Header | `src/components/Header.astro` | `NAV` in `src/consts.ts`, `Logo.astro`, `BUSINESS` |
| Footer | `src/components/Footer.astro` | `FOOTER_NAV` in `src/consts.ts`, `BUSINESS` |

`FOOTER_NAV` = `NAV` + Industries links + a Locations link. Header nav (lean): About,
Services, Team, Pricing, Resources, Contact. Read the actual files — do not rely on memory.

## Header spec (from Header.astro)

- Full-width bar, `--charcoal` (#202022) background, height 84px (68px mobile).
- Left: logo (sideload the site logo, link to `/`). Right: horizontal nav, white text,
  `futura-pt`, hover → `--orange`.
- Services / Industries have dropdown children — build as nav submenus (or an Elementor
  Pro Nav Menu widget pointed at a WP menu; see below).
- Mobile (<=1024px): collapse to a burger toggle.

## Footer spec (from Footer.astro)

- `--charcoal` background, white/muted text. Columns: business blurb + nav groups from
  `FOOTER_NAV` (Services, Industries, Locations) + contact block from `BUSINESS`.
- Bottom legal row: copyright + Privacy Policy link + the deliberately tiny Locations link.

## Match every value EXACTLY — fonts, spacing, effects, links

The Header/Footer must be a token-for-token replica of `Header.astro` / `Footer.astro`
+ their `global.css` rules, not an approximation. Copy each value verbatim:

- **Fonts** — nav/buttons/headings `futura-pt`, body/blurbs `neutra-text`; set
  `font_family` explicitly on every text element (don't rely on inheritance).
- **Sizes / weights / spacing** — exact px and weights from the CSS: nav link `15.5px/600`,
  call-pill `12.5px/600` letter-spacing `.02em`, footer nav `16.5px`, footer logo width
  `224px`, subtext `11px` letter-spacing `.22em`, partner logos height `38px`, social
  svg `24px`, logo height `20px` (set the image width so it renders 20px tall). Match
  line-heights and `letter-spacing` too.
- **Padding / container sizing** — header bar height `84px` (68 mobile), `0 55px` gutters
  (20 mobile); footer-top `46px 0`, footer-mid `42px 0`, footer-bottom `22px 0`; the
  footer-nav 3-col grid `gap 16px 40px`. Transcribe exactly, with mobile-reduced values.
- **Colors** — exact hex: charcoal `#202022`, orange `#F1A500`/hover `#d29200`, nav text
  `#e6e4e8` hover `#f8c46f` active `#F1A500`, footer text `#cfcfcf`/`#8d8a90`, etc.
- **Effects & links** — reproduce every hover (nav, call pill, footer links → orange,
  social hover), the sticky/`position:fixed` header behaviour, dropdown + mobile burger,
  the linked `©` → `/locations/`, `tel:` on the call pill, and pill radius `999px`. Use
  scoped `<style>` in an HTML widget for hovers a native control can't express.

After building, `get-element-settings` on each element and diff against the source; also
`get-page-structure` and re-fetch the live page to confirm the templates still render.

## How to build (this host has no WP-CLI — use REST + elementor-mcp)

Theme Builder header/footer are Elementor Pro **library documents** with
`_elementor_template_type` = `header` / `footer` and a display condition of
`include/general` (entire site).

1. **Best path — Elementor Pro Nav Menu:** create a WP menu (Appearance → Menus, or via
   REST `wp/v2/menus` + `menu-items`) mirroring `NAV` / `FOOTER_NAV`, then reference it
   from a Nav Menu widget. This keeps nav data-driven.
2. **Create the template document.** If an `elementor-mcp` tool exposes template-type /
   theme-builder creation (`elementor-mcp-list-templates`, `save-as-template`,
   `apply-template`), use it. Otherwise create the library post via WP REST:
   - POST a post of type `elementor_library` with meta `_elementor_template_type: header`
     (or `footer`) and `_elementor_edit_mode: builder`.
   - Set the display condition meta (`_elementor_conditions`: `["include/general"]`).
3. **Build the content** with the container model + tokens (see the
   `astro-to-elementor` build-recipe and design-tokens references).
4. **Verify** the condition is site-wide and the template renders on the home page and
   one interior page. Confirm the theme is `hello-elementor` so the theme's own
   header/footer don't double up.

If a step genuinely cannot be done via REST/MCP (e.g. assigning display conditions in
some Elementor versions), say so and hand off the exact wp-admin click-path:
Templates → Theme Builder → Header/Footer → Add New → Display Conditions → Entire Site.

## Global kit (do first)

Set brand colors + fonts on the active Elementor kit so header/footer and all pages
inherit them: `elementor-mcp-update-global-colors`, `elementor-mcp-update-global-typography`
(map: primary=plum, accent=orange, text=ink; primary font futura-pt, body neutra-text).
