"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon } from "@heroicons/react/24/solid"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { HOME_TESTIMONIAL_SLIDER_ITEMS } from "@/lib/client-testimonials"
import type { IndustryTestimonial } from "@/lib/industries"
import { SITE_GOOGLE_REVIEWS_URL } from "@/lib/seo"
import { cn } from "@/lib/utils"

function TestimonialLogo({
  organisation,
  logoSrc,
  logoAlt,
  className,
}: {
  organisation: string
  logoSrc?: string
  logoAlt?: string
  className?: string
}) {
  if (logoSrc) {
    const alt = logoAlt?.trim() ? logoAlt : `${organisation} logo`
    return (
      <div
        className={cn(
          "relative h-10 w-full max-w-[180px] md:h-12",
          className
        )}
      >
        <Image src={logoSrc} alt={alt} fill className="object-contain object-left" sizes="180px" />
      </div>
    )
  }
  if (organisation === "Private client") {
    return (
      <p
        className={cn(
          "text-left text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase",
          className
        )}
      >
        Client review
      </p>
    )
  }
  return (
    <p
      className={cn(
        "max-w-[240px] text-left text-sm font-extrabold leading-snug tracking-tight text-heading md:text-base",
        className
      )}
    >
      {organisation}
    </p>
  )
}

function attributionLine(item: (typeof HOME_TESTIMONIAL_SLIDER_ITEMS)[number]) {
  if (item.organisation === "Private client") {
    return item.role
  }
  return item.organisation
}

type HomeTestimonialsProps = {
  /** When set, heading becomes “Trusted by Multi-Million Dollar {industryLabel} Companies”. */
  industryLabel?: string
  heading?: string
  /** Section / h2 id for `aria-labelledby` (default `testimonials-heading`). */
  headingId?: string
  className?: string
  items?: IndustryTestimonial[]
}

export function HomeTestimonials({
  industryLabel,
  heading,
  headingId = "testimonials-heading",
  className,
  items = HOME_TESTIMONIAL_SLIDER_ITEMS,
}: HomeTestimonialsProps) {
  const headingText =
    heading ??
    (industryLabel
      ? `Trusted by Multi-Million Dollar ${industryLabel} Companies`
      : "Trusted by Multi-Million Dollar Companies")

  return (
    <section
      className={cn("overflow-hidden bg-muted/35 py-14 md:py-20", className)}
      aria-labelledby={headingId}
    >
      <div className="site-container">
        <div className="mx-auto max-w-4xl text-center">
          <h2 id={headingId} className="text-balance text-heading">
            {headingText}
          </h2>
          <p className="mx-auto mt-4 text-balance text-base text-muted-foreground md:text-lg">
            Our clients consistently rate us 5 stars for helping make them more lean &amp; profitable.
          </p>
        </div>
      </div>

      <div className="relative mt-10 min-w-0 w-full md:mt-12">
        <Carousel
          opts={{
            align: "start",
            containScroll: "trimSnaps",
            dragFree: false,
          }}
          className="w-full max-w-none"
        >
          <CarouselContent
            viewportClassName="overflow-visible"
            className={cn(
              "ml-0 gap-6 md:gap-8",
              "pl-4 md:pl-[max(1.5rem,calc((100vw-1400px)/2+1.5rem))]"
            )}
          >
            {items.map((item) => (
              <CarouselItem
                key={`${item.name}-${item.quote.slice(0, 40)}`}
                className="basis-[88%] pl-0 sm:basis-[48%] lg:basis-[28.5%]"
              >
                <article
                  className={cn(
                    "flex h-full min-h-[280px] flex-col rounded-xl border border-border/80 bg-background p-6 shadow-md",
                    "ring-1 ring-foreground/[0.04] dark:ring-foreground/[0.06]"
                  )}
                >
                  <div className="mb-5 flex min-h-[3rem] w-full items-start justify-start border-b border-border/60 pb-5">
                    <TestimonialLogo
                      organisation={item.organisation}
                      logoSrc={item.logoSrc}
                      logoAlt={item.logoAlt}
                    />
                  </div>

                  <blockquote className="flex flex-1 flex-col text-left">
                    <p className="text-base leading-relaxed text-muted-foreground md:text-[1.0625rem]">
                      <span className="text-foreground">&ldquo;</span>
                      {item.quote}
                      <span className="text-foreground">&rdquo;</span>
                    </p>
                  </blockquote>

                  <footer className="mt-6 border-t border-border/60 pt-5 text-left">
                    <p className="font-bold text-foreground">{item.name}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{attributionLine(item)}</p>
                  </footer>
                </article>
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselPrevious
            variant="outline"
            className="hidden size-10 border-border bg-background shadow-sm sm:flex sm:left-2"
          />
          <CarouselNext
            variant="outline"
            className="hidden size-10 border-border bg-background shadow-sm sm:flex sm:right-4"
          />
        </Carousel>
      </div>

      <div className="site-container">
        <p className="mt-10 text-center md:mt-12">
          <Link
            href={SITE_GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-base font-bold text-primary underline-offset-4 hover:underline"
          >
            View all Google Reviews
            <ArrowRightIcon className="size-5 shrink-0" aria-hidden />
          </Link>
        </p>
      </div>
    </section>
  )
}
