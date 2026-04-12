"use client"

import { useState, useRef } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { contactFormSchema, type ContactFormValues } from "@/lib/schema"
import { SQUARE_FOOTAGE_OPTIONS, FREQUENCY_OPTIONS } from "@/lib/constants"

type SubmitStatus = "idle" | "loading" | "success" | "error"

export function QuoteForm() {
  const [status, setStatus] = useState<SubmitStatus>("idle")
  const [errorMessage, setErrorMessage] = useState("")
  const honeyRef = useRef<HTMLInputElement>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      businessName: "",
      contactName: "",
      phone: "",
      email: "",
      serviceAddress: "",
      city: "",
      businessType: "",
      squareFootage: "",
      frequency: "",
      message: "",
    },
  })

  async function onSubmit(data: ContactFormValues) {
    setStatus("loading")
    setErrorMessage("")
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, _honey: honeyRef.current?.value ?? "" }),
      })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(body.error ?? "Submission failed. Please try again.")
      }
      setStatus("success")
      reset()
    } catch (err) {
      setStatus("error")
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong. Please call us directly."
      )
    }
  }

  if (status === "success") {
    return (
      <div
        role="alert"
        className="flex flex-col items-center justify-center gap-4 py-12 text-center"
      >
        <CheckCircle2
          className="h-16 w-16 text-green-600"
          aria-hidden="true"
        />
        <h3 className="font-[family-name:var(--font-barlow-condensed)] text-2xl font-bold text-[#2a2a2a]">
          Quote Request Received!
        </h3>
        <p className="text-[#6b6b6b] max-w-sm">
          Thank you for reaching out. We&apos;ll review your request and get back
          to you within one business day. For faster service, call us directly.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-2 text-sm text-[#e07a30] font-semibold hover:underline"
        >
          Submit another request
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-label="Quote request form"
      className="space-y-5"
    >
      {/* Honeypot field — hidden from real users, bots fill it in */}
      <input
        ref={honeyRef}
        type="text"
        name="_website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] opacity-0 pointer-events-none"
      />
      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-md"
        >
          <AlertCircle
            className="h-5 w-5 text-red-600 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p className="text-sm text-red-700">{errorMessage}</p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="businessName">
            Business Name <span className="text-red-600" aria-hidden="true">*</span>
          </Label>
          <Input
            id="businessName"
            type="text"
            autoComplete="organization"
            aria-required="true"
            aria-describedby={errors.businessName ? "businessName-error" : undefined}
            aria-invalid={!!errors.businessName}
            {...register("businessName")}
          />
          {errors.businessName && (
            <p id="businessName-error" role="alert" className="text-xs text-red-600">
              {errors.businessName.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="contactName">
            Contact Name <span className="text-red-600" aria-hidden="true">*</span>
          </Label>
          <Input
            id="contactName"
            type="text"
            autoComplete="name"
            aria-required="true"
            aria-describedby={errors.contactName ? "contactName-error" : undefined}
            aria-invalid={!!errors.contactName}
            {...register("contactName")}
          />
          {errors.contactName && (
            <p id="contactName-error" role="alert" className="text-xs text-red-600">
              {errors.contactName.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="phone">
            Phone <span className="text-red-600" aria-hidden="true">*</span>
          </Label>
          <Input
            id="phone"
            type="tel"
            autoComplete="tel"
            aria-required="true"
            aria-describedby={errors.phone ? "phone-error" : undefined}
            aria-invalid={!!errors.phone}
            {...register("phone")}
          />
          {errors.phone && (
            <p id="phone-error" role="alert" className="text-xs text-red-600">
              {errors.phone.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="email">
            Email <span className="text-red-600" aria-hidden="true">*</span>
          </Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            aria-required="true"
            aria-describedby={errors.email ? "email-error" : undefined}
            aria-invalid={!!errors.email}
            {...register("email")}
          />
          {errors.email && (
            <p id="email-error" role="alert" className="text-xs text-red-600">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="serviceAddress">
          Service Address <span className="text-red-600" aria-hidden="true">*</span>
        </Label>
        <Input
          id="serviceAddress"
          type="text"
          autoComplete="street-address"
          aria-required="true"
          aria-describedby={errors.serviceAddress ? "serviceAddress-error" : undefined}
          aria-invalid={!!errors.serviceAddress}
          {...register("serviceAddress")}
        />
        {errors.serviceAddress && (
          <p id="serviceAddress-error" role="alert" className="text-xs text-red-600">
            {errors.serviceAddress.message}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="city">
            City <span className="text-red-600" aria-hidden="true">*</span>
          </Label>
          <Input
            id="city"
            type="text"
            autoComplete="address-level2"
            aria-required="true"
            aria-describedby={errors.city ? "city-error" : undefined}
            aria-invalid={!!errors.city}
            {...register("city")}
          />
          {errors.city && (
            <p id="city-error" role="alert" className="text-xs text-red-600">
              {errors.city.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="businessType">
            Type of Business <span className="text-red-600" aria-hidden="true">*</span>
          </Label>
          <Input
            id="businessType"
            type="text"
            placeholder="e.g. Dental Office, Law Firm"
            aria-required="true"
            aria-describedby={errors.businessType ? "businessType-error" : undefined}
            aria-invalid={!!errors.businessType}
            {...register("businessType")}
          />
          {errors.businessType && (
            <p id="businessType-error" role="alert" className="text-xs text-red-600">
              {errors.businessType.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="squareFootage">
            Approximate Square Footage <span className="text-red-600" aria-hidden="true">*</span>
          </Label>
          <select
            id="squareFootage"
            aria-required="true"
            aria-describedby={errors.squareFootage ? "squareFootage-error" : undefined}
            aria-invalid={!!errors.squareFootage}
            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
            {...register("squareFootage")}
          >
            <option value="">Select square footage</option>
            {SQUARE_FOOTAGE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          {errors.squareFootage && (
            <p id="squareFootage-error" role="alert" className="text-xs text-red-600">
              {errors.squareFootage.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="frequency">
            Cleaning Frequency <span className="text-red-600" aria-hidden="true">*</span>
          </Label>
          <select
            id="frequency"
            aria-required="true"
            aria-describedby={errors.frequency ? "frequency-error" : undefined}
            aria-invalid={!!errors.frequency}
            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
            {...register("frequency")}
          >
            <option value="">Select frequency</option>
            {FREQUENCY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          {errors.frequency && (
            <p id="frequency-error" role="alert" className="text-xs text-red-600">
              {errors.frequency.message}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="message">
          Additional Information{" "}
          <span className="text-[#6b6b6b] font-normal">(optional)</span>
        </Label>
        <Textarea
          id="message"
          rows={4}
          placeholder="Tell us anything else that would help us quote your project..."
          aria-describedby={errors.message ? "message-error" : undefined}
          aria-invalid={!!errors.message}
          {...register("message")}
        />
        {errors.message && (
          <p id="message-error" role="alert" className="text-xs text-red-600">
            {errors.message.message}
          </p>
        )}
      </div>

      <Button
        type="submit"
        disabled={status === "loading"}
        className="w-full bg-[#e07a30] text-white font-bold hover:bg-[#c96820] min-h-[48px] text-base disabled:opacity-70"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin mr-2" aria-hidden="true" />
            Sending...
          </>
        ) : (
          "Submit Quote Request"
        )}
      </Button>

      <p className="text-xs text-center text-[#6b6b6b]">
        We&apos;ll respond within one business day. For faster service, call us at{" "}
        <a
          href="tel:8282616906"
          className="text-[#e07a30] font-semibold hover:underline"
        >
          828-261-6906
        </a>
        .
      </p>
    </form>
  )
}
