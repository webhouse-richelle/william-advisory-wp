# Design tokens → Elementor settings map

**Authoritative source:** `app/globals.css` (`:root` + `@theme inline` + `@layer base`) and
the font setup in `app/layout.tsx`. Re-read them before a build — if they changed, this
snapshot is stale. Snapshot as of 2026-07-07.

Tailwind v4 is in use. Resolve utility classes to raw values: **1 spacing unit = 4px**, root
`font-size: 16px`, so `text-base`=16px, `text-lg`=18, `text-xl`=20, `text-2xl`=24,
`text-3xl`=30, `text-5xl`=48, `text-7xl`=72; `px-4`=16px, `px-6`=24px, `pt-14`=56px, etc.

## Colors

Brand hexes are defined literally in `:root`; neutrals are shadcn/zinc oklch — hex
approximations given for Elementor (which wants hex). Confirm against source if precision
matters.

| Token (`--var`) | Value | Hex for Elementor | Used for |
|-----------------|-------|-------------------|----------|
| `--primary` | `#249dae` | `#249DAE` | brand teal — buttons, links, ring accent |
| `--primary-foreground` | `#ffffff` | `#FFFFFF` | text on primary |
| `--color-heading` | `#0c335a` | `#0C335A` | heading navy — nav chrome + all h1–h6 on light |
| `--secondary` | `#151f2f` | `#151F2F` | dark navy — footer background |
| `--secondary-foreground` | oklch(.985) | `#FAFAFA` | text on secondary |
| `--background` | oklch(1 0 0) | `#FFFFFF` | page background |
| `--foreground` | oklch(.141) | ~`#09090B` | body text (near-black) |
| `--muted` | oklch(.94) | ~`#E9E9EC` | light section fill |
| `--muted-foreground` | oklch(.552) | ~`#71717A` | secondary/subtle text; footer legal row |
| `--accent` | oklch(.967) | ~`#F4F4F5` | hover fills (nav/button ghost) |
| `--border` / `--input` | oklch(.92) | ~`#E4E4E7` | borders (header uses `#0C335A`/15) |
| `--destructive` | oklch(.577 .245 27) | ~`#DC2626` | error states |

## Typography

Fonts load via `next/font/google` in `app/layout.tsx`:

| Role | Family (CSS var) | Weights loaded |
|------|------------------|----------------|
| Headings / titles (h1–h6, `.font-heading`) | **Montserrat** (`--font-montserrat`) | 500, 600, 700, 800 |
| Body / reading copy (`.font-sans`, default) | **Poppins** (`--font-sans`) | 400, 500, 600, 700 |

Heading rules from `@layer base` (all `font-extrabold` = **800**, `tracking-tight` =
`letter-spacing:-0.025em`, color `#0C335A` on light / `--foreground` in dark):

| Tag | Size (base → `md:`) | Line-height |
|-----|---------------------|-------------|
| h1 | 48px → 72px | 1.02 |
| h2 | 30px → 48px | 1.05 |
| h3 | 20px → 24px | 1.1 |
| h4–h6 | inherit context size, extrabold | — |

Body: Poppins, base 16px, `leading-relaxed` = line-height **1.625**. Blog article headings
(`.prose-article`) render in Poppins, normal-case (not Montserrat).

Apply to a heading widget:
```
title_color: "#0C335A"
typography_typography: "yes"
typography_font_family: "Montserrat"
typography_font_size: { unit:"px", size:<base> }
typography_font_size_mobile: { unit:"px", size:<base> }
typography_font_size_tablet: { unit:"px", size:<md value> }   // md: kicks in ≥768px
typography_font_weight: "800"
typography_line_height: { unit:"em", size:<1.02 | 1.05 | 1.1> }
typography_letter_spacing: { unit:"em", size:-0.025 }
```

## Buttons (primary CTA — `variant="default"`)

From `components/ui/button.tsx`. The primary/default button (e.g. "Book a Free Consultation"):
```
button_text_color: "#FFFFFF"
background_color: "#249DAE"                     // --primary
button_background_hover_color: "#249DAE"        // hover = primary/80 (~80% opacity); set opacity 0.8 or use rgba(36,157,174,0.8)
hover_color: "#FFFFFF"
border_radius: { unit:"px", top:36, right:36, bottom:36, left:36 }   // rounded-4xl ≈ 0.875rem*2.6 ≈ 36px
text_padding: { unit:"px", top:0, right:24, bottom:0, left:24 }      // px-6 (md: px-8 = 32); height h-12 = 48px (md h-13 = 52px)
typography_typography:"yes"; typography_font_family:"Montserrat"; typography_font_size:{unit:"px",size:16}; typography_font_weight:"700"
```
Other variants: `outline` (border `#E4E4E7`, white bg, hover bg `#F4F4F5`), `secondary`
(bg `#151F2F`, white text), `ghost` (transparent, hover bg `#F4F4F5`) — used by the header
phone button, `text-[#0C335A]`. `link` (teal text, underline on hover).

## Radii

`--radius: 0.875rem` (14px). Scale: `sm` ×0.6 ≈ 8px, `md` ×0.8 ≈ 11px, `lg` ×1 = 14px,
`xl` ×1.4 ≈ 20px, `2xl` ×1.8 ≈ 25px, `3xl` ×2.2 ≈ 31px, `4xl` ×2.6 ≈ 36px (buttons).
Nav links / dropdown pills use `rounded-full` (999px).

## Layout / spacing

- Sitewide wrapper `.site-container`: `max-width:1400px`, `px-4` (16px) → `md:px-6` (24px),
  `margin-inline:auto`.
- Header height `5.5rem` = **88px**; body content has `padding-top: 5.5rem` to clear the fixed
  header. Header horizontal padding `px-4 sm:px-6 lg:px-8 xl:px-10`.
- Footer: `pt-14 pb-8` → `md:pt-16`; bottom bar `pt-5 pb-8`, `border-top` `#FFFFFF`/15.

## Global kit (do once)

Set brand colors + fonts on the Elementor global kit so widgets inherit them, reducing
per-widget overrides:
- `elementor-mcp-update-global-colors`: primary → `#249DAE`, secondary → `#151F2F`,
  text → `#09090B`, accent → `#0C335A` (heading navy).
- `elementor-mcp-update-global-typography`: primary/heading font **Montserrat**, body/text
  font **Poppins**.
