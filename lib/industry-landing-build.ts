import { HOME_CLIENT_LOGOS, type HomeClientLogo } from "@/components/clients-marquee"
import { type IndustryFaq, type IndustryPageContent } from "@/lib/industries"
import { homeServiceGridItems } from "@/lib/home-service-grid-items"
import type { IndustryLandingConfig, IndustryLandingFaqItem } from "@/lib/industry-landing-types"
import { homeFaqItems } from "@/lib/home-faq"
import { SITE_NAME } from "@/lib/seo"

const SERVICE_IMAGE_BY_HREF: Record<string, string> = {
  "/growth-and-strategy-consulting": "/home/building-construction-hero.webp",
  "/outsourced-cfo": "/home/hospitality-hero.webp",
  "/business-valuations": "/home/professional-services-hero.webp",
  "/turnaround-management": "/home/manufacturing-hero.webp",
}

function serviceImageForHref(href: string): string {
  return SERVICE_IMAGE_BY_HREF[href] ?? "/home/hero.webp"
}

function faqId(slug: string, index: number, question: string): string {
  const base = question
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48)
  return `${slug}-faq-${index}-${base || "q"}`
}

function trustMarqueeHeadingForIndustry(slug: string, label: string): string {
  switch (slug) {
    case "building-and-construction":
      return "Trusted by Australia's top building and construction companies"
    case "hospitality":
      return "Trusted by Australia's top hospitality venues"
    case "professional-services":
      return "Trusted by Australia's top professional services firms"
    case "manufacturing":
      return "Trusted by Australia's top manufacturing companies"
    case "retail":
      return "Trusted by Australia's top retail businesses"
    default:
      return `Trusted by Australia's top ${label.toLowerCase()} companies`
  }
}

function trustMarqueeLogosForIndustry(slug: string): HomeClientLogo[] {
  if (slug === "building-and-construction") {
    const constructionLogoSrcs = new Set([
      "/clients/wag-home/pinnacle-logo.png",
      "/clients/wag-home/eaae-logo.jpeg",
      "/clients/wag-home/service-today-logo.png",
      "/clients/wag-home/silver-raven-logo.png",
      "/clients/wag-home/j-and-i-scaffolding.png",
      "/clients/wag-home/customea-logo.png",
    ])

    return HOME_CLIENT_LOGOS.filter((logo) => constructionLogoSrcs.has(logo.src))
  }

  if (slug === "hospitality") {
    return [
      { src: "/clients/wag-home/rashays-logo.png", alt: "Rashays" },
      { src: "/clients/hospitality/png-image-7.jpeg", alt: "The George Hotel" },
      { src: "/clients/hospitality/png-image-8.jpeg", alt: "Soul Burger" },
      { src: "/clients/hospitality/png-image-5.jpeg", alt: "Church Bar" },
      { src: "/clients/hospitality/png-image-6.jpeg", alt: "Soul Origin Fresh Food Co." },
    ]
  }

  if (slug === "professional-services") {
    return [
      { src: "/clients/professional-services/png-image-2.png", alt: "Barrack Broking" },
      { src: "/clients/professional-services/png-image.png", alt: "Latitude Accountants" },
      {
        src: "/clients/professional-services/francom-group-australia-logo.jpg",
        alt: "Francom Group Australia",
      },
      { src: "/clients/professional-services/png-image-1.png", alt: "Latitude Accountants" },
      { src: "/clients/professional-services/png-image-9.jpeg", alt: "EA & Associates Consulting Engineers" },
    ]
  }

  return HOME_CLIENT_LOGOS
}

const FAQ_TARGET_COUNT = 8

/** Industry FAQs first, then general home FAQs until eight (two columns of four). */
function mergeIndustryFaqsToEight(slug: string, industryFaqs: IndustryFaq[]): IndustryLandingFaqItem[] {
  const industryItems: IndustryLandingFaqItem[] = industryFaqs.map((f, i) => ({
    id: faqId(slug, i, f.question),
    q: f.question,
    paragraphs: [f.answer],
  }))

  const usedQuestionKeys = new Set(industryItems.map((item) => item.q.trim().toLowerCase()))
  const merged: IndustryLandingFaqItem[] = [...industryItems]

  for (const home of homeFaqItems) {
    if (merged.length >= FAQ_TARGET_COUNT) break
    const key = home.q.trim().toLowerCase()
    if (usedQuestionKeys.has(key)) continue
    usedQuestionKeys.add(key)
    merged.push({
      id: `${slug}-general-${home.id}`,
      q: home.q,
      paragraphs: [...home.paragraphs],
    })
  }

  return merged.slice(0, FAQ_TARGET_COUNT)
}

export function buildIndustryLandingFromPage(industry: IndustryPageContent): IndustryLandingConfig {
  const {
    slug,
    label,
    heroImageSrc,
    hubImageSrc,
    hubDescription,
    heroIntro,
    bottomCtaHeading,
    bottomCtaBody,
    bottomCtaImageSrc,
    bottomCtaImageAlt,
    audience,
    industryType,
    problemParagraphs,
  } =
    industry

  const intro =
    heroIntro ??
    `${hubDescription} We work with ${audience} across Australia, with a focus on practical financial and strategic outcomes.`

  const defaultWhatIntro = `${hubDescription} Our advisors align recommendations to how ${industryType.toLowerCase()} organisations actually operate day to day.`

  const pair = industry.whatWeOfferSection
  const defaultImageAlt1 = `Business advisory context for ${label}`
  const defaultImageAlt2 = `Strategic and financial support for ${label}`
  const firstServiceImage = serviceImageForHref(industry.recommendedCourses[0]?.href ?? "/growth-and-strategy-consulting")

  const whatWeOfferItems = pair
    ? [
        {
          title: pair.card1.title,
          body: pair.card1.body,
          imageSrc: pair.card1.imageSrc ?? heroImageSrc,
          imageAlt: pair.card1.imageAlt ?? defaultImageAlt1,
        },
        {
          title: pair.card2.title,
          body: pair.card2.body,
          imageSrc: pair.card2.imageSrc ?? firstServiceImage,
          imageAlt: pair.card2.imageAlt ?? defaultImageAlt2,
        },
      ]
    : [
        {
          title: "Challenges We Commonly See",
          imageSrc: heroImageSrc,
          imageAlt: defaultImageAlt1,
          body: [problemParagraphs[0], problemParagraphs[1]].filter(Boolean).join(" "),
        },
        {
          title: "Why Sector-Specific Advice Matters",
          imageSrc: firstServiceImage,
          imageAlt: defaultImageAlt2,
          body: problemParagraphs[2] ?? problemParagraphs[1] ?? "",
        },
      ]

  const faqItems = mergeIndustryFaqsToEight(slug, industry.faqs)

  const jsonLdDescription = `Business advisory for ${label} in Australia. ${hubDescription}`

  return {
    slug,
    industryLabel: label,
    jsonLd: {
      localBusinessDescription: jsonLdDescription,
    },
    hero: {
      backgroundImage: hubImageSrc,
      h1: `Leading ${label} Business Consultants`,
      intro,
    },
    trustMarquee: {
      heading: trustMarqueeHeadingForIndustry(slug, label),
      logos: trustMarqueeLogosForIndustry(slug),
    },
    whatWeOffer: {
      sectionId: `${slug}-what-we-offer-heading`,
      heading: pair?.heading ?? `How We Support ${industryType} Organisations`,
      intro: pair?.intro ?? defaultWhatIntro,
      items: whatWeOfferItems,
    },
    trainedList: undefined,
    courseAccordion: {
      headingId: `${slug}-services-heading`,
      title: `Recommended Services for ${label}`,
      panelIdPrefix: `${slug}-service-panel`,
      items: homeServiceGridItems,
      includeCoursesLinkInDescription: true,
    },
    whyChoose: {
      sectionId: `${slug}-why-heading`,
      heading: `Why Choose ${SITE_NAME} for ${label}?`,
    },
    howItWorks: {
      sectionId: `${slug}-how-heading`,
      heading: `How an Advisory Engagement Works for ${label}`,
      steps: [
        {
          title: "Discovery",
          body: `We learn your ${audience} context, goals, constraints and timeline.`,
        },
        {
          title: "Diagnostic & Plan",
          body: "We agree priorities, deliverables, and how success will be measured.",
        },
        {
          title: "Implementation",
          body: "We work alongside your team - workshops, models, reporting rhythms and follow-through.",
        },
        {
          title: "Review & Scale",
          body: "We refine the plan as conditions change and help you embed sustainable habits.",
        },
      ],
    },
    faqs: {
      sectionId: `${slug}-faq-heading`,
      heading: industry.faqSectionHeading ?? `Frequently Asked Questions: ${label}`,
      items: faqItems,
    },
    bottomCta: {
      heading: bottomCtaHeading ?? "Ready to Maximise The Full Potential Of Your Business?",
      body:
        bottomCtaBody ??
        `Start your journey today by scheduling a free consultation, where our dedicated team will provide insights and solutions tailored specifically to your needs in the ${industryType.toLowerCase()} industry.`,
      imageSrc: bottomCtaImageSrc ?? "/jake-with-client.webp",
      imageAlt: bottomCtaImageAlt ?? `William Advisory Group consultant with a ${label} client`,
      buttonLabel: "Book a Free Consultation",
      buttonHref: "/free-consultation",
    },
    testimonials: {
      heading:
        slug === "building-and-construction"
          ? `Trusted by Multi-Million Dollar ${label} Companies`
          : "Trusted by Multi-Million Dollar Australian Companies",
      items: industry.testimonials,
    },
  }
}
