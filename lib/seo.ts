import type { Metadata } from "next"

export const SITE = "https://www.williamadvisorygroup.com"
export const SITE_NAME = "William Advisory Group"

/** Google reviews (search + reviews panel). */
export const SITE_GOOGLE_REVIEWS_URL =
  "https://www.google.com/search?q=william+advisory+group&oq=william+ad&aqs=chrome.0.69i59j69i60l5.1855j0j7&sourceid=chrome&ie=UTF-8#lrd=0x6b12ae3696be7fc1:0xacee392f8fb5d216,1,,,"

/** Default Open Graph / social preview & fallback hero imagery sitewide (William Advisory homepage hero) */
export const SITE_DEFAULT_OG_IMAGE = "/home/hero.webp"

/** Google typically truncates around this length; keep industry meta at or below this. */
export const META_DESCRIPTION_MAX_LENGTH = 160

/** Trims and hard-caps meta description length (never exceeds `max`). */
export function clampMetaDescription(text: string, max = META_DESCRIPTION_MAX_LENGTH): string {
  const t = text.trim()
  if (t.length <= max) return t
  return t.slice(0, max).replace(/\s+\S*$/, "").trimEnd()
}

type BuildPageMetadataInput = {
  title: string
  description: string
  path: string
  image?: string
  /** When set, used for Open Graph and Twitter titles instead of `${title} | ${SITE_NAME}`. */
  socialTitle?: string
}

export function buildPageMetadata({
  title,
  description,
  path,
  image = SITE_DEFAULT_OG_IMAGE,
  socialTitle,
}: BuildPageMetadataInput): Metadata {
  const url = `${SITE}${path}`
  const brandedTitle = `${title} | ${SITE_NAME}`
  const ogTitle = socialTitle ?? brandedTitle

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: ogTitle,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_AU",
      type: "website",
      images: [
        {
          url: image,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [image],
    },
  }
}
