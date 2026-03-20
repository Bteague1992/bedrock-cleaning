import Link from "next/link"
import { ArrowRight, Phone } from "lucide-react"
import { BUSINESS } from "@/lib/constants"

interface CTABannerProps {
  headline?: string
  subtext?: string
  primaryCTA?: { label: string; href: string }
  secondaryCTA?: { label: string; href: string }
  variant?: "orange" | "charcoal"
}

export function CTABanner({
  headline = "Ready to Get Started?",
  subtext = "Get a free, no-obligation commercial cleaning quote for your business.",
  primaryCTA = { label: "Get a Free Quote", href: "/contact" },
  secondaryCTA = { label: `Call ${BUSINESS.phone}`, href: BUSINESS.phoneHref },
  variant = "orange",
}: CTABannerProps) {
  const isOrange = variant === "orange"

  return (
    <section
      className={`py-14 md:py-16 ${isOrange ? "bg-[#e07a30]" : "bg-[#2a2a2a]"}`}
      aria-label="Call to action"
    >
      <div className="container mx-auto px-4 text-center">
        <h2 className="font-[family-name:var(--font-barlow-condensed)] text-3xl md:text-4xl font-extrabold text-white mb-3">
          {headline}
        </h2>
        <p className={`text-base md:text-lg mb-8 max-w-xl mx-auto ${isOrange ? "text-white/90" : "text-[#d1d1d1]"}`}>
          {subtext}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href={primaryCTA.href}
            className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 font-bold text-base rounded-md transition-colors min-h-[48px] ${
              isOrange
                ? "bg-white text-[#e07a30] hover:bg-[#f4f4f4]"
                : "bg-[#e07a30] text-white hover:bg-[#c96820]"
            }`}
          >
            {primaryCTA.label}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          {secondaryCTA.href.startsWith("tel:") ? (
            <a
              href={secondaryCTA.href}
              className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 font-bold text-base rounded-md border-2 transition-colors min-h-[48px] ${
                isOrange
                  ? "border-white text-white hover:bg-white/10"
                  : "border-white/30 text-white hover:bg-white/10"
              }`}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {secondaryCTA.label}
            </a>
          ) : (
            <Link
              href={secondaryCTA.href}
              className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 font-bold text-base rounded-md border-2 transition-colors min-h-[48px] ${
                isOrange
                  ? "border-white text-white hover:bg-white/10"
                  : "border-white/30 text-white hover:bg-white/10"
              }`}
            >
              {secondaryCTA.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
