import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ServiceDetailPage } from "@/components/service-detail-page"
import { getBusinessValuationOgTitleForLocationSlug } from "@/lib/business-valuation-data"
import {
  buildBusinessValuationLocationService,
  getAllBusinessValuationLocationSlugs,
} from "@/lib/business-valuation-locations"
import { buildPageMetadata, clampMetaDescription, SITE_DEFAULT_OG_IMAGE } from "@/lib/seo"

type Props = {
  params: Promise<{ location: string }>
}

export function generateStaticParams() {
  return getAllBusinessValuationLocationSlugs().map((location) => ({ location }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { location } = await params
  const service = buildBusinessValuationLocationService(location)

  if (!service) {
    return buildPageMetadata({
      title: "Business valuations",
      description: "Independent business valuation services from William Advisory Group.",
      path: "/business-valuations",
      socialTitle: getBusinessValuationOgTitleForLocationSlug(location),
    })
  }

  const rawDescription = service.description[0] ?? service.heroSubtitle

  return buildPageMetadata({
    title: service.pageTitle,
    description: clampMetaDescription(rawDescription),
    path: `/business-valuations/${location}`,
    image: service.openGraphImageSrc ?? service.imageSrc ?? SITE_DEFAULT_OG_IMAGE,
    socialTitle: getBusinessValuationOgTitleForLocationSlug(location),
  })
}

export default async function BusinessValuationLocationPage({ params }: Props) {
  const { location } = await params
  const service = buildBusinessValuationLocationService(location)
  if (!service) notFound()

  return <ServiceDetailPage service={service} />
}
