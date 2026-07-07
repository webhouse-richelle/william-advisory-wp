import { type ComponentPropsWithoutRef, type ReactNode } from "react"

import { cn } from "@/lib/utils"

type HomeHeroProps = ComponentPropsWithoutRef<"section"> & {
  children: ReactNode
}

/** Shared hero `<section>` shell for the home page (matches Writing Club pattern). */
export function HomeHero({ className, children, ...props }: HomeHeroProps) {
  return (
    <section className={cn(className)} {...props}>
      {children}
    </section>
  )
}
