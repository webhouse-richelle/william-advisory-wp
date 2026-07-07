import { ChevronRightIcon } from "@heroicons/react/24/solid"
import type { Metadata } from "next"
import Link from "next/link"
import { PageHeroWithHomeOverlay } from "@/components/page-hero-with-home-overlay"
import { ServicesPageSections } from "@/components/services-page-sections"
import { homeServiceGridItems } from "@/lib/home-service-grid-items"
import { buildPageMetadata } from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: "Business Advisory Services",
  description:
    "Growth and strategy consulting, outsourced CFO, business valuations and turnaround management for Australian businesses.",
  path: "/services",
  image: "/home/hero.webp",
})

export default function ServicesPage() {
  return (
    <main className="min-h-[40vh]">
      <PageHeroWithHomeOverlay imageSrc="/home/hero.webp" aria-label="Services hero">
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
              <span className="text-secondary-foreground">Services</span>
            </nav>
            <h1 className="text-balance text-secondary-foreground">Our Services</h1>
            <p className="mx-auto mt-5 max-w-2xl text-base text-secondary-foreground/90 md:text-lg">
              At William Advisory Group, we have four different sets of services to ensure we can help businesses at every
              stage of their growth cycle.
            </p>
          </div>
        </div>
      </PageHeroWithHomeOverlay>

      <ServicesPageSections items={homeServiceGridItems} className="pt-2 md:pt-4" />
    </main>
  )
}
