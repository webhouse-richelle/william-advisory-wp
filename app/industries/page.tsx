import { ChevronRightIcon } from "@heroicons/react/24/solid"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { PageHeroWithHomeOverlay } from "@/components/page-hero-with-home-overlay"
import { getAllIndustries, getIndustryPagePath } from "@/lib/industries"
import { buildPageMetadata, SITE_DEFAULT_OG_IMAGE } from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: "Industries we serve",
  description:
    "Explore how different types of businesses use William Advisory Group to supercharge their business performance.",
  path: "/industries",
  image: SITE_DEFAULT_OG_IMAGE,
})

export default function IndustriesPage() {
  const industries = getAllIndustries()

  return (
    <main className="min-h-[40vh]">
      <PageHeroWithHomeOverlay imageSrc={SITE_DEFAULT_OG_IMAGE} aria-label="Industries hero">
        <div className="flex min-h-[22rem] flex-col items-center justify-center px-6 py-12 text-center md:min-h-[26rem] md:py-16 lg:px-16">
          <div className="mx-auto w-full max-w-3xl">
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex flex-wrap items-center justify-center gap-1.5 text-sm text-secondary-foreground/80"
            >
              <Link href="/" className="hover:text-secondary-foreground">
                Home
              </Link>
              <span className="inline-flex items-center text-secondary-foreground/65" aria-hidden>
                <ChevronRightIcon className="size-3.5" />
              </span>
              <span className="text-secondary-foreground">Industries</span>
            </nav>
            <h1 className="text-nowrap text-3xl text-secondary-foreground sm:text-5xl md:text-7xl">
              Industries We Service
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base text-secondary-foreground/90 md:text-lg">
              Explore how different types of businesses use William Advisory Group to supercharge their business
              performance.
            </p>
          </div>
        </div>
      </PageHeroWithHomeOverlay>

      <section className="py-14 md:py-20">
        <div className="site-container">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <Link
                key={industry.slug}
                href={getIndustryPagePath(industry.slug)}
                className="group flex flex-col overflow-hidden rounded-md border border-border bg-background text-left transition-[background-color,box-shadow] duration-200 ease-out hover:bg-muted/60 hover:shadow-md"
              >
                <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden">
                  <Image
                    src={industry.hubImageSrc}
                    alt={`${industry.label} - William Advisory Group`}
                    fill
                    className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="flex min-h-0 flex-1 flex-col p-5">
                  <span className="text-xl font-bold text-foreground md:text-2xl">{industry.label}</span>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground md:text-base">
                    {industry.hubDescription}
                  </p>
                  <span className="mt-5 self-start text-sm font-semibold text-primary group-hover:underline">
                    Learn More
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
