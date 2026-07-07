"use client"

import { type MouseEvent, type ReactNode, useEffect, useRef, useState } from "react"
import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown01Icon } from "@hugeicons/core-free-icons"
import { cn } from "@/lib/utils"
import { WilliamLogo } from "@/components/william-logo"
import { buttonVariants } from "@/components/ui/button"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"

const serviceLinks = [
  { href: "/growth-and-strategy-consulting", label: "Growth & Strategy" },
  { href: "/outsourced-cfo", label: "Outsourced CFO" },
  { href: "/business-valuations", label: "Business Valuations" },
  { href: "/turnaround-management", label: "Turnaround Management" },
]

const industryLinks = [
  { href: "/industries/building-and-construction", label: "Building & Construction" },
  { href: "/industries/hospitality", label: "Hospitality" },
  { href: "/industries/professional-services", label: "Professional Services" },
  { href: "/industries/manufacturing", label: "Manufacturing" },
  { href: "/industries/retail", label: "Retail" },
]

const DESKTOP_NAV_MENU_SERVICES = "services"
const DESKTOP_NAV_MENU_INDUSTRIES = "industries"

const TRIGGER_PRESS_REASON = "trigger-press" as const

/** Tailwind `lg` - scroll-hide applies at this breakpoint and up only. */
const LG_MEDIA = "(min-width: 1024px)"

/** Desktop: keep the bar visible until the user has scrolled past this (px). */
const HEADER_STAYS_VISIBLE_UNTIL_SCROLL_Y = 120

/** Navy for header chrome on light backgrounds */
const desktopNavDropdownTriggerClassName = cn(
  "rounded-full px-3 py-2 text-base font-semibold text-[#0C335A]",
  "transition-colors duration-200 ease-out hover:bg-muted",
  "visited:text-[#0C335A] visited:no-underline",
  "focus:bg-transparent focus-visible:bg-transparent",
  "active:bg-transparent",
  "data-open:hover:bg-muted data-popup-open:hover:bg-muted",
  "[&>svg]:ml-1 [&>svg]:size-[0.95rem] [&>svg]:transition-transform [&>svg]:duration-150 [&>svg]:ease-out"
)

const desktopNavLinkClassName = cn(
  "rounded-full px-3 py-2 text-base font-semibold text-[#0C335A]",
  "transition-colors duration-200 ease-out hover:bg-muted"
)

/** Phone CTA in header: ghost-style - no border; muted fill on hover only. */
const headerPhoneButtonClassName = buttonVariants({
  variant: "ghost",
  className:
    "border-0 text-[#0C335A] shadow-none transition-colors duration-200 ease-out hover:bg-muted hover:text-[#0C335A] focus-visible:border-transparent focus-visible:ring-2 focus-visible:ring-[#0C335A]/20 focus-visible:ring-offset-2",
})

function preventFocusOnMouseDown(e: MouseEvent) {
  if (e.button === 0) {
    e.preventDefault()
  }
}

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const [mobileIndustriesOpen, setMobileIndustriesOpen] = useState(false)
  const [desktopNavMenu, setDesktopNavMenu] = useState<string | null>(null)
  const [navHiddenOnScroll, setNavHiddenOnScroll] = useState(false)
  const lastScrollY = useRef(0)

  const closeMobileNav = () => {
    setMobileOpen(false)
    setMobileServicesOpen(false)
    setMobileIndustriesOpen(false)
  }

  const closeDesktopMenuIfOpen = (menu: string) => {
    if (desktopNavMenu === menu) {
      setDesktopNavMenu(null)
    }
  }

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [mobileOpen])

  useEffect(() => {
    if (mobileOpen) {
      setNavHiddenOnScroll(false)
    }
  }, [mobileOpen])

  useEffect(() => {
    lastScrollY.current = typeof window !== "undefined" ? window.scrollY : 0

    const isLgUp = () => window.matchMedia(LG_MEDIA).matches

    const onScroll = () => {
      if (!isLgUp()) {
        setNavHiddenOnScroll(false)
        lastScrollY.current = window.scrollY
        return
      }

      const y = window.scrollY
      if (y < HEADER_STAYS_VISIBLE_UNTIL_SCROLL_Y) {
        setNavHiddenOnScroll(false)
      } else {
        const delta = y - lastScrollY.current
        if (delta > 6) {
          setNavHiddenOnScroll(true)
        } else if (delta < -6) {
          setNavHiddenOnScroll(false)
        }
      }
      lastScrollY.current = y
    }

    const mq = window.matchMedia(LG_MEDIA)
    const onMqChange = () => {
      if (!mq.matches) {
        setNavHiddenOnScroll(false)
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    mq.addEventListener("change", onMqChange)
    return () => {
      window.removeEventListener("scroll", onScroll)
      mq.removeEventListener("change", onMqChange)
    }
  }, [])

  const handleDesktopNavMenuChange = (
    next: string | null,
    details: { reason: string; cancel: () => void }
  ) => {
    if (details.reason === TRIGGER_PRESS_REASON && next !== null) {
      details.cancel()
      return
    }
    setDesktopNavMenu(next)
  }

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 z-50 w-full border-b border-[#0C335A]/15 bg-white",
          "transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
          navHiddenOnScroll && "lg:-translate-y-full"
        )}
      >
        <nav className="flex h-[5.5rem] w-full items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="flex min-w-0 flex-1 items-center gap-3 lg:gap-5">
            <Link href="/" className="inline-flex shrink-0 items-center">
              <WilliamLogo />
            </Link>

            <div className="hidden min-w-0 flex-1 items-center gap-0.5 lg:flex">
              <NavigationMenu
                className="flex-none"
                delay={0}
                closeDelay={0}
                value={desktopNavMenu}
                onValueChange={handleDesktopNavMenuChange}
              >
                <NavigationMenuList className="gap-0.5">
                  <NavigationMenuItem value={DESKTOP_NAV_MENU_SERVICES}>
                    <NavigationMenuTrigger
                      nativeButton={false}
                      render={<Link href="/services" />}
                      onMouseDown={preventFocusOnMouseDown}
                      onClick={() => closeDesktopMenuIfOpen(DESKTOP_NAV_MENU_SERVICES)}
                      className={desktopNavDropdownTriggerClassName}
                    >
                      Services
                    </NavigationMenuTrigger>
                    <NavigationMenuContent className="w-[21rem] min-w-[21rem] p-1">
                      <div className="flex max-h-[60vh] flex-col gap-0 overflow-y-auto">
                        {serviceLinks.map((link) => (
                          <NavigationMenuLink
                            key={link.href}
                            closeOnClick
                            render={<Link href={link.href} />}
                            className="px-3 py-2 font-semibold text-[#0C335A]/90 transition-colors duration-200 ease-out hover:bg-muted hover:text-[#0C335A]"
                          >
                            {link.label}
                          </NavigationMenuLink>
                        ))}
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                  <NavigationMenuItem value={DESKTOP_NAV_MENU_INDUSTRIES}>
                    <NavigationMenuTrigger
                      nativeButton={false}
                      render={<Link href="/industries" />}
                      onMouseDown={preventFocusOnMouseDown}
                      onClick={() => closeDesktopMenuIfOpen(DESKTOP_NAV_MENU_INDUSTRIES)}
                      className={desktopNavDropdownTriggerClassName}
                    >
                      Industries
                    </NavigationMenuTrigger>
                    <NavigationMenuContent className="w-[21rem] min-w-[21rem] p-1">
                      <div className="flex max-h-[60vh] flex-col gap-0 overflow-y-auto">
                        {industryLinks.map((link) => (
                          <NavigationMenuLink
                            key={link.href}
                            closeOnClick
                            render={<Link href={link.href} />}
                            className="px-3 py-2 font-semibold text-[#0C335A]/90 transition-colors duration-200 ease-out hover:bg-muted hover:text-[#0C335A]"
                          >
                            {link.label}
                          </NavigationMenuLink>
                        ))}
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>
              <Link href="/about" className={desktopNavLinkClassName}>
                About
              </Link>
              <Link href="/blog" className={desktopNavLinkClassName}>
                Insights
              </Link>
              <Link href="/contact" className={desktopNavLinkClassName}>
                Contact
              </Link>
            </div>
          </div>

          <div className="hidden shrink-0 items-center gap-2 lg:flex">
            <a href="tel:+61296607061" className={headerPhoneButtonClassName}>
              <SolidPhoneIcon />
              (02) 9660 7061
            </a>
            <Link href="/free-consultation" className={buttonVariants({ variant: "default" })}>
              Book a Free Consultation
            </Link>
          </div>

          <div className="flex shrink-0 items-center gap-0 lg:hidden">
            <a
              href="tel:+61296607061"
              className="inline-flex min-h-12 min-w-12 items-center justify-center rounded-md text-[#0C335A] transition-colors duration-200 ease-out hover:bg-muted [&>svg]:size-6"
              aria-label="Call (02) 9660 7061"
            >
              <SolidPhoneIcon />
            </a>
            <button
              type="button"
              className="relative inline-flex min-h-12 min-w-12 items-center justify-center rounded-md text-[#0C335A]"
              onClick={() => {
                if (mobileOpen) {
                  closeMobileNav()
                  return
                }
                setMobileOpen(true)
              }}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close Menu" : "Open Menu"}
            >
              <span
                className={cn(
                  "absolute block h-[2.75px] w-6 bg-current transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                  mobileOpen ? "translate-y-0 rotate-45" : "-translate-y-[8px]"
                )}
              />
              <span
                className={cn(
                  "absolute block h-[2.75px] w-6 bg-current transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                  mobileOpen ? "opacity-0" : "opacity-100"
                )}
              />
              <span
                className={cn(
                  "absolute block h-[2.75px] w-6 bg-current transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                  mobileOpen ? "translate-y-0 -rotate-45" : "translate-y-[8px]"
                )}
              />
            </button>
          </div>
        </nav>
      </header>

      <div
        className={cn(
          "fixed inset-0 z-[45] flex w-full flex-col bg-background transition-transform duration-[850ms] ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden",
          mobileOpen ? "translate-y-0" : "-translate-y-full pointer-events-none"
        )}
        aria-hidden={!mobileOpen}
      >
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <div className="mx-auto flex w-full max-w-7xl flex-col px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-24">
            <div className="border-b border-border">
              <button
                type="button"
                className="flex w-full items-center justify-between gap-3 py-4 text-left"
                onClick={() => setMobileServicesOpen((open) => !open)}
                aria-expanded={mobileServicesOpen}
                aria-controls="mobile-services-panel"
              >
                <span className="text-2xl font-bold tracking-tight text-[#0C335A]">Services</span>
                <HugeiconsIcon
                  icon={ArrowDown01Icon}
                  strokeWidth={2}
                  className={cn(
                    "size-7 shrink-0 text-[#0C335A]/55 transition-transform duration-200",
                    mobileServicesOpen && "rotate-180"
                  )}
                  aria-hidden
                />
              </button>
              <MobileNavSubpanel id="mobile-services-panel" open={mobileServicesOpen}>
                <div className="flex flex-col gap-0">
                  {serviceLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="rounded-lg px-3 py-2.5 text-lg font-semibold text-[#0C335A] transition-colors duration-200 ease-out hover:bg-muted"
                      onClick={closeMobileNav}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </MobileNavSubpanel>
            </div>

            <div className="border-b border-border">
              <button
                type="button"
                className="flex w-full items-center justify-between gap-3 py-4 text-left"
                onClick={() => setMobileIndustriesOpen((open) => !open)}
                aria-expanded={mobileIndustriesOpen}
                aria-controls="mobile-industries-panel"
              >
                <span className="text-2xl font-bold tracking-tight text-[#0C335A]">Industries</span>
                <HugeiconsIcon
                  icon={ArrowDown01Icon}
                  strokeWidth={2}
                  className={cn(
                    "size-7 shrink-0 text-[#0C335A]/55 transition-transform duration-200",
                    mobileIndustriesOpen && "rotate-180"
                  )}
                  aria-hidden
                />
              </button>
              <MobileNavSubpanel id="mobile-industries-panel" open={mobileIndustriesOpen}>
                <div className="flex flex-col gap-0">
                  {industryLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="rounded-lg px-3 py-2.5 text-lg font-semibold text-[#0C335A] transition-colors duration-200 ease-out hover:bg-muted"
                      onClick={closeMobileNav}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </MobileNavSubpanel>
            </div>

            <Link
              href="/about"
              className="border-b border-border py-4 text-2xl font-bold tracking-tight text-[#0C335A] hover:text-[#0C335A]/85"
              onClick={closeMobileNav}
            >
              About
            </Link>

            <Link
              href="/blog"
              className="border-b border-border py-4 text-2xl font-bold tracking-tight text-[#0C335A] hover:text-[#0C335A]/85"
              onClick={closeMobileNav}
            >
              Insights
            </Link>
            <Link
              href="/contact"
              className="border-b border-border py-4 text-2xl font-bold tracking-tight text-[#0C335A] hover:text-[#0C335A]/85"
              onClick={closeMobileNav}
            >
              Contact
            </Link>

            <div className="mt-8 flex flex-col gap-3">
              <Link
                href="/free-consultation"
                className={buttonVariants({ variant: "default", className: "w-full" })}
                onClick={closeMobileNav}
              >
                Book a Free Consultation
              </Link>
              <a
                href="tel:+61296607061"
                className={cn(headerPhoneButtonClassName, "w-full justify-center")}
                onClick={closeMobileNav}
              >
                <SolidPhoneIcon />
                (02) 9660 7061
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

function SolidPhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5 shrink-0 fill-current md:size-6" aria-hidden>
      <path
        fillRule="evenodd"
        d="M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 0 0 6.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5Z"
        clipRule="evenodd"
      />
    </svg>
  )
}

function MobileNavSubpanel({
  id,
  open,
  children,
}: {
  id: string
  open: boolean
  children: ReactNode
}) {
  return (
    <div
      className={cn(
        "grid transition-[grid-template-rows] duration-500 ease-out",
        open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
      )}
    >
      <div className="min-h-0 overflow-hidden">
        <div id={id} className={cn("pb-5", !open && "pointer-events-none")} aria-hidden={!open}>
          {children}
        </div>
      </div>
    </div>
  )
}
