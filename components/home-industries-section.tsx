import Image from "next/image"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { getAllIndustries, getIndustryPagePath } from "@/lib/industries"
import { cn } from "@/lib/utils"

type HomeIndustriesSectionProps = {
  headingId?: string
  className?: string
}

/** Dark navy band: industries grid with image + hub copy (home page). */
export function HomeIndustriesSection({
  headingId = "home-industries-heading",
  className,
}: HomeIndustriesSectionProps) {
  const industries = getAllIndustries()

  return (
    <section
      className={cn(
        "relative overflow-hidden border-t border-white/10 bg-secondary py-14 text-secondary-foreground md:py-20",
        className
      )}
      aria-labelledby={headingId}
    >
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-[0.08]"
        style={{ backgroundImage: "url('/home/hero.webp')" }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_120%_90%_at_50%_0%,rgb(21,31,47)_0%,rgb(18,26,38)_45%,rgb(15,22,34)_100%)]"
        aria-hidden
      />
      <div className="site-container relative z-[1]">
        <div className="mx-auto max-w-3xl text-center">
          <h2 id={headingId} className="text-balance text-secondary-foreground">
            Industries We Service
          </h2>
          <p className="mt-4 text-base text-secondary-foreground/85 md:text-lg">
            Sector-specific consulting across the industries where we see businesses need clarity most.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {industries.map((industry) => (
            <Link
              key={industry.slug}
              href={getIndustryPagePath(industry.slug)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] shadow-sm transition-all duration-300 ease-out hover:border-primary/35 hover:bg-white/[0.1] hover:shadow-lg"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={industry.hubImageSrc}
                  alt={`${industry.label} - William Advisory Group`}
                  fill
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  sizes="(min-width: 1024px) 32vw, (min-width: 640px) 45vw, 92vw"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-secondary via-secondary/30 to-transparent opacity-90"
                  aria-hidden
                />
              </div>
              <div className="flex flex-1 flex-col p-5 md:p-6">
                <h3 className="text-xl font-bold leading-snug tracking-tight text-white md:text-2xl">
                  {industry.label}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-secondary-foreground/88 md:text-base">
                  {industry.hubDescription}
                </p>
                <span className="mt-4 inline-flex text-sm font-bold text-primary">Learn more</span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 flex justify-center md:mt-12">
          <Link
            href="/free-consultation"
            className={cn(buttonVariants({ variant: "default", size: "lg" }), "px-10 md:px-12")}
          >
            Book a Free Consultation
          </Link>
        </div>
      </div>
    </section>
  )
}
