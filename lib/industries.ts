import { ALL_CLIENT_TESTIMONIALS, SWIPER_FEATURED_TESTIMONIALS } from "@/lib/client-testimonials"

export type IndustryCourse = {
  code: string
  name: string
  href: string
  description: string
}

export type IndustryTestimonial = {
  quote: string
  name: string
  role: string
  organisation: string
  logoSrc?: string
  logoAlt?: string
}

export type IndustryFaq = {
  question: string
  answer: string
}

export type IndustryWhatWeOfferCardContent = {
  title: string
  body: string
  imageSrc?: string
  imageAlt?: string
}

export type IndustryWhatWeOfferSectionOverride = {
  heading?: string
  intro?: string
  card1: IndustryWhatWeOfferCardContent
  card2: IndustryWhatWeOfferCardContent
}

export type IndustryPageContent = {
  slug: string
  heroImageSrc: string
  /** Image for `/industries` hub cards */
  hubImageSrc: string
  heroIntro?: string
  bottomCtaHeading?: string
  bottomCtaBody?: string
  bottomCtaImageSrc?: string
  bottomCtaImageAlt?: string
  bodyImageSrc?: string
  bodyImageAlt?: string
  label: string
  hubDescription: string
  metaDescription: string
  audience: string
  teamLabel: string
  industryType: string
  problemParagraphs: string[]
  whatWeOfferSection?: IndustryWhatWeOfferSectionOverride
  recommendedCourses: IndustryCourse[]
  testimonials: IndustryTestimonial[]
  faqs: IndustryFaq[]
  /** Optional override for the FAQ block heading (default: "Frequently Asked Questions: {label}"). */
  faqSectionHeading?: string
}

const hero = "/home/hero.webp"

export { ALL_CLIENT_TESTIMONIALS }

const constructionTestimonials = SWIPER_FEATURED_TESTIMONIALS.filter((testimonial) =>
  [
    "Pinnacle Access Group",
    "Director, EA & Associates",
    "Dijo Constructions",
    "Bilt Beta Constructions",
  ].includes(testimonial.organisation)
)

const services = {
  growth: {
    code: "Strategy",
    name: "Growth & Strategy Consulting",
    href: "/growth-and-strategy-consulting",
    description: "Clarify priorities, model scenarios, and align your team around profitable growth.",
  },
  cfo: {
    code: "CFO",
    name: "Outsourced CFO",
    href: "/outsourced-cfo",
    description: "Forecasting, reporting and financial leadership scaled to your business.",
  },
  valuations: {
    code: "Valuations",
    name: "Business Valuations",
    href: "/business-valuations",
    description: "Independent valuation reports for transactions, planning and governance.",
  },
} as const

const servicesWithTurnaround: IndustryCourse[] = [
  {
    code: "Strategy",
    name: "Growth & Strategy Consulting",
    href: "/growth-and-strategy-consulting",
    description: services.growth.description,
  },
  {
    code: "CFO",
    name: "Outsourced CFO",
    href: "/outsourced-cfo",
    description: services.cfo.description,
  },
  {
    code: "Turnaround",
    name: "Turnaround Management",
    href: "/turnaround-management",
    description: "Stabilise cash, fix root causes, and rebuild sustainable performance.",
  },
]

export const INDUSTRY_PAGES: IndustryPageContent[] = [
  {
    slug: "building-and-construction",
    heroImageSrc: hero,
    hubImageSrc: "/home/building-construction-hero.webp",
    heroIntro:
      "We specialise in the building and construction industry, providing tailored business strategies to drive growth and improve profitability.",
    bottomCtaHeading: "Ready to Maximise The Full Potential Of Your Business?",
    bottomCtaBody:
      "Start your journey today by scheduling a free consultation, where our dedicated team will provide insights and solutions tailored specifically to your needs in the building and construction industry.",
    bottomCtaImageSrc: "/jake-shaking-hands-with-client.webp",
    bottomCtaImageAlt: "William Advisory Group consultant meeting with a building and construction client",
    label: "Building & Construction",
    hubDescription:
      "Consulting for builders, trades and project-led businesses - margin, cash flow, contracts and operational delivery.",
    metaDescription:
      "William Advisory Group supports building and construction businesses with strategy, outsourced CFO services, valuations and turnaround support across Australia.",
    audience: "owners, project managers and finance leads",
    teamLabel: "Leadership Team",
    industryType: "Construction",
    problemParagraphs: [
      "Margins are squeezed by labour, materials and subcontract risk - clarity on job costing and cash timing matters.",
      "Growth often outpaces back-office systems, making forecasting and reporting reactive instead of proactive.",
      "Stakeholders need confidence in liquidity, pipeline quality and delivery capacity before committing to the next stage.",
    ],
    recommendedCourses: [
      services.growth,
      services.cfo,
      services.valuations,
    ],
    testimonials: constructionTestimonials,
    faqSectionHeading: "Frequently Asked Questions",
    faqs: [
      {
        question:
          "How does William Advisory Group's expertise benefit building and construction companies specifically?",
        answer:
          "At William Advisory Group, we specialise in business strategies tailored to the unique needs of the building and construction industry. Our expertise includes driving down operational costs, optimising cash flow, and improving profitability. We understand the nuances of the industry, such as the importance of strategic pricing and negotiation power, and we apply this knowledge to help your business grow and enhance profitability.",
      },
      {
        question: "What kind of services can I expect from William Advisory Group?",
        answer:
          "Our business consulting service is designed to provide comprehensive financial, operational and management support tailored to your company's needs. Our experts work closely with you to identify opportunities for revenue generation, process improvements, and efficiency enhancements. We offer strategic advice, forecasting and planning, and hands-on support in decision-making, ensuring that your financial results align with your business objectives.",
      },
      {
        question:
          "What approach do you use when addressing challenges within a business and how do you handle unexpected obstacles or changes during a project?",
        answer:
          "We incorporate a continuous improvement mindset while working collaboratively with you and your team. By embracing a continuous improvement approach, we aim to not only overcome challenges but also to refine and optimise strategies over time. This iterative process ensures that the solutions provided are not static but evolve in response to changing circumstances, fostering sustained success for the business.",
      },
      {
        question: "Do you offer your services face to face or remotely?",
        answer:
          "We have offices in Sydney and Melbourne and offer both online and face to face consulting. We prefer to be hands on and meeting face to face as often as possible, but we tailor our solutions to our clients' needs and budgets.",
      },
    ],
  },
  {
    slug: "hospitality",
    heroImageSrc: hero,
    hubImageSrc: "/home/hospitality-hero.webp",
    heroIntro:
      "We specialise in the hospitality industry, providing tailored business strategies to drive growth and improve profitability.",
    label: "Hospitality",
    hubDescription:
      "Improve profitability in venues where staffing, food costs and volatility make consistent performance difficult.",
    metaDescription:
      "Hospitality business consulting: pricing, cost control, outsourced CFO support and strategic planning with William Advisory Group.",
    audience: "operators, venue owners and group managers",
    teamLabel: "Venue Team",
    industryType: "Hospitality",
    problemParagraphs: [
      "Food and labour percentages can swing quickly - without disciplined reporting, decisions are made too late.",
      "Menu, roster and supplier strategies need to move together when costs shift.",
      "Growth into new sites or formats multiplies complexity across cash, compliance and management bandwidth.",
    ],
    recommendedCourses: [services.growth, services.cfo, services.valuations],
    testimonials: ALL_CLIENT_TESTIMONIALS,
    faqs: [
      {
        question: "Can you help with pricing and margin strategy?",
        answer:
          "Yes. We combine financial analysis with operational reality - covering menu engineering, trading calendars and cost levers you can control.",
      },
      {
        question: "Do you support multi-site groups?",
        answer:
          "We work with single venues and groups, focusing on consolidated reporting, benchmarks and accountability across locations.",
      },
      {
        question: "What is the first step?",
        answer:
          "A discovery conversation to understand your venue model, constraints and goals - then a clear proposal for scope and outcomes.",
      },
    ],
  },
  {
    slug: "professional-services",
    heroImageSrc: hero,
    hubImageSrc: "/home/professional-services-hero.webp",
    heroIntro:
      "We specialise in the professional services industry, providing tailored business strategies to drive growth and improve profitability.",
    label: "Professional Services",
    hubDescription:
      "Advice for firms where people, utilisation and partner economics drive performance - from practice management to strategic change.",
    metaDescription:
      "Consulting for professional services firms: productivity, profitability, valuations and CFO support from William Advisory Group.",
    audience: "partners, directors and practice managers",
    teamLabel: "Partnership",
    industryType: "Professional services",
    problemParagraphs: [
      "Partner expectations, talent costs and client concentration create unique financial dynamics.",
      "Modernising delivery and culture often requires investment cases leadership can defend.",
      "Succession, equity and valuation questions need credible, independent analysis.",
    ],
    recommendedCourses: [services.growth, services.cfo, services.valuations],
    testimonials: ALL_CLIENT_TESTIMONIALS,
    faqs: [
      {
        question: "Do you work with accounting and legal firms?",
        answer:
          "Yes, along with other advisory and professional practices. We respect partnership structures and confidentiality.",
      },
      {
        question: "Can you assist with valuations for partner entry or exit?",
        answer:
          "Our valuation specialists can support transactions, governance processes and planning with clear documentation.",
      },
      {
        question: "How do engagements usually run?",
        answer:
          "Typically a defined diagnostic followed by implementation support - frequency and depth match your objectives.",
      },
    ],
  },
  {
    slug: "manufacturing",
    heroImageSrc: hero,
    hubImageSrc: "/home/manufacturing-hero.webp",
    heroIntro:
      "We specialise in the manufacturing industry, providing tailored business strategies to drive growth and improve profitability.",
    label: "Manufacturing",
    hubDescription:
      "Reduce waste, improve productivity and strengthen working capital across production and supply chains.",
    metaDescription:
      "Manufacturing advisory: cost control, cash flow, strategy and turnaround support for Australian manufacturers.",
    audience: "owners, plant managers and finance teams",
    teamLabel: "Operations Leadership",
    industryType: "Manufacturing",
    problemParagraphs: [
      "Input costs, inventory and lead times interact - small shifts can erase margin if not managed holistically.",
      "Capex and maintenance decisions need a clear view of payback and risk.",
      "Customers may demand flexibility that strains capacity planning and working capital.",
    ],
    recommendedCourses: servicesWithTurnaround,
    testimonials: ALL_CLIENT_TESTIMONIALS,
    faqs: [
      {
        question: "Can you help with inventory and working capital?",
        answer:
          "Yes. We frequently map stock, supplier terms and conversion cycles to free up cash and reduce surprises.",
      },
      {
        question: "Do you support turnaround situations?",
        answer:
          "We help stabilise performance, reset cost structures, and build plans stakeholders can support.",
      },
      {
        question: "Is on-site involvement available?",
        answer:
          "Where helpful, we visit sites and work with your team - alongside remote analysis and reporting.",
      },
    ],
  },
  {
    slug: "retail",
    heroImageSrc: hero,
    hubImageSrc: "/home/retail-hero.webp",
    heroIntro:
      "We specialise in the retail industry, providing tailored business strategies to drive growth and improve profitability.",
    label: "Retail",
    hubDescription:
      "Navigate omni-channel complexity, promotional calendars and operational performance in competitive categories.",
    metaDescription:
      "Retail consulting for Australian businesses: strategy, outsourced CFO services, valuations and performance improvement.",
    audience: "retail owners, e-commerce leads and buying teams",
    teamLabel: "Store & Head Office Teams",
    industryType: "Retail",
    problemParagraphs: [
      "Promotional intensity and channel mix make margin and stock decisions highly sensitive.",
      "Labour rostering and fulfilment costs need to align with customer expectations.",
      "Growth plans should be grounded in cash, inventory risk and operational capacity.",
    ],
    recommendedCourses: [services.growth, services.cfo, services.valuations],
    testimonials: ALL_CLIENT_TESTIMONIALS,
    faqs: [
      {
        question: "Do you work with wholesale as well as retail?",
        answer:
          "Yes - many clients operate both. We align reporting so trading decisions reflect the full picture.",
      },
      {
        question: "Can you help with e-commerce economics?",
        answer:
          "We review contribution by channel, acquisition costs and fulfilment to improve sustainable growth.",
      },
      {
        question: "What does success look like?",
        answer:
          "Clear financial visibility, better decisions week to week, and plans your team can execute with confidence.",
      },
    ],
  },
]

export function getAllIndustries() {
  return INDUSTRY_PAGES
}

/** URL segment for `/industries/[slug]` */
export function getIndustryRouteSlug(slug: string) {
  return slug
}

export function getIndustryPagePath(slug: string) {
  return `/industries/${slug}`
}

export function getIndustryBySlug(slug: string) {
  return INDUSTRY_PAGES.find((industry) => industry.slug === slug) ?? null
}

export function getIndustryByRouteSlug(routeSlug: string) {
  return getIndustryBySlug(routeSlug)
}
