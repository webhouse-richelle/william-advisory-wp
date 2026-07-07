import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { IndustryLandingPage } from "@/components/industry-landing-page"
import { getIndustryLandingByRouteSlug } from "@/lib/industry-landing"
import { getAllIndustries, getIndustryByRouteSlug, getIndustryPagePath } from "@/lib/industries"
import { buildPageMetadata, clampMetaDescription } from "@/lib/seo"

type IndustrySlugPageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getAllIndustries().map((industry) => ({
    slug: industry.slug,
  }))
}

export async function generateMetadata({ params }: IndustrySlugPageProps): Promise<Metadata> {
  const { slug } = await params
  const landing = getIndustryLandingByRouteSlug(slug)
  const industry = getIndustryByRouteSlug(slug)

  if (!landing || !industry) {
    return { title: "Industry Not Found" }
  }

  const description = clampMetaDescription(industry.metaDescription)

  return buildPageMetadata({
    title: `${industry.label} Business Consultants`,
    description,
    path: getIndustryPagePath(industry.slug),
    image: landing.hero.backgroundImage,
  })
}

export default async function IndustryDetailPage({ params }: IndustrySlugPageProps) {
  const { slug } = await params

  const landing = getIndustryLandingByRouteSlug(slug)
  if (!landing) {
    notFound()
  }

  return <IndustryLandingPage config={landing} />
}
