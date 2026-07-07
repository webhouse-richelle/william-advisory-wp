import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ClientsMarquee } from "@/components/clients-marquee"
import { CourseOfferingsSection } from "@/components/course-offerings-section"
import { HomeHero } from "@/components/home-hero"
import { HomeHeroTrustBadge } from "@/components/home-hero-trust-badge"
import { HomeTestimonials } from "@/components/home-testimonials"
import { buttonVariants } from "@/components/ui/button"
import { buildPageMetadata, SITE_DEFAULT_OG_IMAGE, SITE_NAME } from "@/lib/seo"
import { ABOUT_US_PILLARS } from "@/lib/about-pillars"
import { cn } from "@/lib/utils"

export const metadata: Metadata = buildPageMetadata({
  title: "About Us",
  description:
    "William Advisory Group is a team of business advisors and CFOs helping Australian SMEs improve strategy, profitability and financial leadership.",
  path: "/about",
  image: "/home/why-choose.webp",
})

export default function AboutPage() {
  return (
    <main className="flow-root min-h-[40vh]">
      <HomeHero
        className="relative flex min-h-[32rem] flex-col overflow-hidden bg-secondary text-secondary-foreground md:min-h-[38rem]"
        aria-label="About Us"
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
          <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col items-center justify-center px-6 py-16 text-center sm:px-8 md:px-12 md:py-24 lg:px-16 lg:py-28">
            <div className="mx-auto w-full max-w-6xl">
              <HomeHeroTrustBadge showLabel={false} />
              <h1 className="mt-2 text-balance text-secondary-foreground md:mt-3">
                About Us
              </h1>
              <p className="mx-auto mt-5 max-w-3xl text-base text-secondary-foreground/90 md:text-lg">
                We are a team of dedicated, highly skilled business advisors, financial experts and CFOs, focused on helping
                small and medium businesses improve their product offering, drive growth and increase profitability.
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
        </div>
      </HomeHero>

      <section aria-label="Client logos">
        <ClientsMarquee className="pb-3 pt-7 md:pb-5 md:pt-10" />
        <div className="w-full border-t border-border" aria-hidden />
      </section>

      <section className="py-14 md:py-20" aria-labelledby="about-story-heading">
        <div className="site-container grid gap-12 md:grid-cols-2 md:items-center md:gap-16 lg:gap-20">
          <div>
            <h2 id="about-story-heading" className="text-balance">
              Tailored Strategic Advice With a Human Touch
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              We started {SITE_NAME} because we saw that small and medium business owners often weren&apos;t receiving the
              same strategic and operational financial insight that gives larger corporations an edge.
            </p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Our goal is straightforward: help owners and managers identify the fundamental value drivers in their business,
              then develop efficient practices that are tangible and achievable.
            </p>
            <div className="mt-8">
              <Link href="/free-consultation" className={buttonVariants({ variant: "default", size: "lg" })}>
                Book a Free Consultation
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border bg-muted">
            <Image
              src="/jake-shaking-hands-with-client.webp"
              alt="Jake Elliott shaking hands with a client"
              width={1024}
              height={682}
              className="aspect-[3/2] w-full object-cover object-center sm:aspect-[4/3] md:min-h-0"
              sizes="(min-width: 768px) 45vw, 100vw"
            />
          </div>
        </div>
      </section>

      <section
        className="relative overflow-hidden border-t border-white/10 bg-secondary py-14 text-secondary-foreground md:py-20"
        aria-labelledby="pillars-heading"
      >
        <div
          className="pointer-events-none absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-[0.14]"
          style={{ backgroundImage: `url('${SITE_DEFAULT_OG_IMAGE}')` }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_130%_100%_at_50%_40%,rgb(21,31,47)_0%,rgb(24,36,52)_38%,rgb(28,42,62)_62%,rgb(18,28,42)_100%)]"
          aria-hidden
        />
        <div className="site-container relative z-10">
          <h2 id="pillars-heading" className="text-center text-balance text-secondary-foreground">
            What Sets Us Apart
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-base text-secondary-foreground/85 md:text-lg">
            Clear judgement, sector breadth and advice you can act on - not slide decks that sit on a shelf.
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:gap-8">
            {ABOUT_US_PILLARS.map((pillar) => {
              const Icon = pillar.icon
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-white/15 bg-white/[0.06] p-6 shadow-sm backdrop-blur-sm md:p-8"
                >
                  <div className="flex gap-4 md:gap-5">
                    <Icon
                      className="size-9 shrink-0 text-amber-400/95 md:size-10"
                      aria-hidden
                    />
                    <div className="min-w-0 text-left">
                      <h3 className="text-xl font-bold text-secondary-foreground md:text-2xl">{pillar.title}</h3>
                      <p className="mt-2 text-base leading-relaxed text-secondary-foreground/80 md:mt-3">
                        {pillar.body}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section
        className="border-t border-border py-14 md:py-20"
        aria-labelledby="work-with-you-heading"
      >
        <div className="site-container grid gap-12 md:grid-cols-2 md:items-center md:gap-16 lg:gap-20">
          <div className="overflow-hidden rounded-2xl border border-border bg-muted">
            <Image
              src="/jake-with-client.webp"
              alt="Jake Elliott of William Advisory Group with a client"
              width={1024}
              height={682}
              className="aspect-[3/2] w-full object-cover object-center sm:aspect-[4/3] md:min-h-0"
              sizes="(min-width: 768px) 40vw, 100vw"
            />
          </div>
          <div>
            <h2 id="work-with-you-heading" className="text-balance">
              We Don&apos;t Just Work for You - We Work With You
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">
              Our team rolls up its sleeves alongside you to implement the plans we develop. Our process is well defined and
              results focused, so the changes we make have meaningful impact and staying power. We stay with you step by step
              until the work is done - an approach our clients respect. An outsourced CFO brings a fresh perspective to your
              business&apos;s performance against benchmarks. We help tighten operating costs and lift profitability.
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

      <CourseOfferingsSection />

      <HomeTestimonials />

      <section className="border-t border-border bg-muted/30 py-14 md:py-20" aria-labelledby="about-cta-heading">
        <div className="site-container text-center">
          <h2 id="about-cta-heading" className="mx-auto max-w-2xl text-balance">
            Ready to Take Your Business Performance to the Next Level?
          </h2>
          <div className="mt-8 flex justify-center">
            <Link
              href="/free-consultation"
              className={cn(buttonVariants({ variant: "default", size: "lg" }), "px-10 md:px-12")}
            >
              Book a Free Consultation
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
