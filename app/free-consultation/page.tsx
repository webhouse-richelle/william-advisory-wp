import type { Metadata } from "next"
import { EnquiryForm } from "@/components/enquiry-form"
import { FreeConsultationAside } from "@/components/free-consultation-aside"
import { buildPageMetadata } from "@/lib/seo"
export const metadata: Metadata = buildPageMetadata({
  title: "Free Consultation",
  description:
    "Book a free consultation with William Advisory Group. Tell us about your business goals and we will recommend clear next steps.",
  path: "/free-consultation",
})

export default function FreeConsultationPage() {
  return (
    <main className="min-h-[40vh] bg-muted/50">
      <div className="site-container py-10 md:py-12 lg:py-14">
        <div className="grid min-w-0 gap-10 lg:grid-cols-[minmax(0,1.55fr)_minmax(260px,360px)] lg:items-start lg:gap-12 xl:gap-14">
          <div className="min-w-0 w-full">
            <div className="rounded-2xl border border-border bg-background p-6 shadow-sm sm:p-8 lg:p-10">
              <h1 className="max-w-3xl text-balance font-sans text-4xl font-extrabold md:text-5xl">
                Book a Free Consultation
              </h1>
              <p className="mt-4 text-pretty text-base text-muted-foreground md:text-lg">
                Please submit your details below and we will get back to you within 24 hours.
              </p>
              <div className="mt-8">
                <EnquiryForm fieldPrefix="free-consultation" />
              </div>
              <div className="mt-8 border-t border-border/80 pt-6 text-sm text-muted-foreground md:text-base">
                <p>
                  Consultations are confidential and obligation-free. Prefer to talk first? Call{" "}
                  <a
                    href="tel:+61296607061"
                    className="font-semibold text-foreground underline-offset-4 hover:underline"
                  >
                    (02) 9660 7061
                  </a>
                  .
                </p>
                <ul className="mt-4 list-disc space-y-1.5 pl-5">
                  <li>Typical topics: forecasting, profitability, valuations, restructuring, and growth planning.</li>
                  <li>We will confirm fit, scope options, and what a formal engagement could look like.</li>
                </ul>
              </div>
            </div>
          </div>

          <FreeConsultationAside className="lg:sticky lg:top-24" />
        </div>
      </div>
    </main>
  )
}
