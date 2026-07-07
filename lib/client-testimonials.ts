import type { IndustryTestimonial } from "@/lib/industries"

/**
 * Featured testimonials (legacy WP swiper / Elementor) with local logo assets under `/public/testimonials/`.
 * Re-exported from `@/lib/industries` as `ALL_CLIENT_TESTIMONIALS` for industry landing pages.
 */
export const SWIPER_FEATURED_TESTIMONIALS: IndustryTestimonial[] = [
  {
    quote:
      "Jake & William Advisory have been great to deal with, always professional, great communication and a wealth of knowledge. They helped our construction business grow, with peace of mind that we are on the right track through detailed forecasting, budgeting & cash flow analysis. Would recommend Jake & the team to anyone looking to develop & understand their business.",
    name: "Dylan Hoare",
    role: "Director",
    organisation: "Pinnacle Access Group",
    logoSrc: "/testimonials/pinnacle-access-group.jpg",
    logoAlt: "Pinnacle Access Group logo",
  },
  {
    quote:
      "I refer all my clients, friends and family to William Advisory Group. I never realised how much I needed their services until I hired them. I am extremely thankful to William Advisory, I doubt we could have achieved as much as we did without them.",
    name: "Sam Ebeid",
    role: "Director",
    organisation: "Director, EA & Associates",
    logoSrc: "/testimonials/ea-associates.jpeg",
    logoAlt: "EA & Associates logo",
  },
  {
    quote:
      "I often refer my business clients to William Advisory for business valuations and bespoke advisory solutions. Jake and the team have always been professional and responsive. Leaning on Jake's expertise has strengthened our client relationships.",
    name: "John Saade",
    role: "Principal",
    organisation: "Latitude Accountants",
    logoSrc: "/testimonials/latitude-accountants.png",
    logoAlt: "Latitude Accountants logo",
  },
  {
    quote:
      "William Advisory Group has provided SalesPond with both Financial & Strategic advice that has been invaluable to our success",
    name: "Bora Kender",
    role: "Founder",
    organisation: "Salespond",
    logoSrc: "/testimonials/salespond.png",
    logoAlt: "SalesPond logo",
  },
  {
    quote:
      "William Advisory helped us prepare the necessary valuation for our ESOP. The expertise was incredibly valuable and they communicated with us through the whole process.",
    name: "Farouk Ismail",
    role: "Client",
    organisation: "Pay Later Travel",
    logoSrc: "/testimonials/pay-later-travel.png",
    logoAlt: "Pay Later Travel logo",
  },
  {
    quote:
      "Teamwork divides the tasks and multiplies the success! Our best investment to date, Outsourced CFO by William Advisory",
    name: "Joshua Hardy",
    role: "Client",
    organisation: "Dijo Constructions",
    logoSrc: "/testimonials/dijo-constructions.png",
    logoAlt: "Dijo Constructions logo",
  },
  {
    quote:
      "Jake and his team have helped my company develop a strong strategic model and I have no doubt they will continue to add value to us in the future. I highly recommend Jake to anyone.",
    name: "Paul Dardagan",
    role: "Director",
    organisation: "Bounce Rehab",
    logoSrc: "/testimonials/bounce-rehab.png",
    logoAlt: "Bounce Rehab logo",
  },
  {
    quote:
      "William Advisory has provided our business with exceptional service, delivering outstanding results on any task for which engaged. WA genuinely go above and beyond to provide guidance and spearhead strategies where required.",
    name: "David Fenessy",
    role: "Client",
    organisation: "Bilt Beta Constructions",
    logoSrc: "/testimonials/bilt-beta.png",
    logoAlt: "Bilt Beta Constructions logo",
  },
  {
    quote:
      "William Advisory Group helped us reorganise and streamline our finance structure and processes. I would definitely recommend that other businesses utilise their outsource CFO services. They were honest and added real value to our bottom line.",
    name: "Dina Saad",
    role: "Director",
    organisation: "Six Degrees",
    logoSrc: "/testimonials/six-degrees.png",
    logoAlt: "Six Degrees logo",
  },
]

const ADDITIONAL_CLIENT_TESTIMONIALS: IndustryTestimonial[] = [
  {
    quote:
      "Jake and the William Advisory Team are an incredible asset to any business looking to grow. You will become more lean, profitable and focused on the important things needed to 10x. Highly recommend!",
    name: "George Amine",
    role: "Client",
    organisation: "Private client",
  },
  {
    quote:
      "I've been working with William Advisory Group the past 9 months. Within that time our business has doubled its revenue. They have a great network of resources which has led to greater business efficiency through CRM systems, quoting, scheduling, and payment solutions. I highly recommend any business that wants to maximise profits and improve business systems to reach out to the team.",
    name: "Matt Large",
    role: "Client",
    organisation: "Private client",
  },
  {
    quote:
      "Working with William Advisory has been a game changer for us, and pivotal to our growth and success. Their outsourced CFO service is affordable and results focussed. In a short time, they've improved our cash flow, assisted with re-negotiating contracts and capital raising. Highly recommended, thank you team!",
    name: "Yannick Darma",
    role: "Client",
    organisation: "Private client",
  },
  {
    quote:
      "William Advisory Group provided me with significant returns on my investment. Their satisfaction guarantee gave me comfort when first engaging them, but the benefits they promised were never in doubt. Will continue to use their Outsourced CFO services while I'm running a business!",
    name: "Jack Fonteyn",
    role: "Client",
    organisation: "Private client",
  },
  {
    quote:
      "William Advisory helped us prepare the necessary valuation for our ESOP. Their expertise was incredibly valuable and they communicated with us through the process.",
    name: "Charles Gow-Gates",
    role: "Client",
    organisation: "Private client",
  },
  {
    quote:
      "William Advisory were fantastic at helping me set goals, devise strategies to achieve them and execute them. I've found them to be extremely helpful and I would highly recommend them.",
    name: "Winston Lee",
    role: "Client",
    organisation: "Private client",
  },
  {
    quote:
      "One meeting with Jake added more value to my business than my accountant had in 4 years. Highly recommend!",
    name: "George Amine",
    role: "Client",
    organisation: "Private client",
  },
  {
    quote:
      "Excellent insights and advice, especially when it comes to growing sales and building out business strategy. Highly recommend.",
    name: "Jack",
    role: "Client",
    organisation: "Private client",
  },
  {
    quote:
      "The cashflow strategies and processes that William Advisory Group implemented gave my business almost immediate positive results.",
    name: "Paul B Li",
    role: "Client",
    organisation: "Private client",
  },
]

export const ALL_CLIENT_TESTIMONIALS: IndustryTestimonial[] = [
  ...SWIPER_FEATURED_TESTIMONIALS,
  ...ADDITIONAL_CLIENT_TESTIMONIALS,
]

/** First nine reviews (featured swiper set). */
export const HOME_PAGE_TESTIMONIALS = ALL_CLIENT_TESTIMONIALS.slice(0, 9)

/** Home page Embla carousel - same order as legacy WP swiper. */
export const HOME_TESTIMONIAL_SLIDER_ITEMS: IndustryTestimonial[] = SWIPER_FEATURED_TESTIMONIALS
