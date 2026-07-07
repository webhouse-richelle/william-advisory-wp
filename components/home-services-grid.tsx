"use client"

import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"

import type { CourseOfferingAccordionItem } from "@/components/course-offerings-accordion"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type HomeServicesGridProps = {
  headingId: string
  title: string
  description?: ReactNode
  items: CourseOfferingAccordionItem[]
  className?: string
  /** When true, skip the centered h2 + intro (e.g. `/services` already has a hero). */
  omitSectionHeader?: boolean
  /** Show footer link to `/services` (default true). */
  showViewAllLink?: boolean
}

/** 2×2 image cards with overlay - home services (replaces accordion / carousel-style patterns). */
export function HomeServicesGrid({
  headingId,
  title,
  description,
  items,
  className,
  omitSectionHeader = false,
  showViewAllLink = true,
}: HomeServicesGridProps) {
  return (
    <section
      className={cn("py-14 md:py-20", className)}
      aria-labelledby={omitSectionHeader ? undefined : headingId}
      aria-label={omitSectionHeader ? "Our services" : undefined}
    >
      <div className="site-container">
        {omitSectionHeader ? null : (
          <div className="mb-10 text-center md:mb-14">
            <h2 id={headingId} className="mx-auto max-w-4xl text-balance">
              {title}
            </h2>
            {description ? (
              <div className="mx-auto mt-5 max-w-3xl text-base text-pretty text-muted-foreground md:mt-6 md:text-lg">
                {description}
              </div>
            ) : null}
          </div>
        )}

        <div className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:gap-8">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative flex min-h-[300px] flex-col overflow-hidden rounded-md border border-border/80 shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-lg md:min-h-[340px]"
            >
              <Image
                src={item.imageSrc}
                alt={item.title}
                fill
                className="z-0 object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                sizes="(min-width: 768px) 45vw, 92vw"
              />
              <div
                className="pointer-events-none absolute inset-0 z-[1] bg-[rgb(21,31,47)]/76"
                aria-hidden
              />
              <div className="relative z-[2] flex flex-1 flex-col items-center justify-center px-9 py-12 text-center sm:px-11 sm:py-14 md:px-12 md:py-16 lg:px-14 lg:py-[4.25rem]">
                <h3 className="max-w-xl text-balance text-3xl font-extrabold leading-[1.15] tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] md:text-4xl lg:text-[2.35rem] lg:leading-[1.1]">
                  {item.title}
                </h3>
                <p className="mx-auto mt-3 max-w-lg text-pretty text-sm leading-relaxed text-white/95 drop-shadow-[0_1px_8px_rgba(0,0,0,0.4)] md:mt-4 md:text-base">
                  {item.content[0]}
                </p>
                <span
                  className={cn(
                    buttonVariants({ variant: "default", size: "lg" }),
                    "mt-6 shadow-sm pointer-events-none md:mt-7"
                  )}
                >
                  Learn more
                </span>
              </div>
            </Link>
          ))}
        </div>

        {showViewAllLink ? (
          <p className="mt-10 text-center text-sm text-muted-foreground md:mt-12 md:text-base">
            <Link href="/services" className="font-semibold text-primary underline-offset-4 hover:underline">
              View all services
            </Link>
          </p>
        ) : null}
      </div>
    </section>
  )
}
