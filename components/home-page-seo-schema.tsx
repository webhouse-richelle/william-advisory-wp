import { homeFaqItemsForSchema } from "@/lib/home-faq"
import { SITE, SITE_NAME } from "@/lib/seo"

export function HomePageSeoSchema() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeFaqItemsForSchema().map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  }

  const org = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE_NAME,
    url: SITE,
    telephone: "+61296607061",
    areaServed: { "@type": "Country", name: "Australia" },
    description:
      "Business consulting, outsourced CFO, business valuations and turnaround advisory for Australian businesses.",
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
    </>
  )
}
