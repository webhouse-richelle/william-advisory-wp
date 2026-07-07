import Image from "next/image"
import type { CSSProperties } from "react"

import { cn } from "@/lib/utils"

export type HomeClientLogo = { src: string; alt: string }

/** Building & construction marquee uses this many logos at `MARQUEE_BASE_DURATION_SEC` — other lists scale duration so scroll speed matches. */
const MARQUEE_REFERENCE_LOGO_COUNT = 6
const MARQUEE_BASE_DURATION_SEC = 52

/** Logos aligned with williamadvisorygroup.com home carousel (single-row marquee). */
export const HOME_CLIENT_LOGOS: HomeClientLogo[] = [
  { src: "/clients/wag-home/axp-energy-logo.png", alt: "AXP Energy" },
  { src: "/clients/wag-home/catcha-group-logo.jpeg", alt: "Catcha Group" },
  { src: "/clients/wag-home/customea-logo.png", alt: "Customea" },
  { src: "/clients/wag-home/datalist-logo.png", alt: "Datalist" },
  { src: "/clients/wag-home/eaae-logo.jpeg", alt: "EAAE" },
  { src: "/clients/wag-home/franka-logo.png", alt: "Franka" },
  { src: "/clients/wag-home/j-and-i-scaffolding.png", alt: "J and I Scaffolding" },
  { src: "/clients/wag-home/norrsken-ko-logo.png", alt: "Norrsken KO" },
  { src: "/clients/wag-home/pay-later-travel-logo.png", alt: "Pay Later Travel" },
  { src: "/clients/wag-home/pinnacle-logo.png", alt: "Pinnacle" },
  { src: "/clients/wag-home/precision-logo.png", alt: "Precision" },
  { src: "/clients/wag-home/rashays-logo.png", alt: "Rashays" },
  { src: "/clients/wag-home/service-today-logo.png", alt: "Service Today" },
  { src: "/clients/wag-home/silver-raven-logo.png", alt: "Silver Raven" },
  { src: "/clients/wag-home/six-degrees-logo.png", alt: "Six Degrees" },
]

type ClientsMarqueeProps = {
  /** Override default vertical padding (`py-6 md:py-10 lg:py-12`). Use when a parent section sets spacing. */
  className?: string
  logos?: HomeClientLogo[]
}

export function ClientsMarquee({ className, logos = HOME_CLIENT_LOGOS }: ClientsMarqueeProps) {
  const durationSeconds =
    MARQUEE_BASE_DURATION_SEC * (Math.max(logos.length, 1) / MARQUEE_REFERENCE_LOGO_COUNT)
  const trackStyle = {
    "--marquee-duration": `${durationSeconds}s`,
  } as CSSProperties

  return (
    <div className={cn("w-full py-6 md:py-10 lg:py-12", className)}>
      <div className="clients-marquee-row">
        <div className="clients-marquee-track" style={trackStyle}>
          {Array.from({ length: 4 }, (_, setIndex) => (
            <div
              key={`set-${setIndex}`}
              className="clients-marquee-set"
              aria-hidden={setIndex > 0}
            >
              {logos.map((logo) => (
                <div
                  key={`${setIndex}-${logo.src}`}
                  className="flex h-12 shrink-0 items-center justify-center px-1 md:h-16 md:px-2"
                >
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={320}
                    height={120}
                    className="h-8 w-auto max-h-full object-contain object-center md:h-10"
                    unoptimized
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
