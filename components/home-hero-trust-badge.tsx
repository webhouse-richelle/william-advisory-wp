import { StarIcon } from "@heroicons/react/24/solid"

import { cn } from "@/lib/utils"

type HomeHeroTrustBadgeProps = {
  className?: string
  label?: string
  inline?: boolean
  showLabel?: boolean
}

/** 5-star row + trust line - aligned with Writing Club homepage hero badge. */
export function HomeHeroTrustBadge({
  className,
  label = "Trusted by Australia's leading companies",
  inline = false,
  showLabel = true,
}: HomeHeroTrustBadgeProps) {
  return (
    <div
      className={cn(
        inline ? "mb-5 flex items-center justify-center gap-2 md:mb-6" : "mb-5 flex flex-col items-center gap-2 md:mb-6",
        className
      )}
    >
      <span className="flex gap-0.5" aria-label={label}>
        {Array.from({ length: 5 }, (_, i) => (
          <StarIcon key={i} className="size-5 shrink-0 text-amber-400 md:size-6" aria-hidden />
        ))}
      </span>
      {showLabel ? <p className="text-base font-semibold text-secondary-foreground md:text-lg">{label}</p> : null}
    </div>
  )
}
