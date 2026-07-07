import "server-only"

import fs from "node:fs"
import path from "node:path"
import type { ComponentType } from "react"

import bp_9_reasons_why_outsourcing_cfo_function_in_a_business_makes_sense, {
  metadata as meta_9_reasons_why_outsourcing_cfo_function_in_a_business_makes_sense,
} from "@/content/blog-posts/9-reasons-why-outsourcing-cfo-function-in-a-business-makes-sense.mdx"
import bp_australian_pricing_strategy, {
  metadata as meta_australian_pricing_strategy,
} from "@/content/blog-posts/australian-pricing-strategy.mdx"
import bp_business_continuity_planning_bcp_for_businesses_of_all_sizes, {
  metadata as meta_business_continuity_planning_bcp_for_businesses_of_all_sizes,
} from "@/content/blog-posts/business-continuity-planning-bcp-for-businesses-of-all-sizes.mdx"
import bp_cross_training_staff_why_its_a_wise_move_and_how_to_effectively_do_it, {
  metadata as meta_cross_training_staff_why_its_a_wise_move_and_how_to_effectively_do_it,
} from "@/content/blog-posts/cross-training-staff-why-its-a-wise-move-and-how-to-effectively-do-it.mdx"
import bp_five_reasons_why_you_need_consulting_for_your_business, {
  metadata as meta_five_reasons_why_you_need_consulting_for_your_business,
} from "@/content/blog-posts/five-reasons-why-you-need-consulting-for-your-business.mdx"
import bp_formalising_business_procedures_why_its_important, {
  metadata as meta_formalising_business_procedures_why_its_important,
} from "@/content/blog-posts/formalising-business-procedures-why-its-important.mdx"
import bp_getting_started_in_business_in_australia, {
  metadata as meta_getting_started_in_business_in_australia,
} from "@/content/blog-posts/getting-started-in-business-in-australia.mdx"
import bp_getting_your_business_ready_to_thrive_following_covid_19, {
  metadata as meta_getting_your_business_ready_to_thrive_following_covid_19,
} from "@/content/blog-posts/getting-your-business-ready-to-thrive-following-covid-19.mdx"
import bp_how_to_future_proof_your_construction_business, {
  metadata as meta_how_to_future_proof_your_construction_business,
} from "@/content/blog-posts/how-to-future-proof-your-construction-business.mdx"
import bp_how_to_standardise_your_business_processes, {
  metadata as meta_how_to_standardise_your_business_processes,
} from "@/content/blog-posts/how-to-standardise-your-business-processes.mdx"
import bp_how_to_succeed_at_winning_government_grants_and_tenders, {
  metadata as meta_how_to_succeed_at_winning_government_grants_and_tenders,
} from "@/content/blog-posts/how-to-succeed-at-winning-government-grants-and-tenders.mdx"
import bp_how_to_turn_a_toxic_work_environment_around, {
  metadata as meta_how_to_turn_a_toxic_work_environment_around,
} from "@/content/blog-posts/how-to-turn-a-toxic-work-environment-around.mdx"
import bp_managing_the_impact_of_coronavirus_on_your_business, {
  metadata as meta_managing_the_impact_of_coronavirus_on_your_business,
} from "@/content/blog-posts/managing-the-impact-of-coronavirus-on-your-business.mdx"
import bp_pricing_strategy_essentials, {
  metadata as meta_pricing_strategy_essentials,
} from "@/content/blog-posts/pricing-strategy-essentials.mdx"
import bp_the_importance_of_cfos_in_businesses_large_and_small, {
  metadata as meta_the_importance_of_cfos_in_businesses_large_and_small,
} from "@/content/blog-posts/the-importance-of-cfos-in-businesses-large-and-small.mdx"
import bp_the_meaning_benefits_and_process_of_business_health_check, {
  metadata as meta_the_meaning_benefits_and_process_of_business_health_check,
} from "@/content/blog-posts/the-meaning-benefits-and-process-of-business-health-check.mdx"
import bp_the_metrics_of_business_performance_management, {
  metadata as meta_the_metrics_of_business_performance_management,
} from "@/content/blog-posts/the-metrics-of-business-performance-management.mdx"
import bp_things_to_review_for_enhanced_business_performance, {
  metadata as meta_things_to_review_for_enhanced_business_performance,
} from "@/content/blog-posts/things-to-review-for-enhanced-business-performance.mdx"
import bp_use_these_5_smart_tips_to_choose_a_business_consultant, {
  metadata as meta_use_these_5_smart_tips_to_choose_a_business_consultant,
} from "@/content/blog-posts/use-these-5-smart-tips-to-choose-a-business-consultant.mdx"
import bp_what_does_an_accounting_consultant_do, {
  metadata as meta_what_does_an_accounting_consultant_do,
} from "@/content/blog-posts/what-does-an-accounting-consultant-do.mdx"
import bp_why_you_need_a_business_plan, {
  metadata as meta_why_you_need_a_business_plan,
} from "@/content/blog-posts/why-you-need-a-business-plan.mdx"
import { normalizeCategorySlugs } from "@/lib/blog-categories"

export type BlogTocItem = {
  title: string
}

export type BlogPost = {
  title: string
  slug: string
  excerpt: string
  publishedAt: string
  author: string
  /** URL segment for `/blog/author/[slug]` */
  authorSlug: string
  /** URL slugs for `/blog/category/[slug]` (from MDX `categories`) */
  categorySlugs: string[]
  mainImageUrl?: string
  mainImageAlt?: string
  Content: ComponentType
  toc: BlogTocItem[]
}

/** MDX `export const metadata` - may include `categories` (slug strings). */
export type BlogPostMdxMetadata = Omit<BlogPost, "Content" | "toc" | "categorySlugs"> & {
  categories?: string[]
}

type BlogPostModule = {
  Content: ComponentType
  metadata: BlogPostMdxMetadata
}

const BLOG_POST_DIRECTORY = path.join(process.cwd(), "content/blog-posts")

const BLOG_POST_FILES: Record<string, string> = {
  [meta_9_reasons_why_outsourcing_cfo_function_in_a_business_makes_sense.slug]:
    "9-reasons-why-outsourcing-cfo-function-in-a-business-makes-sense.mdx",
  [meta_australian_pricing_strategy.slug]: "australian-pricing-strategy.mdx",
  [meta_business_continuity_planning_bcp_for_businesses_of_all_sizes.slug]:
    "business-continuity-planning-bcp-for-businesses-of-all-sizes.mdx",
  [meta_cross_training_staff_why_its_a_wise_move_and_how_to_effectively_do_it.slug]:
    "cross-training-staff-why-its-a-wise-move-and-how-to-effectively-do-it.mdx",
  [meta_five_reasons_why_you_need_consulting_for_your_business.slug]:
    "five-reasons-why-you-need-consulting-for-your-business.mdx",
  [meta_formalising_business_procedures_why_its_important.slug]:
    "formalising-business-procedures-why-its-important.mdx",
  [meta_getting_started_in_business_in_australia.slug]: "getting-started-in-business-in-australia.mdx",
  [meta_getting_your_business_ready_to_thrive_following_covid_19.slug]:
    "getting-your-business-ready-to-thrive-following-covid-19.mdx",
  [meta_how_to_future_proof_your_construction_business.slug]:
    "how-to-future-proof-your-construction-business.mdx",
  [meta_how_to_standardise_your_business_processes.slug]:
    "how-to-standardise-your-business-processes.mdx",
  [meta_how_to_succeed_at_winning_government_grants_and_tenders.slug]:
    "how-to-succeed-at-winning-government-grants-and-tenders.mdx",
  [meta_how_to_turn_a_toxic_work_environment_around.slug]:
    "how-to-turn-a-toxic-work-environment-around.mdx",
  [meta_managing_the_impact_of_coronavirus_on_your_business.slug]:
    "managing-the-impact-of-coronavirus-on-your-business.mdx",
  [meta_pricing_strategy_essentials.slug]: "pricing-strategy-essentials.mdx",
  [meta_the_importance_of_cfos_in_businesses_large_and_small.slug]:
    "the-importance-of-cfos-in-businesses-large-and-small.mdx",
  [meta_the_meaning_benefits_and_process_of_business_health_check.slug]:
    "the-meaning-benefits-and-process-of-business-health-check.mdx",
  [meta_the_metrics_of_business_performance_management.slug]:
    "the-metrics-of-business-performance-management.mdx",
  [meta_things_to_review_for_enhanced_business_performance.slug]:
    "things-to-review-for-enhanced-business-performance.mdx",
  [meta_use_these_5_smart_tips_to_choose_a_business_consultant.slug]:
    "use-these-5-smart-tips-to-choose-a-business-consultant.mdx",
  [meta_what_does_an_accounting_consultant_do.slug]: "what-does-an-accounting-consultant-do.mdx",
  [meta_why_you_need_a_business_plan.slug]: "why-you-need-a-business-plan.mdx",
}

const blogPostModules: BlogPostModule[] = [
  { Content: bp_9_reasons_why_outsourcing_cfo_function_in_a_business_makes_sense, metadata: meta_9_reasons_why_outsourcing_cfo_function_in_a_business_makes_sense },
  { Content: bp_australian_pricing_strategy, metadata: meta_australian_pricing_strategy },
  {
    Content: bp_business_continuity_planning_bcp_for_businesses_of_all_sizes,
    metadata: meta_business_continuity_planning_bcp_for_businesses_of_all_sizes,
  },
  {
    Content: bp_cross_training_staff_why_its_a_wise_move_and_how_to_effectively_do_it,
    metadata: meta_cross_training_staff_why_its_a_wise_move_and_how_to_effectively_do_it,
  },
  {
    Content: bp_five_reasons_why_you_need_consulting_for_your_business,
    metadata: meta_five_reasons_why_you_need_consulting_for_your_business,
  },
  {
    Content: bp_formalising_business_procedures_why_its_important,
    metadata: meta_formalising_business_procedures_why_its_important,
  },
  { Content: bp_getting_started_in_business_in_australia, metadata: meta_getting_started_in_business_in_australia },
  {
    Content: bp_getting_your_business_ready_to_thrive_following_covid_19,
    metadata: meta_getting_your_business_ready_to_thrive_following_covid_19,
  },
  {
    Content: bp_how_to_future_proof_your_construction_business,
    metadata: meta_how_to_future_proof_your_construction_business,
  },
  {
    Content: bp_how_to_standardise_your_business_processes,
    metadata: meta_how_to_standardise_your_business_processes,
  },
  {
    Content: bp_how_to_succeed_at_winning_government_grants_and_tenders,
    metadata: meta_how_to_succeed_at_winning_government_grants_and_tenders,
  },
  {
    Content: bp_how_to_turn_a_toxic_work_environment_around,
    metadata: meta_how_to_turn_a_toxic_work_environment_around,
  },
  {
    Content: bp_managing_the_impact_of_coronavirus_on_your_business,
    metadata: meta_managing_the_impact_of_coronavirus_on_your_business,
  },
  { Content: bp_pricing_strategy_essentials, metadata: meta_pricing_strategy_essentials },
  {
    Content: bp_the_importance_of_cfos_in_businesses_large_and_small,
    metadata: meta_the_importance_of_cfos_in_businesses_large_and_small,
  },
  {
    Content: bp_the_meaning_benefits_and_process_of_business_health_check,
    metadata: meta_the_meaning_benefits_and_process_of_business_health_check,
  },
  {
    Content: bp_the_metrics_of_business_performance_management,
    metadata: meta_the_metrics_of_business_performance_management,
  },
  {
    Content: bp_things_to_review_for_enhanced_business_performance,
    metadata: meta_things_to_review_for_enhanced_business_performance,
  },
  {
    Content: bp_use_these_5_smart_tips_to_choose_a_business_consultant,
    metadata: meta_use_these_5_smart_tips_to_choose_a_business_consultant,
  },
  { Content: bp_what_does_an_accounting_consultant_do, metadata: meta_what_does_an_accounting_consultant_do },
  { Content: bp_why_you_need_a_business_plan, metadata: meta_why_you_need_a_business_plan },
]

function cleanHeadingText(value: string) {
  return value
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/\{[^}]+\}/g, "")
    .replace(/\s+/g, " ")
    .trim()
}

function extractTocFromMdx(filename: string): BlogTocItem[] {
  const source = fs.readFileSync(path.join(BLOG_POST_DIRECTORY, filename), "utf8")
  const lines = source.split(/\r?\n/)
  const toc: BlogTocItem[] = []
  let inCodeBlock = false

  for (const line of lines) {
    if (line.trimStart().startsWith("```")) {
      inCodeBlock = !inCodeBlock
      continue
    }
    if (inCodeBlock) continue

    const match = line.match(/^#{2}\s+(.+)$/)
    if (!match) continue

    const title = cleanHeadingText(match[1])
    if (!title) continue
    toc.push({ title })
  }

  return toc
}

function toPost({ Content, metadata }: BlogPostModule): BlogPost {
  const filename = BLOG_POST_FILES[metadata.slug]
  const { categories, ...meta } = metadata
  return {
    ...meta,
    categorySlugs: normalizeCategorySlugs(categories),
    Content,
    toc: filename ? extractTocFromMdx(filename) : [],
  }
}

const BLOG_POSTS = blogPostModules.map(toPost)

export function getAllBlogPosts(): BlogPost[] {
  return [...BLOG_POSTS].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  )
}

export function getBlogPostBySlug(slug: string): BlogPost | null {
  return BLOG_POSTS.find((post) => post.slug === slug) ?? null
}

export function getRelatedBlogPosts(slug: string, limit = 3): BlogPost[] {
  return getAllBlogPosts().filter((post) => post.slug !== slug).slice(0, limit)
}

export function getBlogPostsByAuthorSlug(authorSlug: string): BlogPost[] {
  return getAllBlogPosts().filter((post) => post.authorSlug === authorSlug)
}

export function getBlogPostsByCategorySlug(categorySlug: string): BlogPost[] {
  return getAllBlogPosts().filter((post) => post.categorySlugs.includes(categorySlug))
}
