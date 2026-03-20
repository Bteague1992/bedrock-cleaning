import type { Metadata } from "next"
import { CTABanner } from "@/components/sections/CTABanner"
import { StructuredData } from "@/components/seo/StructuredData"
import { getLocalBusinessSchema, getBreadcrumbSchema } from "@/lib/structured-data"
import { BUSINESS, SERVICES } from "@/lib/constants"
import { MapPin, CheckCircle2 } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: `Commercial Cleaning Lenoir NC | ${BUSINESS.name} | ${BUSINESS.phone}`,
  description:
    "Professional commercial cleaning in Lenoir, NC and Caldwell County. Office cleaning, medical and dental office cleaning, floor care. Licensed, bonded, insured. Call 828-261-6906.",
  alternates: { canonical: `${BUSINESS.website}/locations/lenoir-nc` },
  openGraph: {
    title: `Commercial Cleaning Lenoir NC | ${BUSINESS.name}`,
    description: "Professional commercial cleaning in Lenoir and Caldwell County, NC.",
    url: `${BUSINESS.website}/locations/lenoir-nc`,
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

export default function LenoirPage() {
  return (
    <>
      <StructuredData data={getLocalBusinessSchema("Lenoir")} />
      <StructuredData data={getBreadcrumbSchema([
        { name: "Home", url: BUSINESS.website },
        { name: "Locations", url: `${BUSINESS.website}/locations` },
        { name: "Lenoir, NC", url: `${BUSINESS.website}/locations/lenoir-nc` },
      ])} />

      <section className="bg-[#2a2a2a] text-white py-14 md:py-20">
        <div className="container mx-auto px-4">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center gap-2 text-sm text-[#d1d1d1]">
              <li><a href="/" className="hover:text-[#e07a30]">Home</a></li>
              <li aria-hidden="true">/</li>
              <li><a href="/locations" className="hover:text-[#e07a30]">Locations</a></li>
              <li aria-hidden="true">/</li>
              <li className="text-[#e07a30]" aria-current="page">Lenoir, NC</li>
            </ol>
          </nav>
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="h-6 w-6 text-[#e07a30]" aria-hidden="true" />
              <span className="text-[#e07a30] font-semibold text-sm uppercase tracking-wide">Lenoir, NC</span>
            </div>
            <h1 className="font-[family-name:var(--font-barlow-condensed)] text-4xl md:text-5xl font-extrabold mb-4">
              Commercial Cleaning Services in Lenoir, NC
            </h1>
            <p className="text-[#d1d1d1] text-lg max-w-2xl">
              Bedrock Commercial Cleaning serves Lenoir and Caldwell County with dependable,
              professional commercial cleaning for offices, medical practices, dental offices,
              and all types of businesses. We know the Lenoir community and take pride in
              supporting local businesses.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20" aria-labelledby="lenoir-content-heading">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-6">
              <h2 id="lenoir-content-heading" className="font-[family-name:var(--font-barlow-condensed)] text-3xl font-bold text-[#2a2a2a]">
                Serving Lenoir &amp; Caldwell County Businesses
              </h2>
              <p className="text-[#6b6b6b] leading-relaxed">
                Lenoir is the county seat of Caldwell County, nestled in the foothills
                below the Blue Ridge Mountains. The city&apos;s business community includes
                healthcare providers, professional offices, and a growing number of
                businesses that require consistent, professional cleaning services.
              </p>
              <p className="text-[#6b6b6b] leading-relaxed">
                Our team is experienced with the types of businesses found in Caldwell
                County — from the medical practices near Caldwell Memorial Hospital to
                the professional offices and retail businesses throughout the city.
                We provide the same high standard of service in Lenoir that we provide
                in every community we serve.
              </p>
              <ul className="space-y-3">
                {[
                  "Experienced with Caldwell County healthcare and professional settings",
                  "Flexible scheduling around your business hours",
                  "Consistent, trained cleaning staff",
                  "Licensed, bonded, and insured in North Carolina",
                  "Free quotes for any facility size or type",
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
                <h3 className="font-[family-name:var(--font-barlow-condensed)] text-lg font-bold text-[#2a2a2a] mb-3">Services in Lenoir</h3>
                <ul className="space-y-2">
                  {SERVICES.map((service) => (
                    <li key={service.slug}>
                      <Link href={service.href} className="text-sm text-[#e07a30] hover:underline font-medium">{service.title}</Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-[#2a2a2a] rounded-lg p-5 text-white">
                <h3 className="font-[family-name:var(--font-barlow-condensed)] text-lg font-bold mb-2">Get a Free Quote</h3>
                <p className="text-sm text-[#d1d1d1] mb-4">Serving Lenoir and Caldwell County.</p>
                <a href={BUSINESS.phoneHref} className="block text-center py-3 bg-[#e07a30] text-white font-bold rounded-md hover:bg-[#c96820] transition-colors min-h-[44px] leading-[20px]">Call {BUSINESS.phone}</a>
                <Link href="/contact" className="block text-center py-3 mt-2 border border-white/30 text-white font-semibold rounded-md hover:bg-white/10 transition-colors text-sm min-h-[44px] leading-[20px]">Request Quote Online</Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="py-10 bg-[#f4f4f4]" aria-labelledby="lenoir-areas-heading">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 id="lenoir-areas-heading" className="font-[family-name:var(--font-barlow-condensed)] text-2xl font-bold text-[#2a2a2a] mb-3">Coverage Area from Lenoir</h2>
          <p className="text-[#6b6b6b] text-sm">
            From Lenoir we serve Cajah&apos;s Mountain, Hudson,{" "}
            <Link href="/locations/granite-falls-nc" className="text-[#e07a30] hover:underline">Granite Falls</Link>,
            and surrounding Caldwell County communities, with access to{" "}
            <Link href="/locations/morganton-nc" className="text-[#e07a30] hover:underline">Morganton</Link>{" "}
            and <Link href="/locations/hickory-nc" className="text-[#e07a30] hover:underline">Hickory</Link> as well.
          </p>
        </div>
      </section>

      <CTABanner
        headline="Professional Cleaning for Lenoir Businesses"
        subtext="Get a free commercial cleaning quote for your Lenoir or Caldwell County business."
        primaryCTA={{ label: "Get a Free Quote", href: "/contact" }}
        secondaryCTA={{ label: `Call ${BUSINESS.phone}`, href: BUSINESS.phoneHref }}
        variant="orange"
      />
    </>
  )
}
