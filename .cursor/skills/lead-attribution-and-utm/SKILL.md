---
name: lead-attribution-and-utm
description: >-
  Marketing site pattern for UTM / click-id capture (sessionStorage), enquiry
  referrer (pointer + submission URL), API sanitisation, and email inclusion.
  Use when adding forms, attribution, or aligning with webhouse-website behaviour.
---

# Lead attribution and UTM (William Advisory pattern)

## Goals

- Persist **first-touch** UTM and ad click ids (`gclid`, `fbclid`, etc.) across client-side navigations.
- Record **referrer context** for enquiries: link-to-enquiry flow, same-origin `document.referrer`, or current page URL.
- **Never trust** the client: validate `referrer_page` origin on the server; cap string length.
- Append a readable **Attribution** block to notification emails.

## Reference implementation (this repo)

| Piece | Role |
|--------|------|
| `lib/attribution.ts` | Param keys, session merge, `getEnquiryAttributionForSubmit`, `parseAttributionPayload` |
| `components/attribution-capture.tsx` | `useSearchParams` + `usePathname` → merge URL params into `sessionStorage` |
| `components/enquiry-referrer-capture.tsx` | `pointerdown` on links to enquiry destinations → store current `location.href` |
| `app/layout.tsx` | Mount `AttributionCapture` and `EnquiryReferrerCapture` once in `<body>` |
| `app/api/enquiry/route.ts` | `parseAttributionPayload(body.attribution)`; append lines to plain-text email |

## Upstream mirror

The **webhouse-website** repo uses the same architecture (`src/lib/attribution.ts`, `AttributionCapture`, `BookingReferrerCapture`, book-call API). When changing behaviour, consider updating both codebases or documenting differences here.

## Checklist for new lead forms

1. POST JSON includes `attribution: getEnquiryAttributionForSubmit(window.location.search)`.
2. API route uses `parseAttributionPayload` before storing or emailing.
3. If the form lives on a **new** route users reach via in-site links, add that path to `enquiry-referrer-capture` if it should behave like `/contact` (pointer storage).
4. Optional: set `NEXT_PUBLIC_SITE_URL` in deploy env so allowed referrer origins include previews/staging.

## Verification

- Land with `?utm_source=test` on home → navigate via client router → submit enquiry → email contains `utm_source`.
- From an internal page, click through to `/contact` → submit → `Referrer page` reflects the previous URL when applicable.
