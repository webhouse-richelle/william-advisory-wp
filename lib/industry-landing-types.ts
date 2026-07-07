import type { CourseOfferingAccordionItem } from "@/components/course-offerings-accordion"
import type { HomeClientLogo } from "@/components/clients-marquee"
import type { IndustryTestimonial } from "@/lib/industries"

export type IndustryLandingFaqItem = {
  id: string
  q: string
  paragraphs: string[]
}

export type IndustryLandingWhatWeOfferItem = {
  title: string
  imageSrc: string
  imageAlt: string
  body: string
}

export type IndustryLandingHowStep = {
  title: string
  body: string
}

/** Full industry landing: drives the same sections as the schools page. */
export type IndustryLandingConfig = {
  slug: string
  /** Display name for industry-specific copy (e.g. testimonials heading). */
  industryLabel: string
  jsonLd: {
    localBusinessDescription: string
  }
  hero: {
    backgroundImage: string
    h1: string
    intro: string
  }
  trustMarquee: {
    heading: string
    logos: HomeClientLogo[]
  }
  whatWeOffer: {
    sectionId: string
    heading: string
    intro: string
    items: IndustryLandingWhatWeOfferItem[]
  }
  trainedList?: {
    sectionId: string
    heading: string
    intro: string
    names: string[]
  }
  courseAccordion: {
    headingId: string
    title: string
    panelIdPrefix: string
    items: CourseOfferingAccordionItem[]
    /** When true, render the “full course list” link in the accordion intro. */
    includeCoursesLinkInDescription?: boolean
  }
  whyChoose: {
    sectionId: string
    /** Main heading, e.g. “Why Choose … for {industry}”. */
    heading: string
  }
  howItWorks: {
    sectionId: string
    heading: string
    steps: IndustryLandingHowStep[]
  }
  faqs: {
    sectionId: string
    heading: string
    items: IndustryLandingFaqItem[]
  }
  bottomCta: {
    heading: string
    body: string
    imageSrc: string
    imageAlt: string
    buttonLabel: string
    buttonHref: string
  }
  testimonials: {
    heading: string
    items: IndustryTestimonial[]
  }
}
