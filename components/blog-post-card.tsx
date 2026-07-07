import Link from "next/link"
import Image from "next/image"
import type { BlogPost } from "@/content/blog"
import { categoryHref, getCategoryBySlug } from "@/lib/blog-categories"

export function BlogPostCard({ post }: { post: BlogPost }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-background transition-shadow hover:shadow-md">
      {post.mainImageUrl ? (
        <Link href={`/blog/${post.slug}`} className="block">
          <div className="relative aspect-[16/9] w-full">
            <Image
              src={post.mainImageUrl}
              alt={post.mainImageAlt?.trim() || post.title || "Article image"}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 720px"
            />
          </div>
        </Link>
      ) : null}
      <div className="p-5 md:p-6">
        <p className="text-sm text-muted-foreground">
          {new Date(post.publishedAt).toLocaleDateString("en-AU", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
        <h3 className="mt-3 text-2xl font-sans font-bold normal-case leading-snug">
          <Link href={`/blog/${post.slug}`} className="hover:text-primary">
            {post.title}
          </Link>
        </h3>
        <p className="mt-3 text-muted-foreground">{post.excerpt}</p>
        {post.categorySlugs.length > 0 ? (
          <p className="mt-3 flex flex-wrap gap-2">
            {post.categorySlugs.map((catSlug) => {
              const cat = getCategoryBySlug(catSlug)
              if (!cat) return null
              return (
                <Link
                  key={catSlug}
                  href={categoryHref(catSlug)}
                  className="inline-flex rounded-full border border-border bg-muted/40 px-2.5 py-0.5 text-xs font-semibold text-primary transition-colors hover:border-primary/50 hover:bg-muted"
                >
                  {cat.label}
                </Link>
              )
            })}
          </p>
        ) : null}
      </div>
    </article>
  )
}
