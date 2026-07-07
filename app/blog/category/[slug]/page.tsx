import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ChevronRightIcon } from "@heroicons/react/24/solid"
import { BlogPostCard } from "@/components/blog-post-card"
import { getBlogPostsByCategorySlug } from "@/content/blog"
import { getAllCategorySlugs, getCategoryBySlug } from "@/lib/blog-categories"
import { buildPageMetadata } from "@/lib/seo"

type Props = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getAllCategorySlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const category = getCategoryBySlug(slug)
  if (!category) {
    return buildPageMetadata({
      title: "Insights",
      description: "Business insights and articles from William Advisory Group.",
      path: "/blog",
    })
  }

  return buildPageMetadata({
    title: category.label,
    description: category.description,
    path: `/blog/category/${slug}`,
  })
}

export default async function BlogCategoryPage({ params }: Props) {
  const { slug } = await params
  const category = getCategoryBySlug(slug)
  if (!category) notFound()

  const posts = getBlogPostsByCategorySlug(slug)

  return (
    <main className="min-h-[40vh]">
      <header className="border-b border-border bg-muted/30">
        <div className="site-container py-10 md:py-12">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
            <Link href="/" className="text-foreground/90 transition-colors hover:text-primary">
              Home
            </Link>
            <span className="inline-flex items-center text-muted-foreground/80" aria-hidden>
              <ChevronRightIcon className="size-3.5" />
            </span>
            <Link href="/blog" className="text-foreground/90 transition-colors hover:text-primary">
              Insights
            </Link>
            <span className="inline-flex items-center text-muted-foreground/80" aria-hidden>
              <ChevronRightIcon className="size-3.5" />
            </span>
            <span className="text-foreground" aria-current="page">
              {category.label}
            </span>
          </nav>

          <h1 className="mt-4 max-w-3xl text-balance font-sans normal-case md:mt-5">{category.label}</h1>
          <p className="mt-4 max-w-3xl text-pretty text-base text-muted-foreground md:text-lg">{category.description}</p>

          <p className="mt-6 text-sm text-muted-foreground">
            {posts.length} article{posts.length === 1 ? "" : "s"}
          </p>
        </div>
      </header>

      <section className="py-14 md:py-20">
        <div className="site-container">
          {posts.length === 0 ? (
            <p className="text-muted-foreground">No articles in this category yet.</p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {posts.map((post) => (
                <BlogPostCard key={post.slug} post={post} />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
