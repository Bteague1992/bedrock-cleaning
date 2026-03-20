import type { Metadata } from "next"
import { CTABanner } from "@/components/sections/CTABanner"
import { StructuredData } from "@/components/seo/StructuredData"
import { getLocalBusinessSchema, getBreadcrumbSchema } from "@/lib/structured-data"
import { BUSINESS, SERVICES } from "@/lib/constants"
import { MapPin, CheckCircle2 } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: `Commercial Cleaning Hickory NC | ${BUSINESS.name} | ${BUSINESS.phone}`,
  description:
    "Professional commercial cleaning services in Hickory, NC. Serving dental offices, medical practices, law firms, and all businesses in Catawba County. Licensed, bonded, insured. Call 828-261-6906.",
  alternates: {
    canonical: `${BUSINESS.website}/locations/hickory-nc`,
  },
  openGraph: {
    title: `Commercial Cleaning Hickory NC | ${BUSINESS.name}`,
    description: "Professional commercial cleaning services in Hickory and Catawba County, NC.",
    url: `${BUSINESS.website}/locations/hickory-nc`,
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

export default function HickoryPage() {
  const localBusiness = getLocalBusinessSchema("Hickory")
  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: BUSINESS.website },
    { name: "Locations", url: `${BUSINESS.website}/locations` },
    { name: "Hickory, NC", url: `${BUSINESS.website}/locations/hickory-nc` },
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
              <li className="text-[#e07a30]" aria-current="page">Hickory, NC</li>
            </ol>
          </nav>
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="h-6 w-6 text-[#e07a30]" aria-hidden="true" />
              <span className="text-[#e07a30] font-semibold text-sm uppercase tracking-wide">Hickory, NC</span>
            </div>
            <h1 className="font-[family-name:var(--font-barlow-condensed)] text-4xl md:text-5xl font-extrabold mb-4">
              Commercial Cleaning Services in Hickory, NC
            </h1>
            <p className="text-[#d1d1d1] text-lg max-w-2xl">
              Bedrock Commercial Cleaning is proud to serve the Hickory business community.
              As one of Western NC&apos;s largest cities, Hickory is home to a thriving mix of
              healthcare providers, professional offices, retail businesses, and industrial
              facilities — all of which deserve a clean, professional workspace.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20" aria-labelledby="hickory-content-heading">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-6">
              <h2 id="hickory-content-heading" className="font-[family-name:var(--font-barlow-condensed)] text-3xl font-bold text-[#2a2a2a]">
                Serving Hickory&apos;s Business Community
              </h2>
              <p className="text-[#6b6b6b] leading-relaxed">
                Hickory sits at the heart of Catawba County and serves as the economic
                hub of the Western Foothills region. The city&apos;s healthcare corridor along
                Tate Boulevard includes numerous medical and dental offices that require
                specialized cleaning beyond what general janitorial services provide.
                Bedrock Commercial Cleaning is equipped and trained to meet those standards.
              </p>
              <p className="text-[#6b6b6b] leading-relaxed">
                From the professional offices on Highway 70 to retail establishments in
                Valley Hills Mall and the surrounding corridors, we serve businesses of
                every size and type throughout the city. Our local presence means fast
                response times and consistent service you can count on.
              </p>
              <h3 className="font-[family-name:var(--font-barlow-condensed)] text-xl font-bold text-[#2a2a2a]">
                Why Hickory Businesses Choose Bedrock
              </h3>
              <ul className="space-y-3">
                {[
                  "Local team based in the Western NC area — not a franchise",
                  "Familiar with the professional standards required in Catawba County healthcare settings",
                  "After-hours and weekend scheduling available to minimize business disruption",
                  "Consistent staff — you see the same team every visit",
                  "Fully licensed, bonded, and insured in North Carolina",
                  "Free, no-obligation quotes for any size facility",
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
                  Services in Hickory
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
                <h3 className="font-[family-name:var(--font-barlow-condensed)] text-lg font-bold mb-2">
                  Get a Free Quote
                </h3>
                <p className="text-sm text-[#d1d1d1] mb-4">
                  Serving Hickory and all of Catawba County.
                </p>
                <a
                  href={BUSINESS.phoneHref}
                  className="block text-center py-3 bg-[#e07a30] text-white font-bold rounded-md hover:bg-[#c96820] transition-colors min-h-[44px] leading-[20px]"
                >
                  Call {BUSINESS.phone}
                </a>
                <Link
                  href="/contact"
                  className="block text-center py-3 mt-2 border border-white/30 text-white font-semibold rounded-md hover:bg-white/10 transition-colors text-sm min-h-[44px] leading-[20px]"
                >
                  Request Quote Online
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="py-10 bg-[#f4f4f4]" aria-labelledby="hickory-areas-heading">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 id="hickory-areas-heading" className="font-[family-name:var(--font-barlow-condensed)] text-2xl font-bold text-[#2a2a2a] mb-3">
            Coverage Area from Hickory
          </h2>
          <p className="text-[#6b6b6b] text-sm">
            From our Hickory service area we also cover{" "}
            <Link href="/locations/conover-nc" className="text-[#e07a30] hover:underline">Conover</Link>,{" "}
            <Link href="/locations/newton-nc" className="text-[#e07a30] hover:underline">Newton</Link>,{" "}
            <Link href="/locations/granite-falls-nc" className="text-[#e07a30] hover:underline">Granite Falls</Link>,{" "}
            <Link href="/locations/vale-nc" className="text-[#e07a30] hover:underline">Vale</Link>,
            and surrounding communities throughout Catawba County and the Piedmont Foothills region.
          </p>
        </div>
      </section>

      <CTABanner
        headline="Professional Cleaning for Hickory Businesses"
        subtext="Contact Bedrock Commercial Cleaning today for a free quote on office cleaning, dental office cleaning, medical cleaning, and more in the Hickory, NC area."
        primaryCTA={{ label: "Get a Free Quote", href: "/contact" }}
        secondaryCTA={{ label: `Call ${BUSINESS.phone}`, href: BUSINESS.phoneHref }}
        variant="orange"
      />
    </>
  )
}
