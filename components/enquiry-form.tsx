"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useForm, type UseFormRegister } from "react-hook-form"
import { buttonVariants } from "@/components/ui/button"
import { FloatingInput } from "@/components/ui/floating-input"
import { FloatingSelect } from "@/components/ui/floating-select"
import { clearStoredEnquiryReferrer, getEnquiryAttributionForSubmit } from "@/lib/attribution"
import { cn } from "@/lib/utils"

const EMPLOYEE_RANGE_OPTIONS = [
  { value: "1-10", label: "1-10" },
  { value: "11-50", label: "11-50" },
  { value: "51-200", label: "51-200" },
  { value: "201-500", label: "201-500" },
  { value: "500+", label: "500+" },
  { value: "solo", label: "Solo / not applicable" },
] as const

/** Checkbox options - ids are posted as `helpTopics` and serialized to `message` for the API. */
export const HELP_TOPIC_OPTIONS = [
  { id: "business-growth-strategy", label: "Business Growth & Strategy" },
  { id: "planning-forecasting", label: "Planning and Forecasting" },
  { id: "process-improvement", label: "Process Improvement & Streamlined operations" },
  { id: "cost-efficiency", label: "Cost reductions/efficiency improvements" },
  { id: "restructuring", label: "Restructuring" },
  { id: "turnaround-management", label: "Turnaround management" },
  { id: "business-valuation", label: "Business valuation" },
  { id: "other", label: "Other" },
] as const

const HELP_TOPIC_ID_SET: Set<string> = new Set(HELP_TOPIC_OPTIONS.map((o) => o.id))

function helpTopicsToMessage(helpTopics: string[]): string {
  return helpTopics
    .filter((id) => HELP_TOPIC_ID_SET.has(id))
    .map((id) => HELP_TOPIC_OPTIONS.find((o) => o.id === id)!.label)
    .join("\n")
}

export type EnquiryFormValues = {
  firstName: string
  lastName: string
  email: string
  phone: string
  companyName: string
  employees: string
  helpTopics: string[]
}

const CHECKBOX_ROW =
  "flex cursor-pointer items-center gap-3 rounded-md py-1.5 text-left text-base leading-snug text-foreground md:text-[1.0625rem] md:leading-relaxed"

function RequiredMark() {
  return <span className="text-primary"> *</span>
}

function HelpTopicsFieldset({
  fieldPrefix,
  register,
  errorMessage,
}: {
  fieldPrefix: string
  register: UseFormRegister<EnquiryFormValues>
  errorMessage?: string
}) {
  return (
    <fieldset className="mt-3 min-w-0 md:mt-4">
      <legend
        id={`${fieldPrefix}-help-topics-legend`}
        className="mb-4 block text-base font-medium text-foreground md:text-[1.05rem]"
      >
        How can we help you with your business?
        <RequiredMark />
      </legend>
      <div className="grid grid-cols-1 gap-1.5 pb-5 md:gap-2 md:pb-6">
        {HELP_TOPIC_OPTIONS.map((opt, index) => (
          <label key={opt.id} className={CHECKBOX_ROW}>
            <input
              type="checkbox"
              value={opt.id}
              className="size-5 shrink-0 rounded border-input accent-primary md:size-6"
              {...(index === 0
                ? register("helpTopics", {
                    validate: (v) =>
                      (Array.isArray(v) && v.length > 0) || "Please select at least one option",
                  })
                : register("helpTopics"))}
            />
            <span>{opt.label}</span>
          </label>
        ))}
      </div>
      {errorMessage ? (
        <p className="mt-3 text-sm text-destructive" role="alert">
          {errorMessage}
        </p>
      ) : null}
    </fieldset>
  )
}

export type EnquiryFormProps = {
  fieldPrefix?: string
  buttonClassName?: string
  redirectPath?: string
  preferToTalk?: boolean
  /** Label for the submit control (default: “Submit”). */
  submitLabel?: string
  /** Hide the "How can we help you with your business?" checkboxes; preset topic(s) are submitted with the form. */
  hideHelpTopics?: boolean
  /** Used when `hideHelpTopics` is true (default: business valuation). */
  presetHelpTopicIds?: string[]
}

export function EnquiryForm({
  fieldPrefix = "enquiry",
  buttonClassName = "w-full",
  redirectPath = "/thank-you",
  preferToTalk = false,
  submitLabel = "Submit",
  hideHelpTopics = false,
  presetHelpTopicIds = ["business-valuation"],
}: EnquiryFormProps) {
  const router = useRouter()
  const [submitError, setSubmitError] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      companyName: "",
      employees: "",
      helpTopics: hideHelpTopics ? [...presetHelpTopicIds] : [],
    },
  })

  useEffect(() => {
    if (hideHelpTopics) {
      setValue("helpTopics", [...presetHelpTopicIds], { shouldValidate: false })
    }
  }, [hideHelpTopics, presetHelpTopicIds, setValue])

  const onSubmit = handleSubmit(async (values) => {
    setSubmitError(null)
    const message = helpTopicsToMessage(values.helpTopics)
    const res = await fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        phone: values.phone,
        companyName: values.companyName,
        employees: values.employees,
        message,
        fieldPrefix,
        attribution: getEnquiryAttributionForSubmit(
          typeof window !== "undefined" ? window.location.search : ""
        ),
      }),
    })

    const payload = (await res.json().catch(() => ({}))) as { error?: string }

    if (!res.ok) {
      setSubmitError(payload.error ?? "Something went wrong. Please try again.")
      return
    }

    clearStoredEnquiryReferrer()
    router.push(redirectPath)
  })

  const helpTopicsError = errors.helpTopics?.message as string | undefined

  return (
    <form className="grid gap-3" onSubmit={onSubmit} noValidate>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="grid gap-1">
          <FloatingInput
            id={`${fieldPrefix}-firstName`}
            label="First name *"
            autoComplete="given-name"
            aria-invalid={!!errors.firstName}
            {...register("firstName", { required: "First name is required" })}
          />
          {errors.firstName ? (
            <p className="text-xs text-destructive">{errors.firstName.message}</p>
          ) : null}
        </div>
        <div className="grid gap-1">
          <FloatingInput
            id={`${fieldPrefix}-lastName`}
            label="Last name *"
            autoComplete="family-name"
            aria-invalid={!!errors.lastName}
            {...register("lastName", { required: "Last name is required" })}
          />
          {errors.lastName ? (
            <p className="text-xs text-destructive">{errors.lastName.message}</p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-3">
        <div className="grid gap-1">
          <FloatingInput
            id={`${fieldPrefix}-phone`}
            type="tel"
            label="Phone *"
            autoComplete="tel"
            aria-invalid={!!errors.phone}
            {...register("phone", { required: "Phone number is required" })}
          />
          {errors.phone ? (
            <p className="text-xs text-destructive">{errors.phone.message}</p>
          ) : null}
        </div>
        <div className="grid gap-1">
          <FloatingInput
            id={`${fieldPrefix}-email`}
            type="email"
            label="Email *"
            autoComplete="email"
            aria-invalid={!!errors.email}
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Enter a valid email address",
              },
            })}
          />
          {errors.email ? (
            <p className="text-xs text-destructive">{errors.email.message}</p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-1">
        <FloatingInput
          id={`${fieldPrefix}-companyName`}
          label="Company name *"
          autoComplete="organization"
          aria-invalid={!!errors.companyName}
          {...register("companyName", {
            required: "Company name is required",
            maxLength: { value: 200, message: "Maximum 200 characters" },
          })}
        />
        {errors.companyName ? (
          <p className="text-xs text-destructive">{errors.companyName.message}</p>
        ) : null}
      </div>

      <div className="grid gap-1">
        <FloatingSelect
          id={`${fieldPrefix}-employees`}
          label="Number of employees *"
          aria-invalid={!!errors.employees}
          {...register("employees", { required: "Please select a range" })}
        >
          <option value="">Select range</option>
          {EMPLOYEE_RANGE_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </FloatingSelect>
        {errors.employees ? (
          <p className="text-xs text-destructive">{errors.employees.message}</p>
        ) : null}
      </div>

      {hideHelpTopics ? null : (
        <HelpTopicsFieldset fieldPrefix={fieldPrefix} register={register} errorMessage={helpTopicsError} />
      )}

      {submitError ? (
        <p className="text-sm text-destructive" role="alert">
          {submitError}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className={cn(buttonVariants({ variant: "default" }), buttonClassName)}
      >
        {isSubmitting ? "Submitting…" : submitLabel}
      </button>

      {preferToTalk ? (
        <p className="mt-2.5 text-center text-sm font-semibold leading-snug text-foreground md:text-base">
          or call{" "}
          <a href="tel:+61296607061" className="text-primary underline-offset-4 hover:underline">
            (02) 9660 7061
          </a>
        </p>
      ) : null}
    </form>
  )
}
