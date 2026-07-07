import Link from "next/link"
import { EnvelopeIcon, MapPinIcon, PhoneIcon } from "@heroicons/react/24/outline"
import { cn } from "@/lib/utils"

type Office = {
  city: string
  addressLines: string[]
  email: string
  phone: string
  phoneHref: string
  /** Google Maps embed iframe `src` (`google.com/maps/embed?pb=...`). */
  mapEmbedSrc: string
  /** Same place in the full Maps UI (no embed params). */
  mapHref: string
}

const OFFICES: Office[] = [
  {
    city: "Sydney",
    addressLines: ["100 Harris Street", "Pyrmont NSW 2009"],
    email: "info@williamadvisorygroup.com",
    phone: "(02) 9660 7061",
    phoneHref: "tel:+61296607061",
    mapEmbedSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3312.8238645001975!2d151.1937841!3d-33.868429899999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b12ae3696be7fc1%3A0xacee392f8fb5d216!2sWilliam%20Advisory%20Group!5e0!3m2!1sen!2sau!4v1776400456388!5m2!1sen!2sau",
    mapHref: "https://maps.google.com/maps?q=William%20Advisory%20Group%20Sydney&t=m&z=14",
  },
  {
    city: "Melbourne",
    addressLines: ["152 Elizabeth St", "Melbourne VIC 3000"],
    email: "info@williamadvisorygroup.com",
    phone: "(02) 9660 7061",
    phoneHref: "tel:+61296607061",
    mapEmbedSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.9492266949765!2d144.96104471283047!3d-37.814658233974455!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642b505e727d1%3A0x5d402c5369e8248c!2s152%20Elizabeth%20St%2C%20Melbourne%20VIC%203000!5e0!3m2!1sen!2sau!4v1776400488651!5m2!1sen!2sau",
    mapHref: "https://maps.google.com/maps?q=152%20Elizabeth%20St%2C%20Melbourne%20VIC%203000&t=m&z=14",
  },
]

function OfficeCard({ office, className }: { office: Office; className?: string }) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl bg-[#0c335a] p-6 text-white shadow-lg md:p-7",
        className
      )}
    >
      <h2 className="font-sans text-xl font-bold leading-tight text-white md:text-2xl">{office.city}</h2>

      <ul className="mt-5 space-y-4 text-sm leading-relaxed md:text-[0.9375rem]">
        <li className="flex gap-3">
          <MapPinIcon className="mt-0.5 size-5 shrink-0 text-[#249dae]" strokeWidth={1.75} aria-hidden />
          <span className="text-white/95">
            {office.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </span>
        </li>
        <li className="flex items-start gap-3">
          <EnvelopeIcon className="mt-0.5 size-5 shrink-0 text-[#249dae]" strokeWidth={1.75} aria-hidden />
          <a
            href={`mailto:${office.email}`}
            className="break-all font-medium text-white underline-offset-2 transition-colors hover:text-white/90 hover:underline"
          >
            {office.email}
          </a>
        </li>
        <li className="flex items-start gap-3">
          <PhoneIcon className="mt-0.5 size-5 shrink-0 text-[#249dae]" strokeWidth={1.75} aria-hidden />
          <a href={office.phoneHref} className="font-medium text-white underline-offset-2 hover:underline">
            {office.phone}
          </a>
        </li>
      </ul>

      <div className="mt-6 overflow-hidden rounded-xl border border-white/15 bg-black/20">
        <div className="relative aspect-[4/3] w-full md:aspect-[16/10]">
          <iframe
            title={`Map of ${office.city} office`}
            src={office.mapEmbedSrc}
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
        <p className="border-t border-white/10 px-3 py-2 text-center text-xs text-white/70">
          <Link href={office.mapHref} className="text-[#249dae] underline-offset-2 hover:underline" target="_blank" rel="noopener noreferrer">
            Open in Google Maps
          </Link>
        </p>
      </div>
    </div>
  )
}

export function ContactOfficeCards({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col gap-6", className)}>
      {OFFICES.map((office) => (
        <OfficeCard key={office.city} office={office} />
      ))}
    </div>
  )
}
