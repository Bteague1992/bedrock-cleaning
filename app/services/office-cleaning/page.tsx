import type { Metadata } from "next"
import { CTABanner } from "@/components/sections/CTABanner"
import { StructuredData } from "@/components/seo/StructuredData"
import { getServiceSchema, getBreadcrumbSchema } from "@/lib/structured-data"
import { BUSINESS, LOCATIONS } from "@/lib/constants"
import { Building2, CheckCircle2 } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Office Cleaning Services in Hickory & Morganton NC",
  description:
    "Professional office cleaning services for businesses of all sizes in Hickory, Morganton, Lenoir, and Western NC. Flexible scheduling, consistent staff, licensed and insured. Call 828-261-6906.",
  alternates: {
    canonical: `${BUSINESS.website}/services/office-cleaning`,
  },
  openGraph: {
    title: "Office Cleaning Services in Hickory & Morganton NC | Bedrock Commercial Cleaning",
    description: "Professional office cleaning for businesses of all sizes across Western NC.",
    url: `${BUSINESS.website}/services/office-cleaning`,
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

export default function OfficeCleaningPage() {
  const serviceSchema = getServiceSchema(
    "Office Cleaning",
    "Professional office cleaning services for businesses of all sizes in Hickory, Morganton, and Western NC. Flexible scheduling, consistent staff, licensed and insured.",
    `${BUSINESS.website}/services/office-cleaning`
  )
  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: BUSINESS.website },
    { name: "Services", url: `${BUSINESS.website}/services` },
    { name: "Office Cleaning", url: `${BUSINESS.website}/services/office-cleaning` },
  ])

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
              <li className="text-[#e07a30]" aria-current="page">Office Cleaning</li>
            </ol>
          </nav>
          <div className="max-w-3xl">
            <Building2 className="h-8 w-8 text-[#e07a30] mb-4" aria-hidden="true" />
            <h1 className="font-[family-name:var(--font-barlow-condensed)] text-4xl md:text-5xl font-extrabold mb-4">
              Office Cleaning Services in Hickory &amp; Morganton NC
            </h1>
            <p className="text-[#d1d1d1] text-lg max-w-2xl">
              A clean office signals to your employees and clients that you take your
              business seriously. Bedrock Commercial Cleaning provides professional,
              consistent office cleaning for businesses of all sizes across Western NC.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20" aria-labelledby="office-services-heading">
        <div className="container mx-auto px-4">
          <h2 id="office-services-heading" className="font-[family-name:var(--font-barlow-condensed)] text-3xl font-bold text-[#2a2a2a] mb-10 text-center">
            What&apos;s Included in Our Office Cleaning
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              {
                title: "Common Areas & Lobbies",
                body: "Reception areas, lobbies, break rooms, and common spaces are vacuumed, mopped, dusted, and sanitized. We clean furniture, glass surfaces, and high-touch areas like door handles and light switches.",
              },
              {
                title: "Private Offices & Workstations",
                body: "Desks, surfaces, and equipment are dusted. Floors are vacuumed or mopped. Trash and recycling are emptied. We respect personal workspaces and private property.",
              },
              {
                title: "Restroom Cleaning & Restocking",
                body: "All restrooms are fully cleaned and disinfected — toilets, sinks, mirrors, floors, and fixtures. We restock soap, paper towels, and toilet paper as part of standard service.",
              },
              {
                title: "Kitchen & Break Room",
                body: "Countertops, sinks, appliance exteriors, and tables are cleaned and sanitized. Trash is emptied and new liners installed. Floors are swept and mopped.",
              },
              {
                title: "Floor Care",
                body: "Carpet vacuuming, hard floor sweeping and mopping are included in regular office cleaning. Deep floor care services (stripping, waxing, buffing) are available as add-ons.",
              },
              {
                title: "Flexible Scheduling",
                body: "We work around your business hours. Most office cleaning is done in the evenings after your team leaves, or early morning before they arrive. Daily, weekly, or custom schedules available.",
              },
            ].map((item) => (
              <article key={item.title} className="bg-white border border-[#d1d1d1] rounded-lg p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[#e07a30] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-[family-name:var(--font-barlow-condensed)] text-lg font-bold text-[#2a2a2a] mb-1">{item.title}</h3>
                    <p className="text-sm text-[#6b6b6b] leading-relaxed">{item.body}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-10 bg-[#f4f4f4]" aria-labelledby="office-areas-heading">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2
            id="office-areas-heading"
            className="font-[family-name:var(--font-barlow-condensed)] text-2xl font-bold text-[#2a2a2a] mb-3"
          >
            Office Cleaning Service Areas
          </h2>
          <p className="text-[#6b6b6b] text-sm mb-4">
            We provide professional office cleaning to businesses throughout the Western NC foothills region.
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
        headline="Get a Free Office Cleaning Quote"
        subtext="Let us put together a cleaning plan that keeps your office spotless without disrupting your workday."
        primaryCTA={{ label: "Request a Quote", href: "/contact" }}
        secondaryCTA={{ label: `Call ${BUSINESS.phone}`, href: BUSINESS.phoneHref }}
        variant="charcoal"
      />
    </>
  )
}
