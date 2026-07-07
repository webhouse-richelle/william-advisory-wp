import { getAllBlogPosts } from "@/content/blog"
import { getAllAuthorSlugs } from "@/lib/blog-authors"
import { BLOG_CATEGORIES } from "@/lib/blog-categories"
import { getAllIndustries, getIndustryPagePath } from "@/lib/industries"
import { getAllBusinessValuationLocationSlugs } from "@/lib/business-valuation-locations"
import { getAllServiceSlugs } from "@/lib/service-details"

export type WilliamSitemapEntry = {
  path: string
  /** ISO 8601 timestamp string */
  lastModified: string
  priority: number
}

/** Used for routes without a more specific content date (build-time snapshot). */
const STATIC_PAGE_STAMP = "2026-04-17T12:00:00.000Z"

function isoFromDateOnly(value: string) {
  const d = new Date(value)
  return Number.isNaN(d.getTime()) ? STATIC_PAGE_STAMP : d.toISOString()
}

export function buildWilliamSitemapEntries(): WilliamSitemapEntry[] {
  const entries: WilliamSitemapEntry[] = []

  const add = (path: string, priority: number, lastModified = STATIC_PAGE_STAMP) => {
    entries.push({ path, priority, lastModified })
  }

  add("/", 1)

  for (const slug of getAllServiceSlugs()) {
    add(`/${slug}`, 0.8)
  }
  for (const loc of getAllBusinessValuationLocationSlugs()) {
    add(`/business-valuations/${loc}`, 0.72)
  }
  add("/services", 0.85)

  add("/industries", 0.8)
  for (const industry of getAllIndustries()) {
    add(getIndustryPagePath(industry.slug), 0.75)
  }

  add("/blog", 0.6)
  for (const cat of BLOG_CATEGORIES) {
    entries.push({
      path: `/blog/category/${cat.slug}`,
      priority: 0.59,
      lastModified: cat.lastModified ?? STATIC_PAGE_STAMP,
    })
  }
  for (const authorSlug of getAllAuthorSlugs()) {
    add(`/blog/author/${authorSlug}`, 0.58)
  }
  for (const post of getAllBlogPosts()) {
    entries.push({
      path: `/blog/${post.slug}`,
      priority: 0.65,
      lastModified: isoFromDateOnly(post.publishedAt),
    })
  }

  add("/about", 0.65)
  add("/contact", 0.8)
  add("/free-consultation", 0.85)
  add("/privacy-policy", 0.25)

  const byPath = new Map<string, WilliamSitemapEntry>()
  for (const entry of entries) {
    byPath.set(entry.path, entry)
  }

  return [...byPath.values()].sort((a, b) => a.path.localeCompare(b.path))
}

export const WILLIAM_SITE_ENTRIES = buildWilliamSitemapEntries()

export const WILLIAM_SITE_PATHS = WILLIAM_SITE_ENTRIES.map((entry) => entry.path)

export function normalizePath(path: string) {
  if (path === "/") return path
  return path.endsWith("/") ? path.slice(0, -1) : path
}
