import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import {
  BuildingOffice2Icon,
  ChartBarSquareIcon,
  GlobeAsiaAustraliaIcon,
} from "@heroicons/react/24/outline"
import { homeFaqItems } from "@/lib/home-faq"
import { ClientsMarquee } from "@/components/clients-marquee"
import { CourseOfferingsSection } from "@/components/course-offerings-section"
import { HomeHero } from "@/components/home-hero"
import { HomeHeroTrustBadge } from "@/components/home-hero-trust-badge"
import { HomeIndustriesSection } from "@/components/home-industries-section"
import { HomeTestimonials } from "@/components/home-testimonials"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { HomePageSeoSchema } from "@/components/home-page-seo-schema"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { SITE, SITE_DEFAULT_OG_IMAGE, SITE_NAME } from "@/lib/seo"
const HOME_HERO_STATS = [
  {
    icon: ChartBarSquareIcon,
    headline: "Strategy & CFO",
    body: "Forecasting, profitability and financial leadership, without corporate overhead.",
  },
  {
    icon: BuildingOffice2Icon,
    headline: "Built for SMEs",
    body: "Practical guidance for owner-operators in growth, transition, or recovery.",
  },
  {
    icon: GlobeAsiaAustraliaIcon,
    headline: "Australia-wide",
    body: "On-site and remote support wherever you operate.",
  },
] as const

export const metadata: Metadata = {
  title: {
    absolute: "William Advisory Group | Business Consultants Sydney, Australia",
  },
  description:
    "Business consulting for Australian owner-operated businesses: strategy, outsourced CFO, valuations and turnaround advisory.",
  openGraph: {
    title: `Australia's Leading Business Consultants | ${SITE_NAME}`,
    description:
      "Grow profitably and operate more efficiently with tailored business advisory, CFO services and valuations.",
    url: `${SITE}/`,
    siteName: SITE_NAME,
    locale: "en_AU",
    type: "website",
    images: [
      {
        url: SITE_DEFAULT_OG_IMAGE,
        alt: "William Advisory Group business consulting",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Australia's Leading Business Consultants | ${SITE_NAME}`,
    description:
      "Grow profitably and operate more efficiently with tailored business advisory, CFO services and valuations.",
    images: [SITE_DEFAULT_OG_IMAGE],
  },
}

export default function Page() {
  return (
    <>
      <HomePageSeoSchema />
      <main className="flow-root min-h-[40vh]">
        <HomeHero
          className="relative flex min-h-[40rem] flex-col overflow-hidden bg-secondary text-secondary-foreground md:min-h-[46rem]"
          aria-label="William Advisory Group hero"
        >
          <div
            className="pointer-events-none absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-[0.14]"
            style={{ backgroundImage: `url('${SITE_DEFAULT_OG_IMAGE}')` }}
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_130%_95%_at_50%_100%,rgb(21,31,47)_0%,rgb(28,42,62)_24%,rgb(36,54,76)_40%,transparent_68%)]"
            aria-hidden
          />

          <div className="relative z-10 flex min-h-0 flex-1 flex-col">
            <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col items-center justify-center px-6 py-20 text-center sm:px-8 md:px-12 md:py-28 lg:px-16 lg:py-36">
              <div className="mx-auto w-full max-w-6xl">
                <HomeHeroTrustBadge />
                <h1 className="mt-4 text-balance text-secondary-foreground md:mt-5">
                  Australia&apos;s Leading Business Consultants
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-base text-secondary-foreground/90 md:text-lg">
                  Specialising in owner-operated businesses: strategy, financial leadership, valuations and turnaround support
                  to move you from where you are today to where you know you can be.
                </p>
                <div className="mt-8 flex justify-center">
                  <Link
                    href="/free-consultation"
                    className={cn(
                      buttonVariants({
                        variant: "default",
                        size: "lg",
                        className: "h-14 px-12 text-xl font-bold md:h-16 md:px-14 md:text-2xl",
                      })
                    )}
                  >
                    Book a Free Consultation
                  </Link>
                </div>
              </div>
            </div>

            <div
              className="mt-auto w-full border-t border-white/20"
              role="region"
              aria-label="How we help businesses"
            >
              <div className="site-container divide-y divide-white/15 py-8 md:grid md:grid-cols-3 md:gap-0 md:divide-x md:divide-y-0 md:divide-white/15 md:py-10">
                {HOME_HERO_STATS.map((item) => {
                  const Icon = item.icon
                  return (
                    <div key={item.headline} className="flex gap-3 py-6 text-left md:px-6 md:py-0">
                      <Icon className="size-7 shrink-0 text-white md:size-8" aria-hidden />
                      <p className="text-base leading-snug text-secondary-foreground/95 md:text-[0.95rem] md:leading-snug">
                        <span className="text-lg font-extrabold uppercase tracking-tight text-secondary-foreground md:text-xl">
                          {item.headline}
                        </span>{" "}
                        <span className="text-secondary-foreground/85">{item.body}</span>
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </HomeHero>

        <section aria-label="Client logos">
          <ClientsMarquee className="pb-3 pt-7 md:pb-5 md:pt-10" />
          <div className="w-full border-t border-border" aria-hidden />
        </section>

        <section className="py-14 md:py-20" aria-labelledby="grow-profitably-heading">
          <div className="site-container grid gap-12 md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-16 lg:gap-20">
            <div>
              <h2 id="grow-profitably-heading" className="text-balance">
                We Help You Grow Profitably and Operate More Efficiently
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
                {SITE_NAME} is a team of business experts and CFOs formed to help businesses of all kinds run smoother,
                grow strategically, generate more revenue and increase their profitability.
              </p>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
                Our team of consultants is made up of highly respected experts, who are extremely knowledgeable in a broad
                range of fields and industries, making us uniquely positioned to help almost any venture.
              </p>
              <div className="mt-8">
                <Link href="/free-consultation" className={buttonVariants({ variant: "default", size: "lg" })}>
                  Book a Free Consultation
                </Link>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border bg-muted">
              <Image
                src="/jake-with-client.webp"
                alt="Jake Elliott of William Advisory Group with a client"
                width={1024}
                height={682}
                className="h-full min-h-[280px] w-full object-cover object-center sm:min-h-[380px] md:min-h-[420px]"
                sizes="(min-width: 768px) 45vw, 100vw"
              />
            </div>
          </div>
        </section>

        <CourseOfferingsSection />

        <HomeTestimonials />

        <HomeIndustriesSection />

        <section className="py-14 md:py-20" aria-labelledby="faq-heading">
          <div className="site-container">
            <h2 id="faq-heading" className="text-center text-balance">
              Frequently Asked Questions
            </h2>
            <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-x-10 lg:gap-x-14">
              <div className="min-w-0">
                <Accordion
                  multiple
                  keepMounted
                  className="flex w-full flex-col overflow-visible rounded-none border-0 bg-transparent shadow-none"
                >
                  {homeFaqItems.slice(0, 4).map((item) => (
                    <AccordionItem
                      key={item.id}
                      value={item.id}
                      id={`faq-${item.id}`}
                      className="border-border data-open:!bg-transparent not-last:border-b"
                    >
                      <AccordionTrigger className="px-0 py-3 text-left text-lg font-semibold text-foreground">
                        {item.q}
                      </AccordionTrigger>
                      <AccordionContent className="px-0 text-lg leading-relaxed text-muted-foreground">
                        {item.paragraphs.map((paragraph, i) => (
                          <p key={`${item.id}-p${i}`}>{paragraph}</p>
                        ))}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
              <div className="min-w-0">
                <Accordion
                  multiple
                  keepMounted
                  className="flex w-full flex-col overflow-visible rounded-none border-0 bg-transparent shadow-none"
                >
                  {homeFaqItems.slice(4).map((item) => (
                    <AccordionItem
                      key={item.id}
                      value={item.id}
                      id={`faq-${item.id}`}
                      className="border-border data-open:!bg-transparent not-last:border-b"
                    >
                      <AccordionTrigger className="px-0 py-3 text-left text-lg font-semibold text-foreground">
                        {item.q}
                      </AccordionTrigger>
                      <AccordionContent className="px-0 text-lg leading-relaxed text-muted-foreground">
                        {item.paragraphs.map((paragraph, i) => (
                          <p key={`${item.id}-p${i}`}>{paragraph}</p>
                        ))}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-border py-14 md:py-20" aria-labelledby="home-footer-cta-heading">
          <div className="site-container grid gap-8 md:grid-cols-[1fr_1.05fr] md:items-center md:gap-12 lg:gap-16">
            <div className="overflow-hidden rounded-2xl border border-border">
              <Image
                src="/jake-shaking-hands-with-client.webp"
                alt="William Advisory Group consultant meeting with a building and construction client"
                width={960}
                height={720}
                className="aspect-[4/3] w-full object-cover md:aspect-[5/4]"
                sizes="(min-width: 768px) 40vw, 100vw"
              />
            </div>
            <div>
              <h2 id="home-footer-cta-heading" className="text-balance">
                Ready to Maximise The Full Potential Of Your Business?
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
                Start your journey today by scheduling a free consultation, where our dedicated team will provide insights
                and solutions tailored specifically to your needs in the building and construction industry.
              </p>
              <div className="mt-8">
                <Link
                  href="/free-consultation"
                  className={cn(buttonVariants({ variant: "default", size: "lg" }), "px-10 md:px-12")}
                >
                  Book a Free Consultation
                </Link>
              </div>
            </div>
          </div>
        </section>

      </main>
    </>
  )
}
