# Container-model build recipe (elementor-mcp)

Elementor supports both the classic section/column model and the newer **container
(flexbox)** model — use **containers**. Values below use William Advisory tokens (see
`design-tokens.md`).

## Section = one top-level container

```jsonc
{
  "elType": "container",
  "settings": {
    "content_width": "full",              // full-bleed section
    "flex_direction": "column",           // stack the inner rows
    "padding": { "unit":"px", "top":56, "right":24, "bottom":56, "left":24,
                 "isLinked":false },       // e.g. pt-14 / px-6
    "padding_mobile": { "unit":"px", "top":40, "right":16, "bottom":40, "left":16 },
    // background:
    "background_background": "classic",
    "background_color": "#FFFFFF"          // or "#151F2F" for the dark footer band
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
    "width": { "unit":"px", "size":1400 } // .site-container max-width, centered
  },
  "elements": [
    { "elType":"container",
      "settings": { "width": {"unit":"%","size":50}, "width_mobile": {"unit":"%","size":100} },
      "elements": [ /* widgets */ ] }
  ]
}
```

## Widgets

Prefer the dedicated adders when building fresh, or embed widget objects in the import tree:
- Heading → `elementor-mcp-add-heading` / `{ "elType":"widget","widgetType":"heading" }`
  (Montserrat, 800, `#0C335A`)
- Body copy → `add-text-editor` (Poppins, line-height 1.625)
- Image → `add-image` (use sideloaded `{url,id}` — never HTML `<img>`)
- Button → `add-button` (primary pill tokens from design-tokens.md: teal `#249DAE`, radius 36px)
- Icon list / image box / testimonial / tabs / accordion / google-maps → matching adders
- Linkable card = wrap content in a container and set `settings.link: { "url": "<path>" }`

## Forms (Elementor Pro)

The site's enquiry form (`components/enquiry-form.tsx`) posts to `app/api/enquiry/route.ts`
(Resend email). In Elementor, reproduce it as a `form` widget with `form_fields[]`
(name/email/phone/message), plus `email_to` (`info@williamadvisorygroup.com`) and
`redirect_to: /thank-you`. Requires Elementor Pro active. If Pro forms can't reach the same
Resend backend, note the difference to the user.

## Import + verify loop

```
elementor-mcp-delete-page-content(post_id)
elementor-mcp-import-template(post_id, [hero_container], position:-1)
elementor-mcp-get-page-structure(post_id)          # confirm hero landed
elementor-mcp-import-template(post_id, [section2, section3, ...], position:-1)
elementor-mcp-get-page-structure(post_id)          # confirm count/order vs source
```

- **Never blind-retry on a "Proxy error"/timeout — verify first.** The import often succeeded
  server-side even when the HTTP response failed.
- Keep each import small enough to return within the timeout; split by section.
- After building, spot-check with `elementor-mcp-get-element-settings` that colors, font
  family, and radii match the tokens.

## Responsive checklist (per section)

- Row containers: `flex_direction_mobile:"column"`.
- Column children: `width_mobile:{unit:"%",size:100}`.
- Reduce side padding on mobile (`px-6` 24 → `px-4` 16) and step heading sizes down per the
  base-vs-`md:` sizes in design-tokens.md. Tailwind breakpoints: sm 640, md 768, lg 1024,
  xl 1280.
