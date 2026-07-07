import type { HomeClientLogo } from "@/components/clients-marquee"
import { ALL_CLIENT_TESTIMONIALS } from "@/lib/client-testimonials"
import {
  AdjustmentsHorizontalIcon,
  BanknotesIcon,
  BoltIcon,
  ChartBarIcon,
  ClipboardDocumentListIcon,
  ClockIcon,
  CurrencyDollarIcon,
  DocumentTextIcon,
  FlagIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline"
import type { AboutPillarIcon } from "@/lib/about-pillars"
import type { BusinessValuationHubStateGroup } from "@/lib/business-valuation-data"
import { getBusinessValuationsHubLinksGroupedByState } from "@/lib/business-valuation-data"
import type { IndustryTestimonial } from "@/lib/industries"
import { SITE_DEFAULT_OG_IMAGE } from "@/lib/seo"

export type ServiceCoreOffering = {
  title: string
  body: string
}

export type ServiceFaqItem = {
  question: string
  paragraphs: string[]
  listItems?: string[]
}

/** Plain text for FAQ schema / previews */
export function serviceFaqAnswerPlainText(item: ServiceFaqItem): string {
  const text = item.paragraphs.join(" ")
  if (!item.listItems?.length) return text
  return `${text} ${item.listItems.join("; ")}`
}

export type ServiceWhyChooseCard = {
  icon: AboutPillarIcon
  title: string
}

/** Two-column narrative blocks (text + image) after the trust marquee; odd rows are text-left / image-right, even rows alternate. */
export type ServiceAfterMarqueeSection = {
  heading: string
  paragraphs: [string, string]
  imageSrc: string
  imageAlt: string
  /** Optional credential mark below the section image (e.g. CA ANZ). */
  imageAsideLogo?: { src: string; alt: string; lightBackdrop?: boolean }
}

export type ServiceDetail = {
  slug: string
  pageTitle: string
  /** Short label shown in hero */
  code: string
  heroTitle: string
  heroSubtitle: string
  /** Optional quick stats row directly under the hero subtitle (e.g. 3 pillars). */
  heroStats?: { value: string; label: string }[]
  /** Optional credential / partner logos shown below the hero subtitle */
  heroLogos?: { src: string; alt: string; /** Light panel behind logo (e.g. dark artwork on hero). */ lightBackdrop?: boolean }[]
  /** Optional client logo marquee (same pattern as industry pages), directly under the hero */
  trustMarquee?: {
    heading: string
    logos: HomeClientLogo[]
  }
  /** Optional pricing line; omit when not applicable */
  price: string | null
  imageSrc: string
  imageAlt: string
  /** When set, used for Open Graph / Twitter preview image instead of `imageSrc` (hero still uses `imageSrc`). */
  openGraphImageSrc?: string
  description: string[]
  whyChoose: {
    heading: string
    cards: ServiceWhyChooseCard[]
  }
  /** When set, replaces the core offerings block (e.g. Business Valuations FAQ). */
  faqs?: {
    heading: string
    items: ServiceFaqItem[]
  }
  coreOfferingsHeading?: string
  coreOfferings?: ServiceCoreOffering[]
  cta: {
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
  /** Extra breadcrumb segments before the current page title (e.g. parent service on location pages). */
  breadcrumbLeadingPages?: { href: string; label: string }[]
  /** When set, used for the final breadcrumb segment instead of `pageTitle`. */
  breadcrumbCurrentLabel?: string
  /** Internal links to related location pages (e.g. city landing pages). */
  relatedLocationLinks?: { href: string; label: string }[]
  /** Optional heading for the location links section (defaults in the page component). */
  relatedLocationHeading?: string
  /** Hub page only: state header links plus city lists (no duplicate state row). */
  locationLinksByState?: BusinessValuationHubStateGroup[]
  /** Optional heading above the hub state/city location grid. */
  locationLinksByStateHeading?: string
  /** Optional split sections (heading, two short paragraphs, image) after the marquee; layout alternates per row. */
  afterMarqueeAlternatingSections?: ServiceAfterMarqueeSection[]
  /** Hero: copy left, enquiry form right (preset help topic); business valuations hub and location pages. */
  heroEnquiryForm?: boolean
}

function selectTestimonials(names: string[]): IndustryTestimonial[] {
  return names
    .map((name) => ALL_CLIENT_TESTIMONIALS.find((testimonial) => testimonial.name === name))
    .filter((testimonial): testimonial is IndustryTestimonial => Boolean(testimonial))
}

export const SERVICE_DETAILS: Record<string, ServiceDetail> = {
  "growth-and-strategy-consulting": {
    slug: "growth-and-strategy-consulting",
    pageTitle: "Growth & Strategy Consulting",
    code: "Strategy",
    heroTitle: "Growth & Strategy Consulting",
    heroSubtitle: "Evolve your business model with clear fundamentals for revenue, profitability and cash flow.",
    price: null,
    imageSrc: "/home/building-construction-hero.webp",
    imageAlt: "Business consultants collaborating on strategy",
    description: [
      "William Advisory Group helps owner-operated and growing businesses clarify where they are today, where they want to be, and the practical steps to get there.",
      "We focus on the fundamentals: positioning, offer, pricing, capacity, and the operating rhythm that turns strategy into repeatable results.",
      "Engagements are tailored - whether you need a focused sprint, a growth roadmap, or ongoing strategic partnership alongside your leadership team.",
    ],
    whyChoose: {
      heading: "Why Choose William Advisory",
      cards: [
        { icon: CurrencyDollarIcon, title: "Strategic Business Optimisation" },
        { icon: FlagIcon, title: "Expert Guidance in Mergers & Acquisitions" },
        { icon: AdjustmentsHorizontalIcon, title: "Streamlined Process Optimisation" },
        { icon: ClockIcon, title: "Sales Strategy Enhancement" },
        { icon: BanknotesIcon, title: "Profit Maximisation Solutions" },
        { icon: ChartBarIcon, title: "Clear Metrics & Accountability" },
      ],
    },
    coreOfferingsHeading: "Our Growth Services",
    coreOfferings: [
      {
        title: "Complex Financial Models & Capital Raisings",
        body: "Preparing financial forecasts and analyses to support capital raises, acquisitions, organic growth, divestments, budgeting, capital allocation and valuation decisions.",
      },
      {
        title: "Process Optimisation",
        body: "Creating recommendations and procedures to reposition your company, correct operational issues in core workflows, and streamline the business for efficient, sustainable growth.",
      },
      {
        title: "Profit Maximisation",
        body: "Providing strategic support and advice to help your business make decisions that increase profitability while strengthening long-term performance.",
      },
      {
        title: "Pricing Strategy",
        body: "Developing pricing strategies around objectives, tactics, value proposition, market dynamics and cost analysis so you can stay competitive while maximising margin.",
      },
      {
        title: "360 Reviews of High-Cost Areas",
        body: "Reviewing the parts of the business where cost pressure is highest so you can improve performance, remove waste, and keep driving profitability.",
      },
      {
        title: "Mergers, Acquisitions & Exits",
        body: "Supporting sell-side and buy-side decisions by assessing opportunities, value, leverage, risks, deal terms, financing options and strategic consequences.",
      },
      {
        title: "Negotiation & Mediation Strategic Planning",
        body: "Providing comprehensive advice around negotiation strategy and alternative dispute resolution processes where commercial outcomes need careful planning.",
      },
    ],
    cta: {
      heading: "Ready to Sharpen Growth and Strategy?",
      body: "Book a free consultation to map your priorities, constraints, and what practical support from our consultants could look like for your next stage.",
      imageSrc: "/jake-with-client.webp",
      imageAlt: "William Advisory Group consultant with a growth and strategy client",
      buttonLabel: "Request a quote",
      buttonHref: "/free-consultation",
    },
    testimonials: {
      heading: "Trusted by Multi-Million Dollar Australian Companies",
      items: ALL_CLIENT_TESTIMONIALS,
    },
  },
  "outsourced-cfo": {
    slug: "outsourced-cfo",
    pageTitle: "Outsourced CFO",
    code: "CFO",
    heroTitle: "Expert Outsourced CFOs and Business Consultants",
    heroSubtitle:
      "We work hand-in-hand with you to identify areas of opportunity and formulate strategies to take your business from where it is now, to where you know it can be, at a fraction of the cost of a full-time CFO.",
    price: null,
    imageSrc: "/home/hospitality-hero.webp",
    imageAlt: "Financial planning and analysis for business",
    description: [
      "Our outsourced CFO service gives you disciplined financial management: forecasting, budgeting, cash flow visibility, and board-ready reporting.",
      "We work alongside founders and management to interpret the numbers, stress-test plans, and highlight risks early.",
      "Ideal when you are scaling, preparing for investment, restructuring, or simply need a steady financial hand on the wheel.",
    ],
    whyChoose: {
      heading: "Why Choose William Advisory",
      cards: [
        { icon: CurrencyDollarIcon, title: "Fraction of the Cost of a Traditional CFO" },
        { icon: FlagIcon, title: "Be Held Accountable to Your Financial Goals" },
        { icon: BanknotesIcon, title: "Improve Your Bottom Line and Drive Revenue" },
        { icon: AdjustmentsHorizontalIcon, title: "Increase Operational Efficiency" },
        { icon: ClipboardDocumentListIcon, title: "Tailored Services to Your Business Needs" },
        { icon: ShieldCheckIcon, title: "Stronger Governance & Controls" },
      ],
    },
    coreOfferingsHeading: "Core Offerings",
    coreOfferings: [
      {
        title: "Forecasting & Scenario Planning",
        body: "Rolling forecasts, budgets and scenario models that help you make confident decisions with a clearer view of cash, margin and timing.",
      },
      {
        title: "Management Reporting & KPI Packs",
        body: "Board-ready and leadership-ready reporting that turns financial data into usable performance visibility and accountability.",
      },
      {
        title: "Cash Flow Improvement",
        body: "Working capital discipline, cash timing visibility and financial controls designed to strengthen liquidity and reduce surprises.",
      },
      {
        title: "Strategic Financial Leadership",
        body: "Hands-on guidance on planning, investment, pricing, cost control and commercial trade-offs, without the cost of a full-time CFO.",
      },
      {
        title: "Implementation Support",
        body: "We stay close to execution and help your team follow through on the reporting rhythms and actions that matter, rather than disappearing after the plan is agreed.",
      },
    ],
    cta: {
      heading: "Need a Steadier Financial Cockpit?",
      body: "Schedule a free consultation to discuss forecasting, reporting, cash flow, and how outsourced CFO input could support your leadership team.",
      imageSrc: "/jake-with-client.webp",
      imageAlt: "William Advisory Group consultant with an outsourced CFO client",
      buttonLabel: "Request a quote",
      buttonHref: "/free-consultation",
    },
    testimonials: {
      heading: "Trusted by Multi-Million Dollar Australian Companies",
      items: ALL_CLIENT_TESTIMONIALS,
    },
  },
  "business-valuations": {
    slug: "business-valuations",
    pageTitle: "Business Valuations Australia",
    breadcrumbCurrentLabel: "Business Valuations",
    code: "Valuations",
    heroEnquiryForm: true,
    heroTitle: "Independent Business Valuations Australia",
    heroSubtitle:
      "CA-qualified specialists, defensible assumptions and plain-English conclusions—trusted for transactions, disputes, planning and governance.",
    heroStats: [
      { value: "500+", label: "Valuations" },
      { value: "20+ Years", label: "Experience" },
      { value: "CA ANZ", label: "Accredited" },
    ],
    heroLogos: [
      { src: "/ca-business-valuation-specialist.jpg", alt: "CA Business Valuation Specialist" },
      {
        src: "/caanz-logo-horizontal-full-rgb.png",
        alt: "Chartered Accountants Australia and New Zealand",
        lightBackdrop: true,
      },
    ],
    trustMarquee: {
      heading: "Trusted by Leading Australian Businesses",
      logos: [
        { src: "/clients/professional-services/png-image.png", alt: "Latitude Accountants" },
        { src: "/clients/business-valuations/ppa-logo-tagline.png", alt: "PPA" },
        { src: "/clients/professional-services/png-image-2.png", alt: "Barrack Broking" },
        {
          src: "/clients/business-valuations/partner-logo-0x0.png",
          alt: "Australian business client",
        },
        {
          src: "/clients/professional-services/francom-group-australia-logo.jpg",
          alt: "Francom Group Australia",
        },
      ],
    },
    afterMarqueeAlternatingSections: [
      {
        heading: "Accurate & Reliable Business Valuation Reports Australia",
        paragraphs: [
          "Our valuation reports are prepared by Chartered Accountants with specialist business valuation credentials, applying approaches that fit your facts and stand up to review from buyers, auditors and advisers.",
          "We combine financial rigour with sound commercial judgement, so you receive a balanced, explainable view of value, not a single opaque figure without context.",
        ],
        imageSrc: "/jake-with-client.webp",
        imageAlt: "William Advisory Group valuation advisor with a client",
      },
      {
        heading: "Independent Advice You Can Rely On",
        paragraphs: [
          "Whether you're negotiating a transaction, managing a shareholder exit, or supporting governance, litigation or family law processes, independence and clear documentation matter.",
          "We agree scope upfront, set out assumptions transparently, and explain conclusions in plain English, so your accountants, lawyers and directors can rely on the work with confidence.",
        ],
        imageSrc: "/jake-shaking-hands-with-client.webp",
        imageAlt: "Jake Elliott with a client",
      },
    ],
    price: null,
    imageSrc: SITE_DEFAULT_OG_IMAGE,
    imageAlt: "William Advisory Group business consulting",
    openGraphImageSrc: "/jake-with-client.webp",
    description: [
      "William Advisory Group prepares independent business valuations for Australian owner-operated and mid-market companies, from single-site operators to multi-location groups.",
      "We combine specialist CA ANZ expertise with practical commercial judgement: income, market and asset-based methods where appropriate, documented assumptions, and clear communication for directors, shareholders and external advisers.",
      "Engagements are structured around how Australian businesses are actually bought, funded and regulated, including common uses such as transactions, shareholder exits, family law, employee equity plans and management reporting support.",
    ],
    locationLinksByState: getBusinessValuationsHubLinksGroupedByState(),
    locationLinksByStateHeading: "Providing Business Valuations across all of Australia",
    whyChoose: {
      heading: "Why Choose William Advisory",
      cards: [
        { icon: ClipboardDocumentListIcon, title: "Fully Qualified & Experienced" },
        { icon: FlagIcon, title: "Client-Centric Approach" },
        { icon: AdjustmentsHorizontalIcon, title: "Industry-Specific Insights" },
        { icon: ClockIcon, title: "Independent Analysis" },
        { icon: BanknotesIcon, title: "Transparent Pricing" },
        { icon: DocumentTextIcon, title: "Written Reports You Can Rely On" },
      ],
    },
    faqs: {
      heading: "Frequently Asked Business Valuation Questions",
      items: [
        {
          question: "How Do You Determine the Value of Your Business?",
          paragraphs: [
            "The value of a business is determined by analysing financial performance, market conditions, assets and liabilities, and sustainable earning potential in an Australian context. We apply market-based, income-based and asset-based approaches where appropriate, cross-checking results so conclusions are balanced and explainable.",
          ],
        },
        {
          question: "How Long Does the Business Valuation Process Take?",
          paragraphs: [
            "The duration of the business valuation process varies depending on the complexity of the business and the availability of necessary information. Typically, it can take anywhere from a few days to several weeks. Our goal is to provide a thorough and accurate valuation in a timely manner without compromising on quality.",
          ],
        },
        {
          question: "What Information Do I Need to Provide for a Business Valuation?",
          paragraphs: [
            "To conduct a business valuation, we require detailed financial statements, information about business operations, market competition, organisational structure, and any other relevant data that can impact the business's value.",
            "Pulling records together often takes one to four weeks depending on your accounting setup and how quickly your team can respond to follow-up questions.",
            "A complete list of required documents will be provided during our initial consultation.",
          ],
        },
        {
          question: "Do You Work With Australian Businesses in Every State?",
          paragraphs: [
            "Yes. We support companies in every state and territory and routinely run engagements remotely using structured information requests, interviews and workshops. Where a site visit or deeper operational context helps, we coordinate that as part of the scope.",
          ],
        },
        {
          question: "What Can I Use a Valuation For?",
          paragraphs: [
            "We provide a complete range of valuation services designed for different needs, including but not limited to:",
          ],
          listItems: [
            "Business Transactions",
            "Family Law & Divorce",
            "Partner Disputes & Commercial Litigation",
            "Employee Share Option Plans",
            "Share Exchange and Rollovers",
            "Shareholder & Management Buyouts",
            "Financial Reporting",
          ],
        },
      ],
    },
    cta: {
      heading: "Talk to a CA Business Valuation Specialist",
      body: "Book a free consultation to describe your context (sale, buy-out, dispute, planning or reporting), what records you have, and how we scope independent valuation work.",
      imageSrc: "/jake-sitting-at-desk.webp",
      imageAlt: "Jake Elliott at work advising a business valuation client",
      buttonLabel: "Request a quote",
      buttonHref: "/free-consultation",
    },
    testimonials: {
      heading: "Trusted by Multi-Million Dollar Australian Companies",
      items: ALL_CLIENT_TESTIMONIALS,
    },
  },
  "turnaround-management": {
    slug: "turnaround-management",
    pageTitle: "Turnaround Management",
    code: "Turnaround",
    heroTitle: "Turnaround Management",
    heroSubtitle: "Stabilise performance, fix the root causes, and rebuild a sustainable path forward.",
    price: null,
    imageSrc: "/home/manufacturing-hero.webp",
    imageAlt: "Business turnaround planning",
    description: [
      "When performance slips, our advisors help you see the business objectively: liquidity, cost base, revenue quality, and operational bottlenecks.",
      "We prioritise quick stabilisation, then structured remediation - working with leadership on plans stakeholders can support.",
      "The goal is not just survival but a stronger operating model and clearer accountability.",
    ],
    whyChoose: {
      heading: "Why Choose William Advisory",
      cards: [
        { icon: ClockIcon, title: "Rapid Problem Isolation" },
        { icon: AdjustmentsHorizontalIcon, title: "Tailored Recovery Strategies" },
        { icon: ClipboardDocumentListIcon, title: "Expert Strategic Planning" },
        { icon: FlagIcon, title: "Smooth Implementation Guidance" },
        { icon: BanknotesIcon, title: "Sustainable Return to Profitability" },
        { icon: BoltIcon, title: "Decisive Action Under Pressure" },
      ],
    },
    coreOfferingsHeading: "Our Process",
    coreOfferings: [
      {
        title: "1. Analyse",
        body: "We gather information, identify the major issues, assess the severity of the situation, and build a clear picture of the business’s strengths and weaknesses.",
      },
      {
        title: "2. Plan",
        body: "We develop a strategic recovery plan with specific goals and actions across financial, marketing and operational priorities to restore confidence and direction.",
      },
      {
        title: "3. Implement",
        body: "Once the plan is agreed, we help facilitate implementation with a focus on positive cash flow, change management and practical follow-through.",
      },
      {
        title: "4. Return to BAU",
        body: "Beyond stopping the decline, we work to return the business to a position where it delivers acceptable performance for owners and stakeholders.",
      },
    ],
    cta: {
      heading: "Get Help to Stabilise and Recover",
      body: "Book a free consultation for a confidential discussion of liquidity, performance pressure, and practical turnaround options tailored to your situation.",
      imageSrc: "/jake-with-client.webp",
      imageAlt: "William Advisory Group consultant with a turnaround management client",
      buttonLabel: "Request a quote",
      buttonHref: "/free-consultation",
    },
    testimonials: {
      heading: "Trusted by Multi-Million Dollar Australian Companies",
      items: ALL_CLIENT_TESTIMONIALS,
    },
  },
}

export function getServiceDetailBySlug(slug: string): ServiceDetail | null {
  return SERVICE_DETAILS[slug] ?? null
}

export function getAllServiceSlugs(): string[] {
  return Object.keys(SERVICE_DETAILS).sort()
}
