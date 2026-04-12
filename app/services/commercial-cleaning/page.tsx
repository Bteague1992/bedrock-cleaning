import type { Metadata } from "next"
import { CTABanner } from "@/components/sections/CTABanner"
import { StructuredData } from "@/components/seo/StructuredData"
import { getServiceSchema, getBreadcrumbSchema } from "@/lib/structured-data"
import { BUSINESS, LOCATIONS } from "@/lib/constants"
import { Store, CheckCircle2 } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Commercial Cleaning Services in Hickory & Morganton NC",
  description:
    "Professional commercial cleaning for retail, law firms, restaurants, warehouses, and all business types across Hickory, Morganton, and Western NC. Licensed, bonded, insured. Call 828-261-6906.",
  alternates: {
    canonical: `${BUSINESS.website}/services/commercial-cleaning`,
  },
  openGraph: {
    title: "Commercial Cleaning Services in Hickory & Morganton NC | Bedrock Commercial Cleaning",
    description: "Professional commercial cleaning for all business types across Western NC.",
    url: `${BUSINESS.website}/services/commercial-cleaning`,
    images: [
      {
        url: '/images/bedrock-commercial-cleaning-logo-2.png',
        width: 1200,
        height: 630,
        alt: 'Bedrock Commercial Cleaning',
      },
    ],
  },
}

export default function CommercialCleaningPage() {
  const serviceSchema = getServiceSchema(
    "Commercial Cleaning",
    "Professional commercial cleaning for retail, law firms, restaurants, warehouses, and all business types across Hickory, Morganton, and Western NC.",
    `${BUSINESS.website}/services/commercial-cleaning`
  )
  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: BUSINESS.website },
    { name: "Services", url: `${BUSINESS.website}/services` },
    { name: "Commercial Cleaning", url: `${BUSINESS.website}/services/commercial-cleaning` },
  ])

  const businessTypes = [
    "Law Firms & Professional Offices",
    "Retail Stores & Showrooms",
    "Restaurants & Food Service",
    "Warehouses & Industrial",
    "Banks & Financial Institutions",
    "Insurance Offices",
    "Real Estate Offices",
    "Fitness Centers & Studios",
    "Churches & Non-Profits",
    "Government & Municipal Buildings",
    "Educational Facilities",
    "Property Management",
  ]

  return (
    <>
      <StructuredData data={serviceSchema} />
      <StructuredData data={breadcrumbs} />

      <section className="bg-[#2a2a2a] text-white py-14 md:py-20">
        <div className="container mx-auto px-4">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center gap-2 text-sm text-[#d1d1d1]">
              <li><a href="/" className="hover:text-[#e07a30]">Home</a></li>
              <li aria-hidden="true">/</li>
              <li><a href="/services" className="hover:text-[#e07a30]">Services</a></li>
              <li aria-hidden="true">/</li>
              <li className="text-[#e07a30]" aria-current="page">Commercial Cleaning</li>
            </ol>
          </nav>
          <div className="max-w-3xl">
            <Store className="h-8 w-8 text-[#e07a30] mb-4" aria-hidden="true" />
            <h1 className="font-[family-name:var(--font-barlow-condensed)] text-4xl md:text-5xl font-extrabold mb-4">
              Commercial Cleaning Services in Hickory &amp; Morganton NC
            </h1>
            <p className="text-[#d1d1d1] text-lg max-w-2xl">
              From retail spaces and law firms to warehouses and restaurants, Bedrock
              Commercial Cleaning serves all types of commercial businesses across
              Western North Carolina with professional, reliable cleaning services.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20" aria-labelledby="commercial-types-heading">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 id="commercial-types-heading" className="font-[family-name:var(--font-barlow-condensed)] text-3xl font-bold text-[#2a2a2a] mb-4 text-center">
            Industries &amp; Business Types We Serve
          </h2>
          <p className="text-[#6b6b6b] text-center mb-10 max-w-2xl mx-auto">
            No matter what type of business you operate, we have the training and
            resources to keep your facility clean, safe, and professional.
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3" role="list">
            {businessTypes.map((type) => (
              <li key={type} className="flex items-center gap-2.5 bg-white border border-[#d1d1d1] rounded-md px-4 py-3">
                <CheckCircle2 className="h-4 w-4 text-[#e07a30] shrink-0" aria-hidden="true" />
                <span className="text-sm font-medium text-[#2a2a2a]">{type}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-10 bg-[#f4f4f4]" aria-labelledby="commercial-areas-heading">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2
            id="commercial-areas-heading"
            className="font-[family-name:var(--font-barlow-condensed)] text-2xl font-bold text-[#2a2a2a] mb-3"
          >
            Commercial Cleaning Service Areas
          </h2>
          <p className="text-[#6b6b6b] text-sm mb-4">
            We serve businesses of all types throughout the Western NC foothills region.
          </p>
          <ul className="flex flex-wrap gap-2" role="list">
            {LOCATIONS.map((location) => (
              <li key={location.slug}>
                <Link
                  href={location.href}
                  className="inline-flex items-center px-3 py-1.5 bg-white border border-[#d1d1d1] rounded-md text-sm text-[#2a2a2a] hover:border-[#e07a30] hover:text-[#e07a30] transition-colors"
                >
                  {location.city}, {location.state}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTABanner
        headline="Get a Free Commercial Cleaning Quote"
        subtext="Tell us about your facility and we'll build a cleaning plan that fits your schedule and budget."
        primaryCTA={{ label: "Request a Quote", href: "/contact" }}
        secondaryCTA={{ label: `Call ${BUSINESS.phone}`, href: BUSINESS.phoneHref }}
        variant="orange"
      />
    </>
  )
}
