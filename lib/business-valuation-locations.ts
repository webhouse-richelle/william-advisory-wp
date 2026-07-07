import type { ServiceDetail } from "@/lib/service-details"
import { SERVICE_DETAILS } from "@/lib/service-details"
import { getBusinessValuationCityBySlug, getBusinessValuationStatePageBySlug } from "@/lib/business-valuation-data"

export {
  getAllBusinessValuationLocationSlugs,
  getBusinessValuationsHubLinksGroupedByState,
} from "@/lib/business-valuation-data"

export type { BusinessValuationHubStateGroup } from "@/lib/business-valuation-data"

const NATIONAL_FAQ_QUESTION = "Do You Work With Australian Businesses in Every State?"

const ACCURATE_RELIABLE_HEADING = "Accurate & Reliable Business Valuation Reports"

/** Location pages: local heading + open the first paragraph with an “In {place}, …” lead. */
function localizedAfterMarqueeSections(
  baseSections: NonNullable<ServiceDetail["afterMarqueeAlternatingSections"]>,
  locationName: string,
) {
  return baseSections.map((block, index) => {
    if (index !== 0) return block
    const [p0, p1] = block.paragraphs
    const localizedFirst =
      p0.length > 0 ? `In ${locationName}, ${p0.replace(/^Our /, "our ")}` : p0
    return {
      ...block,
      heading: `${ACCURATE_RELIABLE_HEADING} ${locationName}`,
      paragraphs: [localizedFirst, p1] as [string, string],
    }
  })
}

/**
 * Builds a full service detail object for `/business-valuations/[location]`,
 * reusing the national valuations content with localised hero, intro and FAQs.
 */
export function buildBusinessValuationLocationService(locationSlug: string): ServiceDetail | null {
  const base = SERVICE_DETAILS["business-valuations"]
  if (!base?.faqs) return null

  const city = getBusinessValuationCityBySlug(locationSlug)
  if (city) {
    const baseFaqItems = base.faqs.items.filter((item) => item.question !== NATIONAL_FAQ_QUESTION)

    return {
      ...base,
      slug: `business-valuations-${locationSlug}`,
      heroEnquiryForm: true,
      pageTitle: `Business Valuations in ${city.name}`,
      heroTitle: `Independent Business Valuations ${city.name}`,
      heroSubtitle: `Expert valuation reports for businesses in ${city.name} and ${city.region}, prepared by CA Business Valuation Specialists with Australian market context. We support transaction, shareholder, dispute, estate planning and reporting needs.`,
      description: [
        `William Advisory Group supports owner-operated and mid-market businesses in ${city.name}. We understand how companies in ${city.region} are typically financed, transacted and benchmarked, and we align assumptions to what buyers, courts and regulators expect to see.`,
        `Our work is delivered with the same national standard of rigour: clear scope, documented methodology, transparent calculations, and plain-English explanations your accountants and lawyers can rely on.`,
      ],
      breadcrumbLeadingPages: undefined,
      breadcrumbCurrentLabel: `Business Valuations ${city.name}`,
      locationLinksByState: undefined,
      locationLinksByStateHeading: undefined,
      afterMarqueeAlternatingSections: base.afterMarqueeAlternatingSections
        ? localizedAfterMarqueeSections(base.afterMarqueeAlternatingSections, city.name)
        : undefined,
      faqs: {
        heading: base.faqs.heading,
        items: [
          {
            question: `Do You Work With Businesses Based in ${city.name}?`,
            paragraphs: [
              `Yes. We regularly prepare valuations for companies headquartered or operating in ${city.name}, and we structure engagements around your timeline, typically with remote collaboration plus on-site or in-person meetings when they add value.`,
            ],
          },
          ...baseFaqItems,
        ],
      },
    }
  }

  const state = getBusinessValuationStatePageBySlug(locationSlug)
  if (!state) return null

  const baseFaqItems = base.faqs.items.filter((item) => item.question !== NATIONAL_FAQ_QUESTION)

  return {
    ...base,
    slug: `business-valuations-${locationSlug}`,
    heroEnquiryForm: true,
    pageTitle: `Business Valuations in ${state.name}`,
    heroTitle: `Independent Business Valuations ${state.name}`,
    heroSubtitle: `Expert valuation reports for businesses in ${state.name}, prepared by CA Business Valuation Specialists with Australian market context. We support transaction, shareholder, dispute, estate planning and reporting needs.`,
    description: [
      `William Advisory Group works with owner-operated and mid-market businesses in ${state.name}. We calibrate valuation assumptions to local market conditions, industry mix and M&A expectations relevant to your state or territory.`,
      `Our work is delivered with the same national standard of rigour: clear scope, documented methodology, transparent calculations, and plain-English explanations your accountants and lawyers can rely on.`,
    ],
    breadcrumbLeadingPages: undefined,
    breadcrumbCurrentLabel: `Business Valuations ${state.name}`,
    locationLinksByState: undefined,
    locationLinksByStateHeading: undefined,
    afterMarqueeAlternatingSections: base.afterMarqueeAlternatingSections
      ? localizedAfterMarqueeSections(base.afterMarqueeAlternatingSections, state.name)
      : undefined,
    faqs: {
      heading: base.faqs.heading,
      items: [
        {
          question: `Do You Work With Businesses in ${state.name}?`,
          paragraphs: [
            `Yes. We regularly prepare valuations for companies based in ${state.name}, including metro and regional operations, and we structure engagements around your timeline, typically with remote collaboration plus meetings in person when they add value.`,
          ],
        },
        ...baseFaqItems,
      ],
    },
  }
}
