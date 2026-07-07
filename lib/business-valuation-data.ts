export type BusinessValuationCity = {
  slug: string
  name: string
  region: string
}

export type BusinessValuationStatePage = {
  slug: string
  name: string
}

/**
 * Major Australian cities and centres with a dedicated valuation page.
 * Includes the next tier of high-population centres after the capitals (Sunshine Coast, Geelong, etc.).
 */
export const BUSINESS_VALUATION_CITIES: BusinessValuationCity[] = [
  { slug: "sydney", name: "Sydney", region: "New South Wales" },
  { slug: "melbourne", name: "Melbourne", region: "Victoria" },
  { slug: "brisbane", name: "Brisbane", region: "Queensland" },
  { slug: "perth", name: "Perth", region: "Western Australia" },
  { slug: "adelaide", name: "Adelaide", region: "South Australia" },
  { slug: "canberra", name: "Canberra", region: "Australian Capital Territory" },
  { slug: "gold-coast", name: "Gold Coast", region: "Queensland" },
  { slug: "newcastle", name: "Newcastle", region: "New South Wales" },
  { slug: "hobart", name: "Hobart", region: "Tasmania" },
  { slug: "darwin", name: "Darwin", region: "Northern Territory" },
  { slug: "sunshine-coast", name: "Sunshine Coast", region: "Queensland" },
  { slug: "wollongong", name: "Wollongong", region: "New South Wales" },
  { slug: "central-coast", name: "Central Coast", region: "New South Wales" },
  { slug: "coffs-harbour", name: "Coffs Harbour", region: "New South Wales" },
  { slug: "geelong", name: "Geelong", region: "Victoria" },
  { slug: "townsville", name: "Townsville", region: "Queensland" },
  { slug: "cairns", name: "Cairns", region: "Queensland" },
  { slug: "toowoomba", name: "Toowoomba", region: "Queensland" },
  { slug: "ballarat", name: "Ballarat", region: "Victoria" },
  { slug: "bendigo", name: "Bendigo", region: "Victoria" },
  { slug: "launceston", name: "Launceston", region: "Tasmania" },
  { slug: "mackay", name: "Mackay", region: "Queensland" },
]

/** One landing page per state or mainland territory (matches city `region` names). */
export const BUSINESS_VALUATION_STATE_PAGES: BusinessValuationStatePage[] = [
  { slug: "new-south-wales", name: "New South Wales" },
  { slug: "victoria", name: "Victoria" },
  { slug: "queensland", name: "Queensland" },
  { slug: "western-australia", name: "Western Australia" },
  { slug: "south-australia", name: "South Australia" },
  { slug: "tasmania", name: "Tasmania" },
  { slug: "northern-territory", name: "Northern Territory" },
  { slug: "australian-capital-territory", name: "Australian Capital Territory" },
]

/** Display order for the hub (grouped links section). */
const HUB_STATE_ORDER: string[] = [
  "New South Wales",
  "Victoria",
  "Queensland",
  "Western Australia",
  "South Australia",
  "Tasmania",
  "Northern Territory",
  "Australian Capital Territory",
]

export type BusinessValuationHubStateGroup = {
  state: string
  /** State/territory landing page (used as the column header link only). */
  stateHref: string
  /** City pages in this jurisdiction only (no duplicate state row). */
  cityLinks: { href: string; label: string }[]
}

function hrefForLocationSlug(slug: string): string {
  return `/business-valuations/${slug}`
}

/** State header links to the state page; list below is cities only. */
export function getBusinessValuationsHubLinksGroupedByState(): BusinessValuationHubStateGroup[] {
  const groups: BusinessValuationHubStateGroup[] = []

  for (const stateName of HUB_STATE_ORDER) {
    const statePage = BUSINESS_VALUATION_STATE_PAGES.find((s) => s.name === stateName)
    const citiesInState = BUSINESS_VALUATION_CITIES.filter((c) => c.region === stateName).sort((a, b) =>
      a.name.localeCompare(b.name)
    )

    if (!statePage) continue

    const cityLinks = citiesInState.map((city) => ({
      href: hrefForLocationSlug(city.slug),
      label: city.name,
    }))

    groups.push({
      state: stateName,
      stateHref: hrefForLocationSlug(statePage.slug),
      cityLinks,
    })
  }

  return groups
}

export function getAllBusinessValuationLocationSlugs(): string[] {
  return [
    ...BUSINESS_VALUATION_CITIES.map((c) => c.slug),
    ...BUSINESS_VALUATION_STATE_PAGES.map((s) => s.slug),
  ].sort()
}

export function getBusinessValuationCityBySlug(slug: string): BusinessValuationCity | null {
  return BUSINESS_VALUATION_CITIES.find((c) => c.slug === slug) ?? null
}

export function getBusinessValuationStatePageBySlug(slug: string): BusinessValuationStatePage | null {
  return BUSINESS_VALUATION_STATE_PAGES.find((s) => s.slug === slug) ?? null
}

/** Hub: Australia; city/state pages: place name from data (for OG / Twitter titles). */
export const BUSINESS_VALUATION_OG_TITLE_HUB = "Expert Business Valuations Australia"

export function getBusinessValuationOgTitleForLocationSlug(locationSlug: string): string {
  const city = getBusinessValuationCityBySlug(locationSlug)
  if (city) return `Expert Business Valuations ${city.name}`
  const state = getBusinessValuationStatePageBySlug(locationSlug)
  if (state) return `Expert Business Valuations ${state.name}`
  return BUSINESS_VALUATION_OG_TITLE_HUB
}
