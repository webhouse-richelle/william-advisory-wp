import { type ComponentPropsWithoutRef, type ReactNode } from "react"

import { cn } from "@/lib/utils"

type PageHeroWithHomeOverlayProps = Omit<ComponentPropsWithoutRef<"section">, "children"> & {
  /** Background image URL - same treatment as the home hero (soft image + radial scrim). */
  imageSrc: string
  /** Applied to the inner `z-10` wrapper (e.g. `flex flex-1 flex-col min-h-0` for a sticky footer pillar strip). */
  contentClassName?: string
  children: ReactNode
}

/**
 * Full-bleed hero section: `bg-secondary`, faded photo, then the same radial gradient stack as the home hero.
 * Place your grid (e.g. `site-container` + two columns) inside `children`.
 */
export function PageHeroWithHomeOverlay({
  imageSrc,
  className,
  contentClassName,
  children,
  ...props
}: PageHeroWithHomeOverlayProps) {
  return (
    <section
      className={cn("relative overflow-hidden bg-secondary text-secondary-foreground", className)}
      {...props}
    >
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-[0.14]"
        style={{ backgroundImage: `url('${imageSrc}')` }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_130%_95%_at_50%_100%,rgba(21,31,47,0.92)_0%,rgba(28,42,62,0.82)_20%,rgba(36,54,76,0.48)_34%,transparent_58%)]"
        aria-hidden
      />
      <div className={cn("relative z-10", contentClassName)}>{children}</div>
    </section>
  )
}
