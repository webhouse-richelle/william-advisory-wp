import type { CourseOfferingAccordionItem } from "@/components/course-offerings-accordion"

/** Same cards as the home “Expert consulting services” grid - reuse on `/services`. */
export const homeServiceGridItems: CourseOfferingAccordionItem[] = [
  {
    code: "Strategy",
    title: "Growth & Strategy Consulting",
    href: "/growth-and-strategy-consulting",
    imageSrc: "/home/building-construction-hero.webp",
    content: [
      "Clarify priorities, model scenarios, and align your leadership team around profitable growth.",
      "We combine commercial judgement with financial discipline so initiatives are funded, sequenced and measurable.",
    ],
  },
  {
    code: "CFO",
    title: "Outsourced CFO",
    href: "/outsourced-cfo",
    imageSrc: "/home/hospitality-hero.webp",
    content: [
      "Forecasting, budgeting, management reporting and cash flow visibility - without a full-time executive cost.",
      "Ideal when you are scaling, restructuring, or need board-ready numbers your team can trust.",
    ],
  },
  {
    code: "Valuations",
    title: "Business Valuations",
    href: "/business-valuations",
    imageSrc: "/home/professional-services-hero.webp",
    content: [
      "Independent valuation reports for transactions, planning, shareholder matters and governance.",
      "Clear assumptions, transparent methodology, and conclusions you can explain to stakeholders.",
    ],
  },
  {
    code: "Turnaround",
    title: "Turnaround Management",
    href: "/turnaround-management",
    imageSrc: "/home/manufacturing-hero.webp",
    content: [
      "Stabilise liquidity, reduce complexity, and rebuild a sustainable operating model.",
      "Hands-on support with reporting rhythms so directors and owners stay ahead of the curve.",
    ],
  },
]
