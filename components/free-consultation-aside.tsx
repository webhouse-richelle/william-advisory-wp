import Image from "next/image"

import { HOME_CLIENT_LOGOS } from "@/components/clients-marquee"
import { SWIPER_FEATURED_TESTIMONIALS } from "@/lib/client-testimonials"
import { cn } from "@/lib/utils"

/** Pinnacle Access Group - first featured testimonial on the home carousel. */
const PINNACLE =
  SWIPER_FEATURED_TESTIMONIALS.find((t) => t.organisation === "Pinnacle Access Group") ??
  SWIPER_FEATURED_TESTIMONIALS[0]

/** Short excerpt for the free-consultation sidebar (full quote remains on the home page). */
const PINNACLE_SIDEBAR_QUOTE =
  "Professional, responsive, and sharp on the numbers - they helped us grow with forecasting, budgeting, and cash flow we could trust. Highly recommend."

const SIDEBAR_LOGO_COUNT = 12

export function FreeConsultationAside({ className }: { className?: string }) {
  return (
    <aside className={cn("flex min-w-0 flex-col gap-8 lg:gap-10", className)}>
      <div>
        <p className="text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">Trusted by</p>
        <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-4">
          {HOME_CLIENT_LOGOS.slice(0, SIDEBAR_LOGO_COUNT).map((logo) => (
            <div
              key={logo.src}
              className="flex h-10 items-center justify-center rounded-lg border border-border/60 bg-background/80 px-1.5 py-1.5"
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                width={200}
                height={80}
                className="h-6 w-auto max-w-full object-contain object-center opacity-90"
                unoptimized
              />
            </div>
          ))}
        </div>
      </div>

      <div>
        <blockquote className="text-lg font-medium italic leading-snug text-foreground/95 md:text-xl md:leading-snug">
          &ldquo;{PINNACLE_SIDEBAR_QUOTE}&rdquo;
        </blockquote>
        <div className="mt-5">
          <p className="font-semibold text-foreground">{PINNACLE.name}</p>
          <p className="mt-0.5 text-sm text-muted-foreground not-italic">
            {PINNACLE.role}, {PINNACLE.organisation}
          </p>
        </div>
      </div>
    </aside>
  )
}
