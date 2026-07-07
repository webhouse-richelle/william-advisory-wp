import {
  ArrowPathIcon,
  BanknotesIcon,
  BuildingOffice2Icon,
  BuildingStorefrontIcon,
  ChartBarSquareIcon,
  ClipboardDocumentListIcon,
  CubeIcon,
  GlobeAsiaAustraliaIcon,
  ScaleIcon,
  ShoppingCartIcon,
  UserGroupIcon,
  WrenchScrewdriverIcon,
} from "@heroicons/react/24/outline"
import type { ComponentType, SVGProps } from "react"

export type IndustryHeroPillar = {
  icon: ComponentType<SVGProps<SVGSVGElement>>
  headline: string
  body: string
}

const DEFAULT_PILLARS: IndustryHeroPillar[] = [
  {
    icon: ChartBarSquareIcon,
    headline: "Strategy & CFO",
    body: "Forecasting, profitability and financial leadership, without corporate overhead.",
  },
  {
    icon: BuildingOffice2Icon,
    headline: "Built for SMEs",
    body: "Practical guidance for owner operators in growth, transition, or recovery.",
  },
  {
    icon: GlobeAsiaAustraliaIcon,
    headline: "Australia-wide",
    body: "On site and remote support wherever you operate.",
  },
]

const BY_SLUG: Record<string, IndustryHeroPillar[]> = {
  "building-and-construction": [
    {
      icon: ChartBarSquareIcon,
      headline: "Job costing & WIP",
      body: "Margins across jobs, subcontractors and work in progress with numbers your team and financiers can stand behind.",
    },
    {
      icon: BanknotesIcon,
      headline: "Cash you can time",
      body: "Debtor, creditor and forecast rhythms so liquidity stays ahead of pipeline swings and contract milestones.",
    },
    {
      icon: BuildingOffice2Icon,
      headline: "Scale the back office",
      body: "Forecasting and controls that keep pace as tender volume, headcount and delivery complexity grow.",
    },
  ],
  hospitality: [
    {
      icon: ChartBarSquareIcon,
      headline: "Margin that holds",
      body: "Food, labour and menu levers tied to trading calendars so you adjust before margin slips week to week.",
    },
    {
      icon: UserGroupIcon,
      headline: "One venue to portfolio",
      body: "Consolidated reporting, benchmarks and accountability from a single room through to a multi site group.",
    },
    {
      icon: GlobeAsiaAustraliaIcon,
      headline: "Australia-wide",
      body: "On site and remote advisory for operators wherever venues, dark kitchens or regional estates sit.",
    },
  ],
  "professional-services": [
    {
      icon: ScaleIcon,
      headline: "Partner economics",
      body: "Utilisation, pricing and client concentration modelled so drawings and talent plans stay sustainable.",
    },
    {
      icon: ClipboardDocumentListIcon,
      headline: "Governance & valuations",
      body: "Partner entry, exit and equity events supported with independent, board ready documentation and assumptions.",
    },
    {
      icon: ChartBarSquareIcon,
      headline: "Change you can fund",
      body: "Investment cases for delivery, systems and culture that partners can defend with clear payback and risk.",
    },
  ],
  manufacturing: [
    {
      icon: CubeIcon,
      headline: "Inventory & working capital",
      body: "Stock, supplier terms and lead times mapped so cash is not trapped by demand spikes or slow movers.",
    },
    {
      icon: WrenchScrewdriverIcon,
      headline: "Plant and capex clarity",
      body: "Maintenance and capital decisions with payback, uptime and margin trade offs your operations team can use.",
    },
    {
      icon: ArrowPathIcon,
      headline: "Demand and capacity",
      body: "Volume and mix plans that flex with customers without breaking fulfilment promises or your cost base.",
    },
  ],
  retail: [
    {
      icon: ShoppingCartIcon,
      headline: "Omnichannel margin",
      body: "Channel mix, promotions and stock decisions grounded in contribution, not spreadsheets that lag the floor.",
    },
    {
      icon: BuildingStorefrontIcon,
      headline: "Stores and fulfilment",
      body: "Rosters, picking costs and delivery promises aligned with what customers expect in store and online.",
    },
    {
      icon: BanknotesIcon,
      headline: "Growth you can fund",
      body: "Expansion tied to inventory risk, cash and capacity so new doors and eCommerce scale stay bankable.",
    },
  ],
}

export function getIndustryHeroPillars(slug: string): IndustryHeroPillar[] {
  return BY_SLUG[slug] ?? DEFAULT_PILLARS
}
