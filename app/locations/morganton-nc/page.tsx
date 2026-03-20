import type { Metadata } from "next"
import { CTABanner } from "@/components/sections/CTABanner"
import { StructuredData } from "@/components/seo/StructuredData"
import { getLocalBusinessSchema, getBreadcrumbSchema } from "@/lib/structured-data"
import { BUSINESS, SERVICES } from "@/lib/constants"
import { MapPin, CheckCircle2 } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: `Commercial Cleaning Morganton NC | ${BUSINESS.name} | ${BUSINESS.phone}`,
  description:
    "Professional commercial cleaning services in Morganton, NC. Serving Burke County businesses including medical offices, dental practices, law firms, and more. Licensed, bonded, insured. Call 828-261-6906.",
  alternates: {
    canonical: `${BUSINESS.website}/locations/morganton-nc`,
  },
  openGraph: {
    title: `Commercial Cleaning Morganton NC | ${BUSINESS.name}`,
    description: "Professional commercial cleaning services in Morganton and Burke County, NC.",
    url: `${BUSINESS.website}/locations/morganton-nc`,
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

export default function MorgantonPage() {
  const localBusiness = getLocalBusinessSchema("Morganton")
  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: BUSINESS.website },
    { name: "Locations", url: `${BUSINESS.website}/locations` },
    { name: "Morganton, NC", url: `${BUSINESS.website}/locations/morganton-nc` },
  ])

  return (
    <>
      <StructuredData data={localBusiness} />
      <StructuredData data={breadcrumbs} />

      <section className="bg-[#2a2a2a] text-white py-14 md:py-20">
        <div className="container mx-auto px-4">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center gap-2 text-sm text-[#d1d1d1]">
              <li><a href="/" className="hover:text-[#e07a30]">Home</a></li>
              <li aria-hidden="true">/</li>
              <li><a href="/locations" className="hover:text-[#e07a30]">Locations</a></li>
              <li aria-hidden="true">/</li>
              <li className="text-[#e07a30]" aria-current="page">Morganton, NC</li>
            </ol>
          </nav>
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="h-6 w-6 text-[#e07a30]" aria-hidden="true" />
              <span className="text-[#e07a30] font-semibold text-sm uppercase tracking-wide">Morganton, NC</span>
            </div>
            <h1 className="font-[family-name:var(--font-barlow-condensed)] text-4xl md:text-5xl font-extrabold mb-4">
              Commercial Cleaning Services in Morganton, NC
            </h1>
            <p className="text-[#d1d1d1] text-lg max-w-2xl">
              Bedrock Commercial Cleaning serves the Burke County business community with
              professional, reliable commercial cleaning services. Morganton&apos;s growing
              healthcare sector, professional offices, and downtown business district all
              benefit from the consistent, high-quality cleaning that Bedrock provides.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20" aria-labelledby="morganton-content-heading">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-6">
              <h2 id="morganton-content-heading" className="font-[family-name:var(--font-barlow-condensed)] text-3xl font-bold text-[#2a2a2a]">
                Serving Morganton &amp; Burke County Businesses
              </h2>
              <p className="text-[#6b6b6b] leading-relaxed">
                As Burke County&apos;s county seat, Morganton is home to a diverse mix of
                businesses — from the Grace Ridge Retirement Community to the medical offices
                clustered around Valdese Hospital and throughout the city. The downtown
                business district features professional offices, law firms, and retail
                establishments that benefit from consistent professional cleaning.
              </p>
              <p className="text-[#6b6b6b] leading-relaxed">
                Bedrock Commercial Cleaning understands the pace of business in Morganton.
                We build our schedules around yours — cleaning after hours, before opening,
                or on weekends — so your clients and employees always arrive to a clean,
                professional environment.
              </p>
              <h3 className="font-[family-name:var(--font-barlow-condensed)] text-xl font-bold text-[#2a2a2a]">
                Why Morganton Businesses Choose Bedrock
              </h3>
              <ul className="space-y-3">
                {[
                  "Familiar with Burke County businesses and their specific cleaning needs",
                  "Healthcare-capable cleaning for Morganton medical and dental practices",
                  "Flexible scheduling that works around your business hours",
                  "Consistent crew — same professional faces every visit",
                  "Fully licensed, bonded, and insured throughout NC",
                  "Personal service from a locally operated company",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[#e07a30] shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-[#6b6b6b] text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="space-y-5">
              <div className="bg-[#f4f4f4] rounded-lg p-5 border border-[#d1d1d1]">
                <h3 className="font-[family-name:var(--font-barlow-condensed)] text-lg font-bold text-[#2a2a2a] mb-3">
                  Services in Morganton
                </h3>
                <ul className="space-y-2">
                  {SERVICES.map((service) => (
                    <li key={service.slug}>
                      <Link href={service.href} className="text-sm text-[#e07a30] hover:underline font-medium">
                        {service.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-[#2a2a2a] rounded-lg p-5 text-white">
                <h3 className="font-[family-name:var(--font-barlow-condensed)] text-lg font-bold mb-2">Get a Free Quote</h3>
                <p className="text-sm text-[#d1d1d1] mb-4">Serving Morganton and all of Burke County.</p>
                <a href={BUSINESS.phoneHref} className="block text-center py-3 bg-[#e07a30] text-white font-bold rounded-md hover:bg-[#c96820] transition-colors min-h-[44px] leading-[20px]">
                  Call {BUSINESS.phone}
                </a>
                <Link href="/contact" className="block text-center py-3 mt-2 border border-white/30 text-white font-semibold rounded-md hover:bg-white/10 transition-colors text-sm min-h-[44px] leading-[20px]">
                  Request Quote Online
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="py-10 bg-[#f4f4f4]" aria-labelledby="morganton-areas-heading">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 id="morganton-areas-heading" className="font-[family-name:var(--font-barlow-condensed)] text-2xl font-bold text-[#2a2a2a] mb-3">
            Coverage Area from Morganton
          </h2>
          <p className="text-[#6b6b6b] text-sm">
            From our Morganton service area, we also cover Valdese, Glen Alpine, Rutherford College,
            and surrounding Burke County communities, as well as neighboring areas extending toward{" "}
            <Link href="/locations/lenoir-nc" className="text-[#e07a30] hover:underline">Lenoir</Link>{" "}
            and <Link href="/locations/hickory-nc" className="text-[#e07a30] hover:underline">Hickory</Link>.
          </p>
        </div>
      </section>

      <CTABanner
        headline="Professional Cleaning for Morganton Businesses"
        subtext="Get a free quote for office cleaning, medical cleaning, dental cleaning, and more in Morganton and Burke County."
        primaryCTA={{ label: "Get a Free Quote", href: "/contact" }}
        secondaryCTA={{ label: `Call ${BUSINESS.phone}`, href: BUSINESS.phoneHref }}
        variant="orange"
      />
    </>
  )
}
