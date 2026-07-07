import { buildIndustryLandingFromPage } from "@/lib/industry-landing-build"
import type { IndustryLandingConfig } from "@/lib/industry-landing-types"
import { getIndustryByRouteSlug, getIndustryBySlug } from "@/lib/industries"

export function getIndustryLandingByRouteSlug(routeSlug: string): IndustryLandingConfig | null {
  const industry = getIndustryByRouteSlug(routeSlug)
  if (!industry) return null
  return buildIndustryLandingFromPage(industry)
}

export function getIndustryLandingBySlug(slug: string): IndustryLandingConfig | null {
  const industry = getIndustryBySlug(slug)
  if (!industry) return null
  return buildIndustryLandingFromPage(industry)
}
