declare module "*.mdx" {
  import type { ComponentType } from "react"

  const MDXComponent: ComponentType
  export default MDXComponent

  export const metadata: {
    title: string
    slug: string
    excerpt: string
    publishedAt: string
    author: string
    authorSlug: string
    /** Slugs matching `lib/blog-categories` (e.g. `business-performance`, `featured`). */
    categories?: string[]
    mainImageUrl?: string
    mainImageAlt?: string
  }
}
