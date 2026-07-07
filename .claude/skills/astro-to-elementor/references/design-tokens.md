# Design tokens → Elementor settings map

**Authoritative source:** `src/styles/global.css` `:root` block. Re-read it before a
build — if it has changed, this snapshot is stale. Snapshot as of 2026-07-01:

## Colors

| Token | Hex | Used for |
|-------|-----|----------|
| `--charcoal` / `--charcoal-2` | `#202022` | header, footer, dark content blocks |
| `--plum` | `#330E2C` | submit band + personal/card backgrounds |
| `--plum-dark` | `#260A21` | plum hovers |
| `--plum-light` | `#4a1840` | accents / gradients |
| `--btn-plum` | `#79388B` | **buttons only** |
| `--btn-plum-hover` | `#622e72` | button hover |
| `--purple` | `#8c3a97` | numbers, icon accents |
| `--purple-hover` | `#7a3185` | |
| `--orange` | `#F1A500` | CTA / yellow accents |
| `--orange-hover` | `#d29200` | CTA hover |
| `--gray` | `#ededed` | light card |
| `--offwhite` | `#f6f6f6` | section backgrounds |
| `--ink` | `#000000` | body text |
| `--muted` | `#6f6f6f` | secondary text |
| `--line` | `#e3e3e3` | borders |

## Typography

| Role | Family | Notes |
|------|--------|-------|
| Titles / headings (h1–h6) | `futura-pt` | weight 400, line-height ~1.15 |
| Main reading body | `neutra-text` | falls back to `futura-pt` |
| Small subheads / labels | system UI stack | `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto…` |

Base body size `--body: 16.5px`. Container max width `--maxw: 1180px`. Header height 84px
(68px mobile).

Apply to heading widgets:
```
title_color: <hex>
typography_typography: "yes"
typography_font_family: "futura-pt"
typography_font_size: { unit:"px", size:<n> }
typography_font_size_mobile: { unit:"px", size:<n> }
typography_font_weight: "400"
typography_line_height: { unit:"em", size:1.15 }
```

## Buttons (pill)

```
button_text_color: "#ffffff"
background_color: "#79388B"            // --btn-plum
button_background_hover_color: "#622e72"
hover_color: "#ffffff"
border_radius: { unit:"px", top:999, right:999, bottom:999, left:999 }
text_padding: { unit:"px", top:10, right:44, bottom:10, left:44 }
typography_typography:"yes"; typography_font_size:{unit:"px",size:16.5}; typography_font_weight:"600"
```
Orange CTA variant: `background_color:"#F1A500"`, hover `#d29200`.

## Global kit (do once)

Set these on the Elementor global kit so widgets inherit them, reducing per-widget
overrides:
- `elementor-mcp-update-global-colors`: map primary→plum, secondary→charcoal,
  accent→orange, text→ink.
- `elementor-mcp-update-global-typography`: primary font futura-pt, text font neutra-text.
