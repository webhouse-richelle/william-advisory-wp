import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import { Call02Icon, Mail01Icon } from "@hugeicons/core-free-icons"
import { BarkCoeBadge } from "@/components/bark-coe-badge"
import { SocialMediaLinks } from "@/components/social-media-links"
import { WilliamLogo } from "@/components/william-logo"
function PhoneIcon() {
  return <HugeiconsIcon icon={Call02Icon} strokeWidth={2.2} className="h-5 w-5" aria-hidden />
}

function MailIcon() {
  return <HugeiconsIcon icon={Mail01Icon} strokeWidth={2.2} className="h-5 w-5" aria-hidden />
}

const serviceLinks = [
  { href: "/growth-and-strategy-consulting", label: "Growth & Strategy Consulting" },
  { href: "/outsourced-cfo", label: "Outsourced CFO" },
  { href: "/business-valuations", label: "Business Valuations" },
  { href: "/turnaround-management", label: "Turnaround Management" },
]

const navLinks = [
  { href: "/industries", label: "Industries" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Insights" },
  { href: "/free-consultation", label: "Book a Free Consultation" },
  { href: "/contact", label: "Contact" },
]

export function SiteFooter() {
  return (
    <footer className="w-full bg-secondary text-secondary-foreground">
      <div className="site-container pt-14 pb-8 md:pt-16">
        <div className="grid w-full grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10 xl:gap-14">
          <div className="flex flex-col sm:col-span-2 lg:col-span-1">
            <div className="mb-7 inline-flex w-fit items-center gap-3">
              <WilliamLogo forDarkBackground />
            </div>

            <BarkCoeBadge className="mt-1" />
          </div>

          <div className="flex flex-col gap-4">
            <p className="font-semibold text-white">Services</p>
            {serviceLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-medium leading-[1.35] text-white/95 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <p className="font-semibold text-white">Company</p>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-medium leading-[1.35] text-white/95 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <p className="font-semibold text-white">Contact us</p>
            <div className="flex flex-col gap-4 font-medium text-white/95">
              <a href="tel:+61296607061" className="inline-flex w-fit items-center gap-2 transition-colors hover:text-white">
                <PhoneIcon />
                (02) 9660 7061
              </a>
              <a
                href="mailto:info@williamadvisorygroup.com"
                className="inline-flex w-fit max-w-full items-start gap-2 break-words transition-colors hover:text-white"
              >
                <MailIcon />
                info@williamadvisorygroup.com
              </a>
            </div>
            <SocialMediaLinks className="mt-2" />
          </div>
        </div>
      </div>
      <div className="mt-10 border-t border-white/15">
        <div className="site-container flex flex-col items-start gap-3 pt-5 pb-8 text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} William Advisory Group. All rights reserved.{" "}
            <a
              href="https://webhouse.com.au/?utm_source=williamadvisorygroup.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              Website by Webhouse
            </a>
          </p>
          <Link href="/privacy-policy" className="transition-colors hover:text-white">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  )
}
