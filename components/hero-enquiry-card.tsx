import { EnquiryForm, type EnquiryFormProps } from "@/components/enquiry-form"
import { cn } from "@/lib/utils"

export type HeroEnquiryCardProps = {
  /** Heading above the form (e.g. “Book a free consultation”). */
  title: string
  className?: string
  /** Defaults to `true` for hero sidebars. */
  preferToTalk?: boolean
} & Required<Pick<EnquiryFormProps, "fieldPrefix">> &
  Pick<EnquiryFormProps, "buttonClassName" | "redirectPath">

/**
 * White enquiry card used in page heroes (image + two-column layout).
 */
export function HeroEnquiryCard({
  title,
  className,
  fieldPrefix,
  preferToTalk = true,
  buttonClassName,
  redirectPath,
}: HeroEnquiryCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-white p-4 text-foreground shadow-xl md:p-5",
        className,
      )}
    >
      <p className="mb-3 text-2xl font-bold text-foreground md:text-3xl">{title}</p>
      <EnquiryForm
        fieldPrefix={fieldPrefix}
        preferToTalk={preferToTalk}
        buttonClassName={buttonClassName}
        redirectPath={redirectPath}
      />
    </div>
  )
}
