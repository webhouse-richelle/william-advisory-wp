export type BlogAuthor = {
  slug: string
  name: string
  /** Shown under the name on the author page */
  role?: string
  /** Short bio on author archive and article footers */
  bio?: string
}

export const BLOG_AUTHORS: Record<string, BlogAuthor> = {
  "jake-elliott": {
    slug: "jake-elliott",
    name: "Jake Elliott",
    role: "Chartered Accountant",
    bio: 'Jake Elliott is a Chartered Accountant with extensive experience offering Outsourced CFO and other consulting services to businesses. His background working "in-business" allows him to provide clients with insights into their operational and financial performance beyond the capabilities of their accountant/bookkeepers.',
  },
}

export function getAuthorBySlug(slug: string): BlogAuthor | undefined {
  return BLOG_AUTHORS[slug]
}

export function getAllAuthorSlugs(): string[] {
  return Object.keys(BLOG_AUTHORS)
}
