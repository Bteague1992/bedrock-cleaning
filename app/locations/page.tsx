import type { Metadata } from "next"
import Link from "next/link"
import { StructuredData } from "@/components/seo/StructuredData"
import { getBreadcrumbSchema } from "@/lib/structured-data"
import { BUSINESS, LOCATIONS } from "@/lib/constants"
import { MapPin } from "lucide-react"

export const metadata: Metadata = {
  title: "Commercial Cleaning Service Areas in Western NC | Bedrock Commercial Cleaning",
  description:
    "Bedrock Commercial Cleaning serves Hickory, Morganton, Lenoir, Newton, Conover, Lincolnton, Granite Falls, Vale, and surrounding areas across Western NC. Find your city.",
  alternates: {
    canonical: `${BUSINESS.website}/locations`,
  },
  openGraph: {
    title: "Commercial Cleaning Service Areas in Western NC | Bedrock Commercial Cleaning",
    description:
      "Serving businesses across Hickory, Morganton, Lenoir, Newton, Conover, Lincolnton, Granite Falls, Vale, and surrounding Western NC communities.",
    url: `${BUSINESS.website}/locations`,
    images: [
      {
        url: "/images/bedrock-commercial-cleaning-logo-2.png",
        width: 1200,
        height: 630,
        alt: "Bedrock Commercial Cleaning",
      },
    ],
  },
}

export default function LocationsPage() {
  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: BUSINESS.website },
    { name: "Locations", url: `${BUSINESS.website}/locations` },
  ])

  return (
    <>
      <StructuredData data={breadcrumbs} />

      <section className="bg-[#2a2a2a] text-white py-14 md:py-20">
        <div className="container mx-auto px-4">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center gap-2 text-sm text-[#d1d1d1]">
              <li><a href="/" className="hover:text-[#e07a30]">Home</a></li>
              <li aria-hidden="true">/</li>
              <li className="text-[#e07a30]" aria-current="page">Locations</li>
            </ol>
          </nav>
          <div className="max-w-3xl">
            <MapPin className="h-8 w-8 text-[#e07a30] mb-4" aria-hidden="true" />
            <h1 className="font-[family-name:var(--font-barlow-condensed)] text-4xl md:text-5xl font-extrabold mb-4">
              Commercial Cleaning Service Areas in Western NC
            </h1>
            <p className="text-[#d1d1d1] text-lg max-w-2xl">
              Bedrock Commercial Cleaning serves businesses across the Western North Carolina
              foothills region. Find your city below to learn more about our services in your area.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20" aria-labelledby="locations-heading">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2
            id="locations-heading"
            className="font-[family-name:var(--font-barlow-condensed)] text-3xl font-bold text-[#2a2a2a] mb-10 text-center"
          >
            Cities We Serve
          </h2>
          <ul
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            role="list"
          >
            {LOCATIONS.map((location) => (
              <li key={location.slug}>
                <Link
                  href={location.href}
                  className="group flex flex-col h-full bg-white border border-[#d1d1d1] rounded-lg p-6 hover:border-[#e07a30] hover:shadow-md transition-all"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin
                      className="h-5 w-5 text-[#e07a30] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-[family-name:var(--font-barlow-condensed)] text-xl font-bold text-[#2a2a2a] group-hover:text-[#e07a30] transition-colors">
                      {location.city}, {location.state}
                    </span>
                  </div>
                  <p className="text-sm text-[#6b6b6b] leading-relaxed flex-1">
                    {location.description}
                  </p>
                  <span className="mt-4 text-sm font-semibold text-[#e07a30] group-hover:underline">
                    View service area →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-10 bg-[#f4f4f4]">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="font-[family-name:var(--font-barlow-condensed)] text-2xl font-bold text-[#2a2a2a] mb-3">
            Don&apos;t See Your City?
          </h2>
          <p className="text-[#6b6b6b] mb-6">
            We serve many communities throughout the Western NC foothills beyond the cities
            listed above. Contact us and we&apos;ll let you know if we cover your area.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center justify-center px-6 py-3 bg-[#e07a30] text-white font-bold rounded-md hover:bg-[#c96820] transition-colors min-h-[44px]"
            >
              Call {BUSINESS.phone}
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 border-2 border-[#2a2a2a] text-[#2a2a2a] font-bold rounded-md hover:bg-[#2a2a2a] hover:text-white transition-colors min-h-[44px]"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
