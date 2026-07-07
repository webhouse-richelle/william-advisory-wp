import {
  ChartBarSquareIcon,
  GlobeAsiaAustraliaIcon,
  TrophyIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline"
import type { ComponentType, SVGProps } from "react"

export type AboutPillarIcon = ComponentType<SVGProps<SVGSVGElement>>

export type AboutPillar = {
  icon: AboutPillarIcon
  title: string
  body: string
}

/** Shared with About “What Sets Us Apart” and industry “Why Choose” sections. */
export const ABOUT_US_PILLARS: AboutPillar[] = [
  {
    icon: GlobeAsiaAustraliaIcon,
    title: "Multi-Industry",
    body: "Well placed to provide support to companies operating in a variety of different industries.",
  },
  {
    icon: UserGroupIcon,
    title: "Trusted Advisors",
    body: "Our team is highly experienced, with a background in Finance and Chartered Accounting.",
  },
  {
    icon: ChartBarSquareIcon,
    title: "Realistic",
    body: "Tailored and actionable plans to improve profitability and drive business revenue.",
  },
  {
    icon: TrophyIcon,
    title: "Proven",
    body: "Our proven process is well-defined, results focused & most importantly, achievable.",
  },
]
