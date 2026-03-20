import Link from "next/link"
import { Phone, ArrowRight } from "lucide-react"
import { BUSINESS } from "@/lib/constants"

export function Hero() {
  return (
    <section
      className="relative bg-[#2a2a2a] text-white overflow-hidden"
      aria-label="Hero section"
    >
      {/* Subtle geometric background */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, #e07a30 0, #e07a30 1px, transparent 0, transparent 50%)",
          backgroundSize: "20px 20px",
        }}
      />

      <div className="relative container mx-auto px-4 py-16 md:py-24 lg:py-32">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-[#e07a30]/20 border border-[#e07a30]/40 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 rounded-full bg-[#e07a30]" aria-hidden="true" />
            <span className="text-sm font-semibold text-[#e07a30] tracking-wide">
              Licensed · Bonded · Insured
            </span>
          </div>

          <h1 className="font-[family-name:var(--font-barlow-condensed)] text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-4 tracking-tight">
            Professional Commercial Cleaning for{" "}
            <span className="text-[#e07a30]">Western North Carolina</span>
          </h1>

          <p className="text-lg md:text-xl text-[#d1d1d1] mb-8 max-w-2xl leading-relaxed">
            Serving Hickory, Morganton, Lenoir, and surrounding areas. We
            specialize in dental offices, medical practices, law firms, and all
            types of commercial facilities.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#e07a30] text-white font-bold text-base rounded-md hover:bg-[#c96820] transition-colors min-h-[48px]"
            >
              Get a Free Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white/10 border border-white/30 text-white font-bold text-base rounded-md hover:bg-white/20 transition-colors min-h-[48px]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {BUSINESS.phone}
            </a>
          </div>

          <p className="mt-6 text-sm text-[#6b6b6b]">
            Available every day, 7am–6pm &middot; Free, no-obligation quotes
          </p>
        </div>
      </div>

      {/* Orange accent bar at bottom */}
      <div className="h-1.5 w-full bg-[#e07a30]" aria-hidden="true" />
    </section>
  )
}
