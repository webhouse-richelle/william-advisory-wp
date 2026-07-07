import Image from "next/image"
import Link from "next/link"
import { ClientsMarquee } from "@/components/clients-marquee"
import { PageHeroWithHomeOverlay } from "@/components/page-hero-with-home-overlay"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { HomeHeroTrustBadge } from "@/components/home-hero-trust-badge"
import { HomeServicesGrid } from "@/components/home-services-grid"
import { HomeTestimonials } from "@/components/home-testimonials"
import { buttonVariants } from "@/components/ui/button"
import { HOME_TESTIMONIAL_SLIDER_ITEMS } from "@/lib/client-testimonials"
import { getIndustryHeroPillars } from "@/lib/industry-hero-pillars"
import { INDUSTRY_WHY_OUTCOME_CARDS } from "@/lib/industry-why-outcome-cards"
import type { IndustryLandingConfig } from "@/lib/industry-landing-types"
import { cn } from "@/lib/utils"
import { SITE, SITE_DEFAULT_OG_IMAGE, SITE_NAME } from "@/lib/seo"

function IndustryLandingJsonLd({ config }: { config: IndustryLandingConfig }) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: config.faqs.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.paragraphs.join(" "),
      },
    })),
  }

  const reviewsSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: HOME_TESTIMONIAL_SLIDER_ITEMS.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Review",
        author: { "@type": "Person", name: t.name },
        reviewBody: t.quote,
        itemReviewed: {
          "@type": "LocalBusiness",
          name: SITE_NAME,
          url: SITE,
        },
      },
    })),
  }

  const servicesSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: config.courseAccordion.items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: { "@type": "Service", name: item.title, url: `${SITE}${item.href}` },
    })),
  }

  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE_NAME,
    url: SITE,
    telephone: "+61296607061",
    description: config.jsonLd.localBusinessDescription,
    areaServed: { "@type": "Country", name: "Australia" },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewsSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
      />
    </>
  )
}

export function IndustryLandingPage({
  config,
}: {
  config: IndustryLandingConfig
}) {
  return (
    <>
      <IndustryLandingJsonLd config={config} />
      <main className="min-h-[40vh]">
        <PageHeroWithHomeOverlay
          imageSrc={config.hero.backgroundImage}
          aria-label={config.hero.h1}
          className="flex min-h-[40rem] flex-col md:min-h-[46rem]"
          contentClassName="flex min-h-0 flex-1 flex-col"
        >
          <div className="flex flex-1 flex-col justify-center px-4 py-16 text-center md:py-20 lg:px-6 lg:py-24">
            <div className="site-container">
              <div className="mx-auto w-full max-w-4xl">
                <HomeHeroTrustBadge className="mb-4 md:mb-5" inline showLabel={false} />
                <h1 className="text-balance text-secondary-foreground">{config.hero.h1}</h1>
                <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed font-medium text-secondary-foreground/90 md:text-lg md:text-secondary-foreground/85">
                  {config.hero.intro}
                </p>
                <div className="mt-8 flex justify-center">
                  <Link
                    href="/free-consultation"
                    className={cn(
                      buttonVariants({
                        variant: "default",
                        size: "lg",
                        className: "h-12 px-10 text-base font-bold md:h-14 md:px-12 md:text-lg",
                      })
                    )}
                  >
                    Book a Free Consultation
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div
            className="mt-auto w-full border-t border-white/20"
            role="region"
            aria-label={`How we help ${config.industryLabel} businesses`}
          >
            <div className="site-container divide-y divide-white/15 py-8 md:grid md:grid-cols-3 md:gap-0 md:divide-x md:divide-y-0 md:divide-white/15 md:py-10">
              {getIndustryHeroPillars(config.slug).map((item) => {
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
        </PageHeroWithHomeOverlay>

        <section className="border-t border-border" aria-label={config.trustMarquee.heading}>
          <div className="site-container pt-12 pb-0 md:pt-14">
            <p className="text-center text-base font-semibold text-muted-foreground md:text-lg">
              {config.trustMarquee.heading}
            </p>
          </div>
          <ClientsMarquee className="pb-8 pt-0 md:pb-10" logos={config.trustMarquee.logos} />
        </section>

        {config.trainedList ? (
          <section
            className="py-14 md:py-20"
            aria-labelledby={config.trainedList.sectionId}
          >
            <div className="site-container mx-auto max-w-4xl">
              <h2
                id={config.trainedList.sectionId}
                className="text-center text-balance"
              >
                {config.trainedList.heading}
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-center text-base text-muted-foreground">
                {config.trainedList.intro}
              </p>
              <ul className="mx-auto mt-8 grid max-w-2xl list-disc gap-x-8 gap-y-1 pl-6 text-base text-muted-foreground sm:grid-cols-2">
                {config.trainedList.names.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        <section
          className="relative overflow-hidden border-t border-border bg-background py-14 md:py-20"
          aria-labelledby={config.whyChoose.sectionId}
        >
          <div
            className="pointer-events-none absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-[0.04]"
            style={{ backgroundImage: `url('${SITE_DEFAULT_OG_IMAGE}')` }}
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_130%_100%_at_50%_30%,rgba(255,255,255,0)_0%,rgba(248,250,252,0.85)_52%,rgba(241,245,249,0.95)_100%)]"
            aria-hidden
          />
          <div className="site-container relative z-10">
            <h2
              id={config.whyChoose.sectionId}
              className="text-center text-balance"
            >
              {config.whyChoose.heading}
            </h2>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {INDUSTRY_WHY_OUTCOME_CARDS.map((card) => {
                const Icon = card.icon
                return (
                  <div
                    key={card.title}
                    className="rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8"
                  >
                    <div className="flex gap-4 md:gap-5">
                      <Icon
                        className="size-9 shrink-0 text-primary md:size-10"
                        aria-hidden
                      />
                      <div className="min-w-0 text-left">
                        <h3 className="text-lg font-bold leading-snug text-foreground md:text-xl">
                          {card.title}
                        </h3>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        <HomeServicesGrid
          headingId={`${config.slug}-our-services-heading`}
          title="Our Services"
          description={
            <>
              Explore consulting matched to your sector. Browse our{" "}
              <Link
                href="/services"
                className="font-bold text-primary underline-offset-4 hover:underline"
              >
                full services list
              </Link>
              .
            </>
          }
          items={config.courseAccordion.items}
          showViewAllLink={false}
          className="border-t border-border"
        />

        <section
          className="border-t border-border py-14 md:py-20"
          aria-labelledby={config.faqs.sectionId}
        >
          <div className="site-container">
            <h2 id={config.faqs.sectionId} className="text-center text-balance">
              {config.faqs.heading}
            </h2>
            <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-x-10 lg:gap-x-14">
              <div className="min-w-0">
                <Accordion
                  multiple
                  keepMounted
                  className="flex w-full flex-col overflow-visible rounded-none border-0 bg-transparent shadow-none"
                >
                  {config.faqs.items.slice(0, 4).map((item) => (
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
                        {item.paragraphs.map((p, i) => (
                          <p key={i} className={i > 0 ? "mt-3" : ""}>
                            {p}
                          </p>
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
                  {config.faqs.items.slice(4, 8).map((item) => (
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
                        {item.paragraphs.map((p, i) => (
                          <p key={i} className={i > 0 ? "mt-3" : ""}>
                            {p}
                          </p>
                        ))}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </div>
        </section>

        <HomeTestimonials
          heading={config.testimonials.heading}
          headingId={`${config.slug}-testimonials-heading`}
          items={config.testimonials.items}
        />

        <section className="border-t border-border py-14 md:py-20" aria-labelledby={`${config.slug}-cta-heading`}>
          <div className="site-container grid gap-8 md:grid-cols-[1fr_1.05fr] md:items-center md:gap-12 lg:gap-16">
            <div className="overflow-hidden rounded-2xl border border-border">
              <Image
                src={config.bottomCta.imageSrc}
                alt={config.bottomCta.imageAlt?.trim() ? config.bottomCta.imageAlt : config.bottomCta.heading}
                width={960}
                height={720}
                className="aspect-[4/3] w-full object-cover md:aspect-[5/4]"
                sizes="(min-width: 768px) 40vw, 100vw"
              />
            </div>
            <div>
              <h2 id={`${config.slug}-cta-heading`} className="text-balance">
                {config.bottomCta.heading}
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
                {config.bottomCta.body}
              </p>
              <div className="mt-8">
                <Link
                  href={config.bottomCta.buttonHref}
                  className={cn(buttonVariants({ variant: "default", size: "lg" }), "px-10 md:px-12")}
                >
                  {config.bottomCta.buttonLabel}
                </Link>
              </div>
            </div>
          </div>
        </section>

      </main>
    </>
  )
}
