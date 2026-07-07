import { ChevronRightIcon } from "@heroicons/react/24/solid"
import type { Metadata } from "next"
import Link from "next/link"
import { ContactOfficeCards } from "@/components/contact-office-cards"
import { EnquiryForm } from "@/components/enquiry-form"
import { buildPageMetadata } from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Contact William Advisory Group for business consulting, outsourced CFO services, valuations and strategic advice.",
  path: "/contact",
  image: "/home/hero.webp",
})

export default function ContactPage() {
  return (
    <main className="min-h-[40vh]">
      <header className="border-b border-border bg-muted/30">
        <div className="site-container py-10 md:py-12">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground"
          >
            <Link href="/" className="text-foreground/90 transition-colors hover:text-primary">
              Home
            </Link>
            <span className="inline-flex items-center text-muted-foreground/80" aria-hidden>
              <ChevronRightIcon className="size-3.5" />
            </span>
            <span className="text-foreground" aria-current="page">
              Contact
            </span>
          </nav>
          <h1 className="mt-4 max-w-3xl text-balance font-sans md:mt-5">Contact</h1>
          <p className="mt-4 max-w-4xl text-pretty text-base text-muted-foreground md:text-lg">
            Tell us what you are working through - growth, cash flow, a transaction, or a turnaround - and we will
            respond with clear next steps.
          </p>
        </div>
      </header>

      <section className="py-14 md:py-20">
        <div className="site-container">
          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(280px,400px)] lg:gap-6 xl:grid-cols-[minmax(0,1.35fr)_minmax(300px,420px)] xl:gap-8">
            <section className="rounded-2xl border border-border bg-[#f5f5f5] p-6 shadow-sm sm:p-8 lg:p-10">
              <h2 className="font-sans text-2xl font-bold tracking-normal text-foreground md:text-3xl">
                Submit an Enquiry
              </h2>
              <div className="mt-8">
                <EnquiryForm fieldPrefix="contact" />
              </div>
            </section>

            <aside className="min-w-0 lg:pt-0">
              <ContactOfficeCards />
            </aside>
          </div>
        </div>
      </section>
    </main>
  )
}
