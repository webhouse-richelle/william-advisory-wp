import Image from "next/image"
import Link from "next/link"
import { ChevronRightIcon, StarIcon } from "@heroicons/react/24/solid"
import { ClientsMarquee } from "@/components/clients-marquee"
import { HomeTestimonials } from "@/components/home-testimonials"
import { PageHeroWithHomeOverlay } from "@/components/page-hero-with-home-overlay"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { buttonVariants } from "@/components/ui/button"
import { EnquiryForm } from "@/components/enquiry-form"
import { serviceFaqAnswerPlainText, type ServiceDetail } from "@/lib/service-details"
import { cn } from "@/lib/utils"
import { SITE_DEFAULT_OG_IMAGE } from "@/lib/seo"

function HeroLogoMark({
  logo,
  size = "default",
}: {
  logo: NonNullable<ServiceDetail["heroLogos"]>[number]
  size?: "default" | "compact"
}) {
  const isCompact = size === "compact"
  return (
    <div
      className={cn(
        "inline-flex shrink-0 items-center",
        logo.lightBackdrop && "bg-white shadow-sm ring-1 ring-black/10",
        logo.lightBackdrop && (isCompact ? "px-1.5 py-0.5" : "px-2 py-1"),
      )}
    >
      <Image
        src={logo.src}
        alt={logo.alt?.trim() ? logo.alt : "Partner logo"}
        width={logo.lightBackdrop ? (isCompact ? 176 : 216) : 260}
        height={logo.lightBackdrop ? (isCompact ? 68 : 84) : 104}
        className={cn(
          "w-auto object-contain",
          logo.lightBackdrop
            ? isCompact
              ? "h-[28px] max-w-[min(100%,9rem)] md:h-[32px] md:max-w-[10rem] lg:h-[32px] lg:max-w-[10.5rem]"
              : "h-[44px] max-w-[min(100%,12rem)] md:h-[56px] md:max-w-[14rem] lg:h-[60px] lg:max-w-[15rem]"
            : isCompact
              ? "h-10 max-w-[min(100%,11rem)] md:h-11 md:max-w-[13rem]"
              : "h-14 max-w-[min(100%,14rem)] md:h-[4.25rem] md:max-w-[16rem] lg:h-[4.75rem] lg:max-w-[18rem]",
        )}
      />
    </div>
  )
}

function ServiceHeroStats({
  stats,
  align,
}: {
  stats: NonNullable<ServiceDetail["heroStats"]>
  align: "left" | "center"
}) {
  return (
    <div
      className={cn(
        "mt-6 grid max-w-2xl grid-cols-3 gap-3 border-t border-b border-white/20 py-6 sm:gap-5 md:mt-7 md:gap-6 md:py-7",
        align === "center" && "mx-auto text-center",
      )}
      role="list"
    >
      {stats.map((stat) => (
        <div key={`${stat.value}-${stat.label}`} role="listitem">
          <p className="text-xl font-bold tabular-nums tracking-tight text-secondary-foreground md:text-2xl lg:text-[1.65rem]">
            {stat.value}
          </p>
          <p
            className={cn(
              "mt-1 text-[0.6875rem] font-semibold uppercase leading-snug tracking-[0.14em] text-secondary-foreground/80 sm:text-xs md:text-sm md:tracking-[0.12em]",
              align === "center" && "mx-auto max-w-[11rem]",
            )}
          >
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  )
}

function businessValuationsHeroEnquiryFieldPrefix(service: ServiceDetail): string {
  if (service.slug === "business-valuations") return "biz-val-hero"
  if (service.slug.startsWith("business-valuations-")) {
    const rest = service.slug.slice("business-valuations-".length)
    return rest ? `biz-val-${rest}` : "biz-val-hero"
  }
  return "biz-val-hero"
}

function serviceFaqJsonLd(service: ServiceDetail) {
  if (!service.faqs) return null
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: serviceFaqAnswerPlainText(item),
      },
    })),
  }
}

export function ServiceDetailPage({ service }: { service: ServiceDetail }) {
  const faqSchema = serviceFaqJsonLd(service)
  const heroEnquiryFieldPrefix = businessValuationsHeroEnquiryFieldPrefix(service)

  return (
    <main className="min-h-[40vh]">
      {faqSchema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      ) : null}
      <PageHeroWithHomeOverlay imageSrc={service.imageSrc} aria-label={service.imageAlt}>
        {service.heroEnquiryForm ? (
          <div className="flex min-h-[32rem] flex-col justify-center px-4 py-16 md:min-h-[36rem] md:py-20 lg:px-6 lg:py-24">
            <div className="site-container w-full">
              <div className="grid gap-10 lg:grid-cols-[1fr_min(28rem,100%)] lg:items-start lg:gap-12 xl:gap-16">
                <div className="text-left">
                  <nav
                    aria-label="Breadcrumb"
                    className="mb-4 flex flex-wrap items-center justify-start gap-1.5 text-sm text-secondary-foreground/80 md:mb-5"
                  >
                    <Link href="/" className="hover:text-secondary-foreground">
                      Home
                    </Link>
                    <span className="inline-flex items-center text-secondary-foreground/65" aria-hidden>
                      <ChevronRightIcon className="size-3.5" />
                    </span>
                    <Link href="/services" className="hover:text-secondary-foreground">
                      Services
                    </Link>
                    {service.breadcrumbLeadingPages?.map((item) => (
                      <span key={item.href} className="inline-flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center text-secondary-foreground/65" aria-hidden>
                          <ChevronRightIcon className="size-3.5" />
                        </span>
                        <Link href={item.href} className="hover:text-secondary-foreground">
                          {item.label}
                        </Link>
                      </span>
                    ))}
                    <span className="inline-flex items-center text-secondary-foreground/65" aria-hidden>
                      <ChevronRightIcon className="size-3.5" />
                    </span>
                    <span
                      className="max-w-[min(100%,18rem)] truncate text-secondary-foreground md:max-w-[28rem]"
                      aria-current="page"
                    >
                      {service.breadcrumbCurrentLabel ?? service.pageTitle}
                    </span>
                  </nav>
                  <h1 className="mt-4 text-balance text-secondary-foreground">{service.heroTitle}</h1>
                  <p className="mt-5 max-w-2xl text-lg text-secondary-foreground/85">{service.heroSubtitle}</p>

                  {service.heroStats?.length ? (
                    <ServiceHeroStats stats={service.heroStats} align="left" />
                  ) : null}

                  {service.heroLogos?.length ? (
                    <div className="mt-6 w-full max-w-2xl">
                      <div className="flex flex-wrap items-center justify-start gap-5">
                        {service.heroLogos.map((logo) => (
                          <HeroLogoMark key={logo.src} logo={logo} />
                        ))}
                        <span
                          className="inline-flex shrink-0 items-center gap-0.5"
                          aria-label="5 out of 5 stars"
                        >
                          {Array.from({ length: 5 }, (_, i) => (
                            <StarIcon
                              key={i}
                              className="size-5 text-amber-400 md:size-6 lg:size-7"
                              aria-hidden
                            />
                          ))}
                        </span>
                      </div>
                    </div>
                  ) : null}

                  {service.price ? (
                    <div className="mt-6 max-w-lg rounded-xl border border-white/25 bg-white/10 p-4 text-left shadow-sm md:p-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary-foreground/70 md:text-sm">
                        Indicative investment
                      </p>
                      <p className="mt-2 text-xl font-bold leading-snug tracking-tight text-secondary-foreground md:text-2xl lg:text-3xl">
                        {service.price}
                      </p>
                    </div>
                  ) : null}
                </div>

                <div className="w-full lg:pt-1">
                  <div className="rounded-2xl border border-white/25 bg-white p-5 text-foreground shadow-xl sm:p-6 md:p-7">
                    <p className="mb-5 text-2xl font-bold leading-snug tracking-tight text-foreground md:text-3xl">
                      Request a quote
                    </p>
                    <EnquiryForm
                      fieldPrefix={heroEnquiryFieldPrefix}
                      hideHelpTopics
                      submitLabel="Request a quote"
                      preferToTalk
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex min-h-[32rem] flex-col items-center justify-center px-4 py-16 text-center md:min-h-[36rem] md:py-20 lg:px-6 lg:py-24">
            <div className="site-container">
              <div className="mx-auto w-full max-w-5xl">
                <nav
                  aria-label="Breadcrumb"
                  className="mb-4 flex flex-wrap items-center justify-center gap-1.5 text-sm text-secondary-foreground/80 md:mb-5"
                >
                  <Link href="/" className="hover:text-secondary-foreground">
                    Home
                  </Link>
                  <span className="inline-flex items-center text-secondary-foreground/65" aria-hidden>
                    <ChevronRightIcon className="size-3.5" />
                  </span>
                  <Link href="/services" className="hover:text-secondary-foreground">
                    Services
                  </Link>
                  {service.breadcrumbLeadingPages?.map((item) => (
                    <span key={item.href} className="inline-flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center text-secondary-foreground/65" aria-hidden>
                        <ChevronRightIcon className="size-3.5" />
                      </span>
                      <Link href={item.href} className="hover:text-secondary-foreground">
                        {item.label}
                      </Link>
                    </span>
                  ))}
                  <span className="inline-flex items-center text-secondary-foreground/65" aria-hidden>
                    <ChevronRightIcon className="size-3.5" />
                  </span>
                  <span
                    className="max-w-[min(100%,18rem)] truncate text-secondary-foreground md:max-w-[28rem]"
                    aria-current="page"
                  >
                    {service.breadcrumbCurrentLabel ?? service.pageTitle}
                  </span>
                </nav>
                <h1 className="mt-4 text-balance text-secondary-foreground">{service.heroTitle}</h1>
                <p className="mx-auto mt-5 max-w-2xl text-lg text-secondary-foreground/85">
                  {service.heroSubtitle}
                </p>

                {service.heroStats?.length ? (
                  <ServiceHeroStats stats={service.heroStats} align="center" />
                ) : null}

                {service.heroLogos?.length ? (
                  <div className="mx-auto mt-6 flex w-full max-w-2xl justify-center">
                    <div className="flex flex-wrap items-center justify-center gap-5">
                      {service.heroLogos.map((logo) => (
                        <HeroLogoMark key={logo.src} logo={logo} />
                      ))}
                      <span
                        className="inline-flex shrink-0 items-center gap-0.5"
                        aria-label="5 out of 5 stars"
                      >
                        {Array.from({ length: 5 }, (_, i) => (
                          <StarIcon
                            key={i}
                            className="size-5 text-amber-400 md:size-6 lg:size-7"
                            aria-hidden
                          />
                        ))}
                      </span>
                    </div>
                  </div>
                ) : null}

                {service.price ? (
                  <div className="mx-auto mt-6 max-w-lg rounded-xl border border-white/25 bg-white/10 p-4 text-center shadow-sm md:p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary-foreground/70 md:text-sm">
                      Indicative investment
                    </p>
                    <p className="mt-2 text-xl font-bold leading-snug tracking-tight text-secondary-foreground md:text-2xl lg:text-3xl">
                      {service.price}
                    </p>
                  </div>
                ) : null}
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
                    Request a quote
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </PageHeroWithHomeOverlay>

      {service.trustMarquee ? (
        <section className="border-t border-b border-border" aria-label={service.trustMarquee.heading}>
          <div className="site-container pb-0 pt-12 md:pt-14">
            <p className="text-center text-base font-semibold text-muted-foreground md:text-lg">
              {service.trustMarquee.heading}
            </p>
          </div>
          <ClientsMarquee className="pb-8 pt-0 md:pb-10" logos={service.trustMarquee.logos} />
        </section>
      ) : null}

      {service.afterMarqueeAlternatingSections?.map((block, index) => {
        const textColumn = (
          <div>
            <h2 id={`${service.slug}-marquee-split-${index}`} className="text-balance">
              {block.heading}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {block.paragraphs[0]}
            </p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {block.paragraphs[1]}
            </p>
          </div>
        )

        const imageColumn = (
          <div>
            <div className="overflow-hidden rounded-2xl border border-border bg-muted">
              <Image
                src={block.imageSrc}
                alt={block.imageAlt?.trim() ? block.imageAlt : block.heading}
                width={1024}
                height={682}
                className="aspect-[3/2] w-full object-cover object-center sm:aspect-[4/3] md:min-h-0"
                sizes="(min-width: 768px) 45vw, 100vw"
              />
            </div>
            {block.imageAsideLogo ? (
              <div className="mt-4 flex justify-center md:justify-start">
                <HeroLogoMark logo={block.imageAsideLogo} size="compact" />
              </div>
            ) : null}
          </div>
        )

        return (
          <section
            key={block.heading}
            className="py-14 md:py-20"
            aria-labelledby={`${service.slug}-marquee-split-${index}`}
          >
            <div className="site-container grid gap-12 md:grid-cols-2 md:items-center md:gap-16 lg:gap-20">
              {index % 2 === 0 ? (
                <>
                  {textColumn}
                  {imageColumn}
                </>
              ) : (
                <>
                  {imageColumn}
                  {textColumn}
                </>
              )}
            </div>
          </section>
        )
      })}

      {service.relatedLocationLinks?.length ? (
        <section
          className="border-t border-border bg-muted/30 py-10 md:py-12"
          aria-labelledby={`${service.slug}-locations-heading`}
        >
          <div className="site-container">
            <h2
              id={`${service.slug}-locations-heading`}
              className="text-center text-lg font-semibold text-foreground md:text-xl"
            >
              {service.relatedLocationHeading ?? "Australian Locations"}
            </h2>
            <ul className="mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-2 md:gap-2.5">
              {service.relatedLocationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex rounded-full border border-border bg-card px-3 py-1.5 text-sm font-medium text-foreground shadow-sm transition-colors hover:border-primary/40 hover:bg-primary/5 md:px-4 md:text-base"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section
        className="relative overflow-hidden border-t border-white/10 bg-secondary py-14 text-secondary-foreground md:py-20"
        aria-labelledby={`${service.slug}-why-choose-heading`}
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
          <h2
            id={`${service.slug}-why-choose-heading`}
            className="text-center text-balance text-secondary-foreground"
          >
            {service.whyChoose.heading}
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:gap-8 xl:grid-cols-3">
            {service.whyChoose.cards.map((card) => {
              const Icon = card.icon
              return (
                <div
                  key={card.title}
                  className="rounded-2xl border border-white/15 bg-white/[0.06] p-6 shadow-sm backdrop-blur-sm md:p-8"
                >
                  <div className="flex gap-4 md:gap-5">
                    <Icon className="size-9 shrink-0 text-amber-400/95 md:size-10" aria-hidden />
                    <div className="min-w-0 text-left">
                      <h3 className="text-xl font-bold text-secondary-foreground md:text-2xl">{card.title}</h3>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section
        className="py-14 md:py-20"
        aria-labelledby={
          service.faqs ? `${service.slug}-faq-heading` : `${service.slug}-offerings-heading`
        }
      >
        <div className="site-container">
          {service.faqs ? (
            <>
              <div className="mx-auto max-w-4xl text-center">
                <h2 id={`${service.slug}-faq-heading`} className="text-balance text-heading">
                  {service.faqs.heading}
                </h2>
              </div>
              <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-x-10 lg:gap-x-14">
                {(() => {
                  const faqItems = service.faqs.items
                  const midpoint = Math.ceil(faqItems.length / 2)
                  const leftColumn = faqItems.slice(0, midpoint)
                  const rightColumn = faqItems.slice(midpoint)

                  const renderFaqAccordion = (column: typeof faqItems, indexOffset: number) => (
                    <div className="min-w-0">
                      <Accordion
                        multiple
                        keepMounted
                        className="flex w-full flex-col overflow-visible rounded-none border-0 bg-transparent shadow-none"
                      >
                        {column.map((item, i) => {
                          const index = indexOffset + i
                          return (
                            <AccordionItem
                              key={item.question}
                              value={`${service.slug}-faq-${index}`}
                              id={`${service.slug}-faq-${index}`}
                              className="border-border data-open:!bg-transparent not-last:border-b"
                            >
                              <AccordionTrigger className="px-0 py-3 text-left text-lg font-semibold text-foreground">
                                {item.question}
                              </AccordionTrigger>
                              <AccordionContent className="px-0 text-lg leading-relaxed text-muted-foreground">
                                {item.paragraphs.map((paragraph, pi) => (
                                  <p
                                    key={`${service.slug}-faq-${index}-p${pi}`}
                                    className={pi > 0 ? "mt-3" : undefined}
                                  >
                                    {paragraph}
                                  </p>
                                ))}
                                {item.listItems?.length ? (
                                  <ul className="mt-3 list-disc space-y-1 pl-5">
                                    {item.listItems.map((line) => (
                                      <li key={line}>{line}</li>
                                    ))}
                                  </ul>
                                ) : null}
                              </AccordionContent>
                            </AccordionItem>
                          )
                        })}
                      </Accordion>
                    </div>
                  )

                  return (
                    <>
                      {renderFaqAccordion(leftColumn, 0)}
                      {renderFaqAccordion(rightColumn, midpoint)}
                    </>
                  )
                })()}
              </div>
            </>
          ) : (
            <>
              <h2 id={`${service.slug}-offerings-heading`} className="text-center text-balance">
                {service.coreOfferingsHeading}
              </h2>
              <div className="mx-auto mt-5 max-w-3xl space-y-4 text-center">
                {service.description.map((paragraph) => (
                  <p key={paragraph} className="text-base leading-relaxed text-muted-foreground md:text-lg">
                    {paragraph}
                  </p>
                ))}
              </div>
              <div className="mt-10 space-y-5">
                {(service.coreOfferings ?? []).map((offering) => (
                  <section key={offering.title} className="rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8">
                    <h3 className="text-balance">{offering.title}</h3>
                    <p className="mt-4 max-w-4xl text-base leading-relaxed text-muted-foreground md:text-lg">
                      {offering.body}
                    </p>
                  </section>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <HomeTestimonials
        className="border-t border-border"
        heading={service.testimonials.heading}
        headingId={`${service.slug}-testimonials-heading`}
        items={service.testimonials.items}
      />

      <section className="border-t border-border py-14 md:py-20" aria-labelledby={`${service.slug}-cta-heading`}>
        <div className="site-container grid gap-8 md:grid-cols-[1fr_1.05fr] md:items-center md:gap-12 lg:gap-16">
          <div className="overflow-hidden rounded-2xl border border-border">
            <Image
              src={service.cta.imageSrc}
              alt={service.cta.imageAlt?.trim() ? service.cta.imageAlt : service.cta.heading}
              width={960}
              height={720}
              className="aspect-[4/3] w-full object-cover md:aspect-[5/4]"
              sizes="(min-width: 768px) 40vw, 100vw"
            />
          </div>
          <div>
            <h2 id={`${service.slug}-cta-heading`} className="text-balance">
              {service.cta.heading}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {service.cta.body}
            </p>
            <div className="mt-8">
              <Link
                href={service.cta.buttonHref}
                className={cn(buttonVariants({ variant: "default", size: "lg" }), "px-10 md:px-12")}
              >
                {service.cta.buttonLabel}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {service.locationLinksByState?.length ? (
        <section
          className="border-t border-border bg-muted/25 py-14 md:py-16"
          aria-labelledby={
            service.locationLinksByStateHeading
              ? `${service.slug}-locations-by-state-heading`
              : undefined
          }
          aria-label={service.locationLinksByStateHeading ? undefined : "Business valuation locations by state"}
        >
          <div className="site-container w-full">
            {service.locationLinksByStateHeading ? (
              <h2
                id={`${service.slug}-locations-by-state-heading`}
                className="text-center text-balance text-2xl font-semibold tracking-tight text-foreground md:text-3xl"
              >
                {service.locationLinksByStateHeading}
              </h2>
            ) : null}
            <div
              className={cn(
                "grid w-full gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-10",
                service.locationLinksByStateHeading ? "mt-10 md:mt-12" : undefined,
              )}
            >
              {service.locationLinksByState.map((group) => (
                <div key={group.state}>
                  <Link
                    href={group.stateHref}
                    className="block border-b border-border pb-2 text-base font-semibold text-foreground no-underline transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    {group.state}
                  </Link>
                  <ul className="mt-3 space-y-2.5">
                    {group.cityLinks.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="text-base text-primary underline-offset-4 transition-colors hover:text-primary/90 hover:underline"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </main>
  )
}
