---
name: elementor-global-templates
description: "Build site-wide global Header and Footer as Elementor Pro Theme Builder templates (and set the global color/typography kit) so every page inherits them, replicating components/site-header.tsx and site-footer.tsx from the William Advisory Group Next.js codebase. Use when the user wants a global/site-wide header or footer, a Theme Builder template, or asks to make the nav/footer apply across all pages instead of per-page."
compatibility: claude-code-only
---

# Elementor global templates (Header / Footer / Kit)

Recreate the Next.js `SiteHeader` and `SiteFooter` as **Elementor Pro Theme Builder**
documents displayed site-wide, so page bodies contain only their own content (matching the
Next.js layout where `SiteHeader`/`SiteFooter` live in `app/layout.tsx`, not each page).

Pairs with the `nextjs-to-elementor` skill (page bodies) and the
`william-advisory-elementor-replica` memory (live target, tokens, proxy).

## Sources of truth

| Template | Source | Data |
|----------|--------|------|
| Header | `components/site-header.tsx` | inline `serviceLinks`, `industryLinks`, nav links, `WilliamLogo` |
| Footer | `components/site-footer.tsx` | inline `serviceLinks`, `navLinks`, `BarkCoeBadge`, `SocialMediaLinks`, `WilliamLogo` |

Read the actual files — do not rely on memory (nav sets are inline `const` arrays in each
component, not a shared consts file).

## Header spec (from `site-header.tsx`)

- **Fixed** top bar, full width, **white** background, `border-b border-[#0C335A]/15`,
  height `5.5rem` (**88px**). Horizontal padding `px-4 sm:px-6 lg:px-8 xl:px-10`.
- **Left:** `WilliamLogo` (`/william-advisory-logo.png`, intrinsic 400×90, rendered `h-14`
  56px → `sm:h-16` 64px → `md:h-[4.25rem]` 68px, width auto), linked to `/`.
- **Desktop nav (lg+):** navy `#0C335A`, `font-semibold`, `text-base` (16px), pill hover
  `hover:bg-muted`. Order: **Services** (dropdown), **Industries** (dropdown), **About**,
  **Insights** (`/blog`), **Contact**. The Services/Industries triggers are themselves links
  (`/services`, `/industries`) that also open a dropdown.
  - Services dropdown: Growth & Strategy (`/growth-and-strategy-consulting`), Outsourced CFO
    (`/outsourced-cfo`), Business Valuations (`/business-valuations`), Turnaround Management
    (`/turnaround-management`).
  - Industries dropdown: Building & Construction (`/industries/building-and-construction`),
    Hospitality (`/industries/hospitality`), Professional Services
    (`/industries/professional-services`), Manufacturing (`/industries/manufacturing`),
    Retail (`/industries/retail`).
- **Right (lg+):** phone ghost button `tel:+61296607061` → "(02) 9660 7061" (solid phone icon,
  navy text, hover bg-muted), then primary button "Book a Free Consultation" → `/free-consultation`.
- **Scroll behaviour (lg+ only):** stays visible until scrollY > 120px, then hides on
  scroll-down / reveals on scroll-up (`transition-transform`, `-translate-y-full`).
- **Mobile (<lg):** phone icon + burger. Burger opens a **full-screen overlay** (slides from
  top) with large nav items and **collapsible Services / Industries sub-panels**, ending in a
  full-width "Book a Free Consultation" button and the phone link.

## Footer spec (from `site-footer.tsx`)

- Background `--secondary` `#151F2F`, text white / `text-white/95` (muted legal row
  `text-muted-foreground`). Wrapper `.site-container` (max-width 1400px), `pt-14 pb-8 md:pt-16`.
- **4-column grid** (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`):
  1. `WilliamLogo forDarkBackground` (rendered white via `brightness-0 invert`) + `BarkCoeBadge`.
  2. **Services:** Growth & Strategy Consulting, Outsourced CFO, Business Valuations,
     Turnaround Management (same hrefs as header).
  3. **Company:** Industries (`/industries`), About (`/about`), Insights (`/blog`),
     Book a Free Consultation (`/free-consultation`), Contact (`/contact`).
  4. **Contact us:** phone `tel:+61296607061` "(02) 9660 7061", email
     `mailto:info@williamadvisorygroup.com`, then `SocialMediaLinks`.
- **Bottom bar:** `border-t border-white/15`. Left: `© <current year> William Advisory Group.
  All rights reserved.` + "Website by Webhouse" link →
  `https://webhouse.com.au/?utm_source=williamadvisorygroup.com` (`target=_blank`,
  `rel=noopener noreferrer`). Right: Privacy Policy → `/privacy-policy`.

## Match every value EXACTLY — fonts, spacing, effects, links

The Header/Footer must be a token-for-token replica, not an approximation. Copy each value
verbatim from the source + `app/globals.css` (see `nextjs-to-elementor/references/design-tokens.md`):

- **Fonts** — nav/buttons/headings `Montserrat`, body/links `Poppins`; set `font_family`
  explicitly on every text element (don't rely on inheritance).
- **Sizes / weights / spacing** — nav link `16px`/semibold(600), header height `88px`, logo
  render height 56→68px, footer nav links `font-medium` leading `1.35`, footer column headings
  (`Services`/`Company`/`Contact us`) `font-semibold` white. Transcribe exact px and weights.
- **Colors** — header bg `#FFFFFF`, nav text/icons `#0C335A`, hover fill `--muted` (~`#E9E9EC`);
  footer bg `#151F2F`, text `#FFFFFF` / `rgba(255,255,255,0.95)`, muted legal `~#71717A`,
  borders `rgba(255,255,255,0.15)`; primary button teal `#249DAE`.
- **Effects & links** — reproduce the fixed header + scroll-hide (lg+, past 120px), the
  Services/Industries dropdowns, mobile burger → full-screen overlay with collapsible panels,
  the inverted white footer logo, `tel:`/`mailto:` targets, the external Webhouse credit, and
  button pill radius (`rounded-4xl` ≈ 36px). Use scoped `<style>`/`<script>` in an HTML widget
  for behaviour a native control can't express.

After building, `elementor-mcp-get-element-settings` on each element and diff against source;
also `get-page-structure` and re-fetch the live page to confirm the templates render.

## How to build (this host has no WP-CLI — use REST + elementor-mcp)

Theme Builder header/footer are Elementor Pro **library documents** with
`_elementor_template_type` = `header` / `footer` and a display condition of `include/general`
(entire site).

1. **Best path — Elementor Pro Nav Menu:** create a WP menu (Appearance → Menus, or via REST
   `wp/v2/menus` + `menu-items`) mirroring the header/footer link sets, then reference it from a
   Nav Menu widget. Keeps nav data-driven.
2. **Create the template document.** If an `elementor-mcp` tool exposes template-type /
   theme-builder creation (`elementor-mcp-list-templates`, `save-as-template`, `apply-template`),
   use it. Otherwise create the library post via WP REST:
   - POST a post of type `elementor_library` with meta `_elementor_template_type: header`
     (or `footer`) and `_elementor_edit_mode: builder`.
   - Set the display condition meta (`_elementor_conditions`: `["include/general"]`).
3. **Build the content** with the container model + tokens (see the `nextjs-to-elementor`
   build-recipe and design-tokens references).
4. **Verify** the condition is site-wide and the template renders on the home page and one
   interior page. Confirm the active theme (e.g. `hello-elementor`) doesn't also output its own
   header/footer.

If a step genuinely cannot be done via REST/MCP (e.g. assigning display conditions in some
Elementor versions), say so and hand off the exact wp-admin click-path: Templates → Theme
Builder → Header/Footer → Add New → Display Conditions → Entire Site.

## Global kit (do first)

Set brand colors + fonts on the active Elementor kit so header/footer and all pages inherit
them: `elementor-mcp-update-global-colors`, `elementor-mcp-update-global-typography`
(map: primary → teal `#249DAE`, secondary → dark navy `#151F2F`, accent → heading navy
`#0C335A`, text → `#09090B`; primary/heading font **Montserrat**, body font **Poppins**).
