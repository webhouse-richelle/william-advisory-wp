# Container-model build recipe (elementor-mcp)

The technique proven on the LocalWP build. Elementor supports both the classic
section/column model and the newer **container (flexbox)** model — use **containers**.

## Section = one top-level container

```jsonc
{
  "elType": "container",
  "settings": {
    "content_width": "full",              // full-bleed section
    "flex_direction": "column",           // stack the inner rows
    "padding": { "unit":"px", "top":80, "right":60, "bottom":80, "left":60,
                 "isLinked":false },
    "padding_mobile": { "unit":"px", "top":48, "right":20, "bottom":48, "left":20 },
    // background:
    "background_background": "classic",
    "background_color": "#f6f6f6"
    // OR image:
    // "background_image": { "url": "<sideloaded url>", "id": <attach id> },
    // "background_size": "cover", "background_position": "center center",
    // "background_overlay_color": "#000000",
    // "background_overlay_opacity": { "unit":"px", "size":0.35 }
  },
  "elements": [ /* inner row containers + widgets */ ]
}
```

## Row of columns

```jsonc
{
  "elType": "container",
  "settings": {
    "flex_direction": "row",
    "flex_direction_mobile": "column",    // ALWAYS stack on mobile
    "flex_gap": { "unit":"px", "size":32 },
    "content_width": "boxed",
    "width": { "unit":"px", "size":1180 } // --maxw, centered
  },
  "elements": [
    { "elType":"container",
      "settings": { "width": {"unit":"%","size":50}, "width_mobile": {"unit":"%","size":100} },
      "elements": [ /* widgets */ ] }
  ]
}
```

## Widgets

Prefer the dedicated adders when building fresh, or embed widget objects in the
import tree:
- Heading → `elementor-mcp-add-heading` / `{ "elType":"widget","widgetType":"heading" }`
- Body copy → `add-text-editor`
- Image → `add-image` (use sideloaded `{url,id}`)
- Button → `add-button` (pill tokens from design-tokens.md)
- Icon list / image box / testimonial / tabs / accordion / google-maps → matching adders
- Linkable card = wrap content in a container and set `settings.link: { "url": "<path>" }`

## Forms (Elementor Pro)

Contact form = a `form` widget with `form_fields[]` (name/email/message), plus
`email_to` and `redirect_to` (e.g. `/thank-you/`). Requires Elementor Pro active.

## Import + verify loop

```
elementor-mcp-delete-page-content(post_id)
elementor-mcp-import-template(post_id, [hero_container], position:-1)
elementor-mcp-get-page-structure(post_id)          # confirm hero landed
elementor-mcp-import-template(post_id, [section2, section3, ...], position:-1)
elementor-mcp-get-page-structure(post_id)          # confirm count/order vs source
```

- **Never blind-retry on a "Proxy error"/timeout — verify first.** The import often
  succeeded server-side even when the HTTP response failed.
- Keep each import small enough to return within the timeout; split by section.
- After building, spot-check with `elementor-mcp-get-element-settings` that colors,
  font family, and radii match the tokens.

## Responsive checklist (per section)

- Row containers: `flex_direction_mobile:"column"`.
- Column children: `width_mobile:{unit:"%",size:100}`.
- Reduce side padding on mobile (60→20px) and font sizes per the source CSS media
  queries at 1024px and 760px.
