import type { Metadata } from "next"
import { CTABanner } from "@/components/sections/CTABanner"
import { StructuredData } from "@/components/seo/StructuredData"
import { getLocalBusinessSchema, getBreadcrumbSchema } from "@/lib/structured-data"
import { BUSINESS, SERVICES } from "@/lib/constants"
import { MapPin, CheckCircle2 } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: `Commercial Cleaning Conover NC | ${BUSINESS.name} | ${BUSINESS.phone}`,
  description:
    "Professional commercial cleaning in Conover, NC. Office cleaning, janitorial services, medical and dental cleaning in Catawba County. Licensed, bonded, insured. Call 828-261-6906.",
  alternates: { canonical: `${BUSINESS.website}/locations/conover-nc` },
  openGraph: {
    title: `Commercial Cleaning Conover NC | ${BUSINESS.name}`,
    description: "Professional commercial cleaning in Conover and Catawba County, NC.",
    url: `${BUSINESS.website}/locations/conover-nc`,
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

export default function ConoverPage() {
  return (
    <>
      <StructuredData data={getLocalBusinessSchema("Conover")} />
      <StructuredData data={getBreadcrumbSchema([
        { name: "Home", url: BUSINESS.website },
        { name: "Locations", url: `${BUSINESS.website}/locations` },
        { name: "Conover, NC", url: `${BUSINESS.website}/locations/conover-nc` },
      ])} />

      <section className="bg-[#2a2a2a] text-white py-14 md:py-20">
        <div className="container mx-auto px-4">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center gap-2 text-sm text-[#d1d1d1]">
              <li><a href="/" className="hover:text-[#e07a30]">Home</a></li>
              <li aria-hidden="true">/</li>
              <li><a href="/locations" className="hover:text-[#e07a30]">Locations</a></li>
              <li aria-hidden="true">/</li>
              <li className="text-[#e07a30]" aria-current="page">Conover, NC</li>
            </ol>
          </nav>
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="h-6 w-6 text-[#e07a30]" aria-hidden="true" />
              <span className="text-[#e07a30] font-semibold text-sm uppercase tracking-wide">Conover, NC</span>
            </div>
            <h1 className="font-[family-name:var(--font-barlow-condensed)] text-4xl md:text-5xl font-extrabold mb-4">
              Commercial Cleaning Services in Conover, NC
            </h1>
            <p className="text-[#d1d1d1] text-lg max-w-2xl">
              Conover is a growing community in central Catawba County, situated between
              Hickory and Newton. Bedrock Commercial Cleaning provides professional
              janitorial and commercial cleaning services for businesses throughout
              Conover and the surrounding area.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20" aria-labelledby="conover-content-heading">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-6">
              <h2 id="conover-content-heading" className="font-[family-name:var(--font-barlow-condensed)] text-3xl font-bold text-[#2a2a2a]">
                Reliable Cleaning for Conover Businesses
              </h2>
              <p className="text-[#6b6b6b] leading-relaxed">
                Conover has seen strong commercial growth in recent years, with new
                retail establishments, medical offices, and professional services setting
                up along US-70 and throughout the city. As a business in Conover, you
                need cleaning services that understand the local market and can scale
                with your needs.
              </p>
              <p className="text-[#6b6b6b] leading-relaxed">
                Bedrock Commercial Cleaning works with businesses of all sizes in Conover —
                from small professional offices to larger commercial facilities. Our
                locally operated team provides the personalized service and consistency
                that national cleaning franchises simply can&apos;t match.
              </p>
              <h3 className="font-[family-name:var(--font-barlow-condensed)] text-xl font-bold text-[#2a2a2a]">
                Why Conover Businesses Choose Bedrock
              </h3>
              <ul className="space-y-3">
                {[
                  "Serving Conover and central Catawba County businesses",
                  "Professional cleaning for offices, retail, and medical facilities",
                  "Competitive pricing with no long-term contract requirements",
                  "After-hours scheduling available",
                  "Licensed, bonded, and insured in NC",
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
                <h3 className="font-[family-name:var(--font-barlow-condensed)] text-lg font-bold text-[#2a2a2a] mb-3">Services in Conover</h3>
                <ul className="space-y-2">
                  {SERVICES.map((s) => (
                    <li key={s.slug}><Link href={s.href} className="text-sm text-[#e07a30] hover:underline font-medium">{s.title}</Link></li>
                  ))}
                </ul>
              </div>
              <div className="bg-[#2a2a2a] rounded-lg p-5 text-white">
                <h3 className="font-[family-name:var(--font-barlow-condensed)] text-lg font-bold mb-2">Get a Free Quote</h3>
                <p className="text-sm text-[#d1d1d1] mb-4">Serving Conover and surrounding areas.</p>
                <a href={BUSINESS.phoneHref} className="block text-center py-3 bg-[#e07a30] text-white font-bold rounded-md hover:bg-[#c96820] transition-colors min-h-[44px] leading-[20px]">Call {BUSINESS.phone}</a>
                <Link href="/contact" className="block text-center py-3 mt-2 border border-white/30 text-white font-semibold rounded-md hover:bg-white/10 transition-colors text-sm min-h-[44px] leading-[20px]">Request Quote Online</Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="py-10 bg-[#f4f4f4]" aria-labelledby="conover-areas-heading">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 id="conover-areas-heading" className="font-[family-name:var(--font-barlow-condensed)] text-2xl font-bold text-[#2a2a2a] mb-3">
            Coverage Area from Conover
          </h2>
          <p className="text-[#6b6b6b] text-sm">
            From Conover we serve{" "}
            <Link href="/locations/newton-nc" className="text-[#e07a30] hover:underline">Newton</Link>,{" "}
            <Link href="/locations/hickory-nc" className="text-[#e07a30] hover:underline">Hickory</Link>,
            and businesses throughout central Catawba County.
          </p>
        </div>
      </section>

      <CTABanner
        headline="Professional Cleaning for Conover Businesses"
        subtext="Get a free commercial cleaning quote for your Conover business today."
        primaryCTA={{ label: "Get a Free Quote", href: "/contact" }}
        secondaryCTA={{ label: `Call ${BUSINESS.phone}`, href: BUSINESS.phoneHref }}
        variant="orange"
      />
    </>
  )
}
