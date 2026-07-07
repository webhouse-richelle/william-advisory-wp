import type { MetadataRoute } from "next"
import { WILLIAM_SITE_ENTRIES } from "@/lib/william-sitemap"

const SITE_URL = "https://www.williamadvisorygroup.com"

export default function sitemap(): MetadataRoute.Sitemap {
  return WILLIAM_SITE_ENTRIES.map((entry) => ({
    url: `${SITE_URL}${entry.path}`,
    lastModified: new Date(entry.lastModified),
    priority: entry.priority,
  }))
}
