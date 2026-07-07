import Image from "next/image"

import { cn } from "@/lib/utils"

const BARK_COE_URL =
  "https://www.bark.com/en/au/company/william-advisory-group/3gVYg/?utm_medium=referral&utm_source=3gVYg&utm_campaign=coe-widget&utm_content=coe-widget"

/** Full badge asset (gold + navy) - `public/bark-certificate-of-excellence.png` */
const BADGE_SRC = "/bark-certificate-of-excellence.png"
const BADGE_WIDTH = 510
const BADGE_HEIGHT = 266

/**
 * Bark “Certificate of Excellence” badge - links to the Bark company profile.
 */
export function BarkCoeBadge({ className }: { className?: string }) {
  return (
    <a
      href={BARK_COE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "bark-widget group block w-full max-w-[256px] overflow-hidden text-center antialiased [-webkit-font-smoothing:subpixel-antialiased]",
        className
      )}
      data-type="coe"
      data-id="3gVYg"
      data-image="large-navy"
      data-version="3.0"
      data-name="William Advisory Group"
    >
      <Image
        src={BADGE_SRC}
        alt="Bark Certificate of Excellence 2021 - William Advisory Group"
        width={BADGE_WIDTH}
        height={BADGE_HEIGHT}
        className="h-auto w-full border-0"
        sizes="256px"
      />
    </a>
  )
}
