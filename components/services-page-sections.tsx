import Image from "next/image"
import Link from "next/link"

import type { CourseOfferingAccordionItem } from "@/components/course-offerings-accordion"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type ServicesPageSectionsProps = {
  items: CourseOfferingAccordionItem[]
  className?: string
}

/** Full-width stacked sections: text / image alternate on desktop (services overview). */
export function ServicesPageSections({ items, className }: ServicesPageSectionsProps) {
  return (
    <div className={cn("border-t border-border", className)}>
      {items.map((item, index) => {
        const imageOnRight = index % 2 === 0
        return (
          <section
            key={item.href}
            aria-labelledby={`service-section-${item.code}`}
            className="border-b border-border last:border-b-0"
          >
            <div className="site-container py-14 md:py-16 lg:py-20">
              <div className="grid gap-10 md:grid-cols-2 md:items-center md:gap-14 lg:gap-16">
                <div className={cn(!imageOnRight && "md:order-2")}>
                  <h2 id={`service-section-${item.code}`} className="text-balance">
                    <Link href={item.href} className="hover:underline">
                      {item.title}
                    </Link>
                  </h2>
                  <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                    {item.content.map((paragraph, i) => (
                      <p key={i} className="max-w-2xl text-pretty">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                  <div className="mt-8">
                    <Link href={item.href} className={buttonVariants({ variant: "default", size: "lg" })}>
                      Learn more
                    </Link>
                  </div>
                </div>

                <div
                  className={cn(
                    "overflow-hidden rounded-2xl border border-border bg-muted shadow-sm",
                    !imageOnRight && "md:order-1"
                  )}
                >
                  <Link
                    href={item.href}
                    className="group relative block aspect-[4/3] w-full md:aspect-[16/10]"
                  >
                    <Image
                      src={item.imageSrc}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      sizes="(min-width: 768px) 45vw, 100vw"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )
      })}
    </div>
  )
}
