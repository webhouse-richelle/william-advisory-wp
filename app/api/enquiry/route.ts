import { NextResponse } from "next/server"
import { Resend } from "resend"
import {
  ATTRIBUTION_PARAM_KEYS,
  attributionFieldLabel,
  parseAttributionPayload,
} from "@/lib/attribution"
import { parseEnquiryToEmails } from "@/lib/enquiry-to-emails"

const DEFAULT_FROM = "William Advisory Group <enquiries@williamadvisorygroup.com>"
const DEFAULT_TO = "info@williamadvisorygroup.com"

const ALLOWED_EMPLOYEE_VALUES = new Set([
  "1-10",
  "11-50",
  "51-200",
  "201-500",
  "500+",
  "solo",
])

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error("enquiry: RESEND_API_KEY is not set")
    return NextResponse.json({ error: "Email delivery is not configured." }, { status: 503 })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 })
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid body." }, { status: 400 })
  }

  const {
    firstName,
    lastName,
    email,
    phone,
    companyName,
    employees,
    message,
    fieldPrefix,
    attribution: attributionRaw,
  } = body as Record<string, unknown>

  const attribution = parseAttributionPayload(attributionRaw)

  if (!isNonEmptyString(firstName) || firstName.length > 100) {
    return NextResponse.json({ error: "First name is required." }, { status: 400 })
  }
  if (!isNonEmptyString(lastName) || lastName.length > 100) {
    return NextResponse.json({ error: "Last name is required." }, { status: 400 })
  }
  if (!isNonEmptyString(email) || email.length > 320) {
    return NextResponse.json({ error: "Email is required." }, { status: 400 })
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Invalid email address." }, { status: 400 })
  }
  if (!isNonEmptyString(phone) || phone.length > 40) {
    return NextResponse.json({ error: "Phone is required." }, { status: 400 })
  }
  if (!isNonEmptyString(companyName) || companyName.length > 200) {
    return NextResponse.json({ error: "Company name is required." }, { status: 400 })
  }
  if (!isNonEmptyString(employees) || !ALLOWED_EMPLOYEE_VALUES.has(employees)) {
    return NextResponse.json({ error: "Employees range is required." }, { status: 400 })
  }
  if (!isNonEmptyString(message) || message.length > 10000) {
    return NextResponse.json({ error: "Message is required." }, { status: 400 })
  }

  const formLabel =
    typeof fieldPrefix === "string" && fieldPrefix.trim().length > 0 ? fieldPrefix.trim() : "enquiry"

  const from = process.env.RESEND_FROM_EMAIL?.trim() || DEFAULT_FROM
  const to = parseEnquiryToEmails(process.env.ENQUIRY_TO_EMAIL, DEFAULT_TO)

  const fullName = `${firstName.trim()} ${lastName.trim()}`
  const companyLine = `Company: ${companyName.trim()}`

  const attributionLines: string[] = []
  if (attribution) {
    for (const k of ATTRIBUTION_PARAM_KEYS) {
      const v = attribution[k]
      if (v) attributionLines.push(`${attributionFieldLabel(k)}: ${v}`)
    }
  }

  const text = [
    "New enquiry from williamadvisorygroup.com",
    "",
    `Form / context: ${formLabel}`,
    `Name: ${fullName}`,
    `Email: ${email.trim()}`,
    `Phone: ${phone.trim()}`,
    companyLine,
    `Employees: ${employees}`,
    "",
    "How we can help:",
    message.trim(),
    ...(attributionLines.length > 0 ? ["", "Attribution:", ...attributionLines] : []),
    "",
    `Submitted: ${new Date().toISOString()}`,
  ].join("\n")

  const resend = new Resend(apiKey)

  const result = await resend.emails.send({
    from,
    to,
    replyTo: email.trim(),
    subject: `Website enquiry - ${fullName}`,
    text,
  })

  if (result.error) {
    console.error("enquiry: Resend error", result.error)
    return NextResponse.json({ error: "Could not send your message. Please try again or call us." }, { status: 502 })
  }

  return NextResponse.json({ ok: true })
}
