import Image from "next/image"
import { cn } from "@/lib/utils"

type WilliamLogoProps = {
  className?: string
  /** Renders a light logo for dark backgrounds (e.g. footer). */
  forDarkBackground?: boolean
}

export function WilliamLogo({ className, forDarkBackground }: WilliamLogoProps) {
  return (
    <Image
      src="/william-advisory-logo.png"
      alt="William Advisory Group"
      width={400}
      height={90}
      className={cn(
        "h-14 w-auto shrink-0 sm:h-16 md:h-[4.25rem]",
        forDarkBackground && "brightness-0 invert",
        className
      )}
      priority
    />
  )
}
