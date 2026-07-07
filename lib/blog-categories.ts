/** Canonical blog categories (legacy WordPress `/blog/category/{slug}/`). */
export type BlogCategory = {
  slug: string
  label: string
  description: string
  /** ISO 8601 - used for sitemap when known */
  lastModified?: string
}

const STATIC_STAMP = "2026-04-17T12:00:00.000Z"

export const BLOG_CATEGORIES: BlogCategory[] = [
  {
    slug: "business-performance",
    label: "Business Performance",
    description:
      "Ideas and practical guidance on improving business performance, metrics, operations and outcomes.",
    lastModified: "2019-06-03T06:48:00.000Z",
  },
  {
    slug: "featured",
    label: "Featured",
    description: "Highlighted articles from the William Advisory Group insights library.",
    lastModified: STATIC_STAMP,
  },
]

const bySlug = new Map(BLOG_CATEGORIES.map((c) => [c.slug, c]))

export function getCategoryBySlug(slug: string): BlogCategory | undefined {
  return bySlug.get(slug)
}

export function getAllCategorySlugs(): string[] {
  return BLOG_CATEGORIES.map((c) => c.slug)
}

/** Keeps only known category slugs, preserves first-seen order. */
export function normalizeCategorySlugs(input: string[] | undefined): string[] {
  if (!input?.length) return []
  const seen = new Set<string>()
  const out: string[] = []
  for (const s of input) {
    if (bySlug.has(s) && !seen.has(s)) {
      seen.add(s)
      out.push(s)
    }
  }
  return out
}

export function categoryHref(slug: string): string {
  return `/blog/category/${slug}`
}
