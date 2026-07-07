#!/usr/bin/env node
/**
 * One-off import: fetch legacy WordPress posts, save MDX + WebP images.
 * Run from repo root: node scripts/import-william-blogs.mjs
 */

import * as cheerio from "cheerio"
import fs from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"
import sharp from "sharp"
import TurndownService from "turndown"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.join(__dirname, "..")
const PUBLIC_BLOG_IMAGES = path.join(ROOT, "public", "blog-images")
const CONTENT_DIR = path.join(ROOT, "content", "blog-posts")

const UA =
  "Mozilla/5.0 (compatible; WilliamAdvisorySiteImport/1.0; +https://williamadvisorygroup.com)"

/**
 * Canonical list of legacy blog posts (must match content/blog.tsx + production URLs).
 * publishedAt = last-modified from live sitemap (UTC).
 * @type {{ slug: string; publishedAt: string }[]}
 */
const POSTS = [
  { slug: "9-reasons-why-outsourcing-cfo-function-in-a-business-makes-sense", publishedAt: "2019-05-06T03:25:00.000Z" },
  { slug: "the-importance-of-cfos-in-businesses-large-and-small", publishedAt: "2019-05-06T03:25:00.000Z" },
  { slug: "pricing-strategy-essentials", publishedAt: "2019-05-06T03:25:00.000Z" },
  { slug: "how-to-succeed-at-winning-government-grants-and-tenders", publishedAt: "2019-05-06T03:25:00.000Z" },
  { slug: "australian-pricing-strategy", publishedAt: "2019-05-06T03:25:00.000Z" },
  { slug: "how-to-turn-a-toxic-work-environment-around", publishedAt: "2019-05-06T03:25:00.000Z" },
  { slug: "getting-started-in-business-in-australia", publishedAt: "2019-05-06T03:25:00.000Z" },
  { slug: "how-to-standardise-your-business-processes", publishedAt: "2019-05-06T03:26:00.000Z" },
  { slug: "the-meaning-benefits-and-process-of-business-health-check", publishedAt: "2019-05-07T01:45:00.000Z" },
  {
    slug: "cross-training-staff-why-its-a-wise-move-and-how-to-effectively-do-it",
    publishedAt: "2019-05-07T01:49:00.000Z",
  },
  { slug: "formalising-business-procedures-why-its-important", publishedAt: "2019-05-07T01:51:00.000Z" },
  { slug: "what-does-an-accounting-consultant-do", publishedAt: "2019-05-07T01:56:00.000Z" },
  { slug: "business-continuity-planning-bcp-for-businesses-of-all-sizes", publishedAt: "2019-05-07T01:58:00.000Z" },
  { slug: "use-these-5-smart-tips-to-choose-a-business-consultant", publishedAt: "2019-05-07T02:01:00.000Z" },
  { slug: "five-reasons-why-you-need-consulting-for-your-business", publishedAt: "2019-05-07T02:04:00.000Z" },
  { slug: "the-metrics-of-business-performance-management", publishedAt: "2019-05-07T02:06:00.000Z" },
  { slug: "why-you-need-a-business-plan", publishedAt: "2019-05-07T07:04:00.000Z" },
  { slug: "things-to-review-for-enhanced-business-performance", publishedAt: "2019-06-03T06:48:00.000Z" },
  { slug: "managing-the-impact-of-coronavirus-on-your-business", publishedAt: "2020-03-19T06:15:00.000Z" },
  { slug: "getting-your-business-ready-to-thrive-following-covid-19", publishedAt: "2020-05-05T00:00:00.000Z" },
  { slug: "how-to-future-proof-your-construction-business", publishedAt: "2020-03-02T00:00:00.000Z" },
]

function stripSiteTitle(raw) {
  return raw.replace(/\s*[-|]\s*William Advisory Group\s*$/i, "").trim()
}

function escapeMdxCurlyInProse(md) {
  const chunks = md.split(/(```[\s\S]*?```)/g)
  return chunks
    .map((chunk) => {
      if (chunk.startsWith("```")) return chunk
      return chunk.replace(/\{/g, "\\{")
    })
    .join("")
}

function normalizeSiteLinks(markdown) {
  return markdown.replace(
    /https:\/\/www\.williamadvisorygroup\.com(\/[^)\s"]*)/gi,
    (_, p) => p
  )
}

const WILLIAM_ORIGIN = "https://www.williamadvisorygroup.com"

function isPostBodyImageSrc(src) {
  if (!src) return false
  const u = src.toLowerCase()
  if (!u.includes("/wp-content/uploads/")) return false
  if (u.includes("logo") || u.includes("telephone") || u.includes("icon")) return false
  if (u.includes("smartphone-with-email")) return false
  return true
}

function absolutizeUploadUrl(src) {
  const s = src.split("?")[0]
  if (!s) return ""
  if (s.startsWith("http")) return s
  try {
    return new URL(s, WILLIAM_ORIGIN).href
  } catch {
    return ""
  }
}

/**
 * WordPress often keeps a broken `src` while `srcset` still points at a valid file.
 */
function collectImageUrlCandidates($el) {
  const out = []
  const seen = new Set()
  const push = (u) => {
    const a = absolutizeUploadUrl(u)
    if (a && !seen.has(a)) {
      seen.add(a)
      out.push(a)
    }
  }
  push($el.attr("src") || "")
  push($el.attr("data-src") || "")
  const srcset = $el.attr("srcset")
  if (srcset) {
    for (const part of srcset.split(",")) {
      push(part.trim().split(/\s+/)[0] || "")
    }
  }
  return out
}

/**
 * Replace <img> with text placeholders; collect URL candidates per image for later fetch.
 */
function extractImagesFromHtml($, $root) {
  /** @type {{ candidates: string[]; alt: string }[]} */
  const images = []
  $root.find("img").each((_, el) => {
    const $el = $(el)
    const candidates = collectImageUrlCandidates($el).filter(isPostBodyImageSrc)
    if (candidates.length === 0) return
    const alt = ($el.attr("alt") || $el.attr("title") || "").trim()
    const idx = images.length
    images.push({ candidates, alt })
    $el.replaceWith(`<p>ZZIMG${idx}ZZ</p>`)
  })
  return images
}

function excerptFromDescription(desc, fallback) {
  const base = (desc || fallback || "").replace(/\s+/g, " ").trim()
  if (base.length <= 220) return base
  return `${base.slice(0, 217).trim()}…`
}

async function fetchHtml(url) {
  const res = await fetch(url, { headers: { "User-Agent": UA } })
  if (!res.ok) throw new Error(`GET ${url} -> ${res.status}`)
  return res.text()
}

async function bufferToWebp(buf, outPath) {
  await sharp(buf).rotate().webp({ quality: 85 }).toFile(outPath)
}

const downloadedUrls = new Map()

async function ensureWebpFromCandidates(candidates, slug, index) {
  let lastUrl = candidates[0] || ""
  for (const raw of candidates) {
    lastUrl = raw
    let normalized
    try {
      normalized = new URL((raw || "").split("#")[0].trim(), WILLIAM_ORIGIN).href
    } catch {
      continue
    }
    if (!/^https?:\/\//i.test(normalized)) continue
    if (downloadedUrls.has(normalized)) return downloadedUrls.get(normalized)

    const res = await fetch(normalized, { headers: { "User-Agent": UA } })
    if (!res.ok) continue

    const buf = Buffer.from(await res.arrayBuffer())
    const outName = `${slug}-${index}.webp`
    const outPath = path.join(PUBLIC_BLOG_IMAGES, outName)
    const lower = normalized.toLowerCase()
    if (lower.endsWith(".webp")) {
      await fs.writeFile(outPath, buf)
    } else {
      await bufferToWebp(buf, outPath)
    }
    const publicPath = `/blog-images/${outName}`
    downloadedUrls.set(normalized, publicPath)
    return publicPath
  }
  console.warn(`  skip image (all candidates failed): ${lastUrl}`)
  return null
}

async function resolveImagePlaceholders(markdown, slug, images, fallbackCandidates) {
  let md = markdown
  for (let i = 0; i < images.length; i++) {
    const { candidates, alt } = images[i]
    let local = await ensureWebpFromCandidates(candidates, slug, i)
    if (!local && fallbackCandidates.length > 0) {
      local = await ensureWebpFromCandidates(fallbackCandidates, slug, i)
    }
    const token = `ZZIMG${i}ZZ`
    if (!local) {
      md = md.split(token).join("")
      continue
    }
    const safeAlt = alt.replace(/[[\]]/g, "")
    md = md.split(token).join(`![${safeAlt}](${local})`)
  }
  return md
}

function htmlToMarkdown(html) {
  const td = new TurndownService({
    headingStyle: "atx",
    codeBlockStyle: "fenced",
    bulletListMarker: "-",
  })
  td.keep(["table"])
  return td.turndown(html).trim()
}

async function importPost({ slug, publishedAt }) {
  downloadedUrls.clear()
  const url = `https://www.williamadvisorygroup.com/blog/${slug}/`
  console.log(`Fetching ${slug}…`)
  const html = await fetchHtml(url)
  const $ = cheerio.load(html)

  const ogTitle = $('meta[property="og:title"]').attr("content")
  const title = stripSiteTitle(ogTitle || $("title").first().text() || slug)

  const ogDesc = $('meta[property="og:description"]').attr("content")
  const ogImage = $('meta[property="og:image"]').attr("content")

  const $pc = $(".post-content").first().clone()
  $pc.find(".post-featured-img").remove()
  $pc.find(".swp_social_panel").remove()
  $pc.find(".swp-content-locator").remove()

  const $featImg = $(".post-featured-img img").first()
  const featuredCandidates =
    $featImg.length > 0 ? collectImageUrlCandidates($featImg) : ogImage ? [ogImage] : []

  let innerHtml = $pc.html() || ""
  innerHtml = innerHtml.replace(/<script[\s\S]*?<\/script>/gi, "")

  const $inner = cheerio.load(innerHtml, null, false)
  const bodyImages = extractImagesFromHtml($inner, $inner.root())
  innerHtml = $inner.root().html() || innerHtml

  const imageFallback =
    featuredCandidates.length > 0 ? featuredCandidates : ogImage ? [ogImage] : []

  let md = htmlToMarkdown(innerHtml)
  md = await resolveImagePlaceholders(md, slug, bodyImages, imageFallback)
  md = normalizeSiteLinks(md)

  let mainImageUrl
  let mainImageAlt = ""
  if (featuredCandidates.length > 0) {
    const resolved = await ensureWebpFromCandidates(featuredCandidates, slug, 999)
    if (resolved) {
      mainImageUrl = resolved
      mainImageAlt = title
    }
  }

  const firstP = $pc.find("p").first().text().trim()
  const excerpt = excerptFromDescription(ogDesc, firstP)

  md = escapeMdxCurlyInProse(md)

  const metaLines = [
    `export const metadata = {`,
    `  title: ${JSON.stringify(title)},`,
    `  slug: ${JSON.stringify(slug)},`,
    `  excerpt: ${JSON.stringify(excerpt)},`,
    `  publishedAt: ${JSON.stringify(publishedAt)},`,
    `  author: "Jake Elliott",`,
    `  authorSlug: "jake-elliott",`,
  ]
  if (mainImageUrl) {
    metaLines.push(`  mainImageUrl: ${JSON.stringify(mainImageUrl)},`)
    metaLines.push(`  mainImageAlt: ${JSON.stringify(mainImageAlt)},`)
  }
  // Default category; edit MDX to add "featured" etc. (see lib/blog-categories.ts).
  metaLines.push(`  categories: ["business-performance"],`)
  metaLines.push(`}`)
  metaLines.push("")

  const filename = `${slug}.mdx`
  await fs.writeFile(path.join(CONTENT_DIR, filename), `${metaLines.join("\n")}\n${md}\n`, "utf8")
  console.log(`  wrote ${filename}`)
}

async function main() {
  await fs.mkdir(PUBLIC_BLOG_IMAGES, { recursive: true })
  await fs.mkdir(CONTENT_DIR, { recursive: true })

  for (const post of POSTS) {
    try {
      await importPost(post)
    } catch (e) {
      console.error(`Failed ${post.slug}:`, e)
      process.exitCode = 1
    }
  }
}

main()
