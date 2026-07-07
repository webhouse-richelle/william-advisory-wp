/** Parse ENQUIRY_TO_EMAIL: comma-separated list, trimmed; empty segments dropped. */
export function parseEnquiryToEmails(raw: string | undefined, fallback: string): string[] {
  const s = raw?.trim() || fallback
  return s
    .split(",")
    .map((e) => e.trim())
    .filter((e) => e.length > 0)
}
