import Link from "next/link"
import { Home, ArrowLeft } from "lucide-react"
import { BUSINESS } from "@/lib/constants"

export default function NotFound() {
  return (
    <section className="min-h-[60vh] flex items-center justify-center py-20 px-4">
      <div className="text-center max-w-md">
        <div className="font-[family-name:var(--font-barlow-condensed)] text-8xl font-extrabold text-[#d1d1d1] mb-4" aria-hidden="true">
          404
        </div>
        <h1 className="font-[family-name:var(--font-barlow-condensed)] text-3xl font-bold text-[#2a2a2a] mb-3">
          Page Not Found
        </h1>
        <p className="text-[#6b6b6b] mb-8">
          The page you&apos;re looking for doesn&apos;t exist or may have moved. Let&apos;s
          get you back on track.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#e07a30] text-white font-bold rounded-md hover:bg-[#c96820] transition-colors min-h-[44px]"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            Go Home
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 border-2 border-[#2a2a2a] text-[#2a2a2a] font-bold rounded-md hover:bg-[#2a2a2a] hover:text-white transition-colors min-h-[44px]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Get a Quote
          </Link>
        </div>
        <p className="mt-8 text-sm text-[#6b6b6b]">
          Need help?{" "}
          <a href={BUSINESS.phoneHref} className="text-[#e07a30] font-semibold hover:underline">
            Call {BUSINESS.phone}
          </a>
        </p>
      </div>
    </section>
  )
}
