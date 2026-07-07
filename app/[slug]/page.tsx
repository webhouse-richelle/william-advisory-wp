import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ServiceDetailPage } from "@/components/service-detail-page"
import { BUSINESS_VALUATION_OG_TITLE_HUB } from "@/lib/business-valuation-data"
import { getAllServiceSlugs, getServiceDetailBySlug } from "@/lib/service-details"
import { buildPageMetadata, SITE_DEFAULT_OG_IMAGE } from "@/lib/seo"

type Props = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const service = getServiceDetailBySlug(slug)

  if (!service) {
    return buildPageMetadata({
      title: "Service",
      description: "Business advisory services from William Advisory Group.",
      path: "/services",
    })
  }

  return buildPageMetadata({
    title: service.pageTitle,
    description: service.description[0] ?? service.heroSubtitle,
    path: `/${service.slug}`,
    image: service.openGraphImageSrc ?? service.imageSrc ?? SITE_DEFAULT_OG_IMAGE,
    socialTitle: service.slug === "business-valuations" ? BUSINESS_VALUATION_OG_TITLE_HUB : undefined,
  })
}

export default async function ServiceDetailBySlugPage({ params }: Props) {
  const { slug } = await params
  const service = getServiceDetailBySlug(slug)
  if (!service) notFound()

  return <ServiceDetailPage service={service} />
}
