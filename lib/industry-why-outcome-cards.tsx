import {
  AdjustmentsHorizontalIcon,
  BanknotesIcon,
  ClipboardDocumentListIcon,
  ClockIcon,
  CurrencyDollarIcon,
  FlagIcon,
} from "@heroicons/react/24/outline"
import type { AboutPillarIcon } from "@/lib/about-pillars"

export type IndustryWhyOutcomeCard = {
  icon: AboutPillarIcon
  title: string
}

/** Six outcome tiles for industry “Why Choose” (same layout as About pillar cards). */
export const INDUSTRY_WHY_OUTCOME_CARDS: IndustryWhyOutcomeCard[] = [
  {
    icon: CurrencyDollarIcon,
    title: "Drive down costs and increase margin",
  },
  {
    icon: BanknotesIcon,
    title: "Quickly optimise your cashflow",
  },
  {
    icon: ClockIcon,
    title: "Improve labour efficiency and identify true hourly rates",
  },
  {
    icon: AdjustmentsHorizontalIcon,
    title: "Identify under-performing areas and streamline processes",
  },
  {
    icon: ClipboardDocumentListIcon,
    title: "Strategic financial & operational planning",
  },
  {
    icon: FlagIcon,
    title: "Prioritised initiatives with clear milestones and ownership",
  },
]
