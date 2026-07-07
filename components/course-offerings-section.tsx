"use client"

import { HomeServicesGrid } from "@/components/home-services-grid"
import { homeServiceGridItems } from "@/lib/home-service-grid-items"

export function CourseOfferingsSection() {
  return (
    <HomeServicesGrid
      headingId="home-services-heading"
      title="Expert Consulting Services for Every Stage of Your Business Growth"
      description="We help all businesses across various industries maximise their potential."
      items={homeServiceGridItems}
      showViewAllLink={false}
    />
  )
}
