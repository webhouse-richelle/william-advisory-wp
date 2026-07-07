export type HomeFaqItem = {
  id: string
  q: string
  paragraphs: string[]
}

export const homeFaqItems: HomeFaqItem[] = [
  {
    id: "what-we-do",
    q: "What exactly does William Advisory Group do?",
    paragraphs: [
      "We're a team of business consultants and CFOs who help established, owner-operated businesses run smoother, grow strategically, generate more revenue, and increase profitability. Our work spans growth and strategy consulting, outsourced CFO services, business valuations, and turnaround management tailored to your specific business and the challenges it's facing.",
    ],
  },
  {
    id: "who-we-work-with",
    q: "Who do you typically work with?",
    paragraphs: [
      "We specialise in owner-operated businesses across Australia. Our clients are generally established operators who've built something substantial and are now focused on scaling profitably, tightening operations, or preparing for their next chapter. We work across building and construction, hospitality, professional services, manufacturing, and retail, and our consultants bring deep industry-specific knowledge to each engagement.",
    ],
  },
  {
    id: "cfo-vs-accountant",
    q: "How is an Outsourced CFO different from hiring an accountant?",
    paragraphs: [
      "An accountant looks backwards: they make sure your books are in order and your compliance is handled. An Outsourced CFO works alongside you looking forward. We give you strategic business advice, build planning and forecasting frameworks, identify ways to generate more revenue, improve processes, and eliminate inefficiencies. It's the difference between reporting on the past and actively shaping the future of your business.",
    ],
  },
  {
    id: "profitable-why-consultant",
    q: "My business is profitable. Why would I need a consultant?",
    paragraphs: [
      "Most of the businesses we work with are already profitable. The question is not only whether you are making money, but whether you are leaving money on the table, and whether your business is structured to keep growing without breaking. We help owners move from operating reactively to operating strategically, with proper forecasting, budgeting, cash flow analysis, and business models built to scale.",
    ],
  },
  {
    id: "growth-strategy-engagement",
    q: "What does a Growth & Strategy engagement actually look like?",
    paragraphs: [
      "We start by understanding your business, its fundamentals, and the specific challenges it's facing. From there, we build a tailored plan focused on the levers that matter most: revenue, profitability, and cashflow. Engagements are practical and outcomes-driven, with a clear focus on evolving your business model so you're not just growing, but growing profitably.",
    ],
  },
  {
    id: "when-valuation",
    q: "When should I get a business valuation?",
    paragraphs: [
      "Valuations aren't just for when you're selling. Owners commonly need them for succession planning, ESOPs (employee share ownership plans), partner buy-ins or buy-outs, restructuring, divorce or estate matters, and internal benchmarking. We provide expert valuation reports at a competitive price, using sound commercial judgement regardless of the reason you need one.",
    ],
  },
  {
    id: "business-struggling",
    q: "What if my business is struggling right now?",
    paragraphs: [
      "Our turnaround management service is built for exactly this. Our advisors examine your problems objectively, isolate the key areas of concern, and implement a plan to return the business to health. It's not about finger-pointing: it's about getting clarity on what's actually driving the issues and moving decisively to fix them.",
    ],
  },
  {
    id: "how-engagements-start",
    q: "How do engagements start, and is there any commitment up front?",
    paragraphs: [
      "We offer a free initial consultation so we can understand your business, your goals, and where you're feeling stuck. There's no commitment: it's simply a conversation to work out whether we're the right fit and where we'd add the most value. From there, we scope an engagement that's specific to what your business actually needs.",
    ],
  },
]

export function homeFaqItemsForSchema(): { question: string; answer: string }[] {
  return homeFaqItems.map((item) => ({
    question: item.q,
    answer: item.paragraphs.join(" "),
  }))
}
