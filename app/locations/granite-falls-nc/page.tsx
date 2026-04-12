import type { Metadata } from "next"
import { CTABanner } from "@/components/sections/CTABanner"
import { StructuredData } from "@/components/seo/StructuredData"
import { getLocalBusinessSchema, getBreadcrumbSchema } from "@/lib/structured-data"
import { BUSINESS, SERVICES } from "@/lib/constants"
import { MapPin, CheckCircle2 } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: `Commercial Cleaning Granite Falls NC | ${BUSINESS.name} | ${BUSINESS.phone}`,
  description:
    "Professional commercial cleaning in Granite Falls, NC. Office and facility cleaning for Caldwell County businesses. Licensed, bonded, insured. Call 828-261-6906.",
  alternates: { canonical: `${BUSINESS.website}/locations/granite-falls-nc` },
  openGraph: {
    title: `Commercial Cleaning Granite Falls NC | ${BUSINESS.name}`,
    description: "Professional commercial cleaning in Granite Falls and Caldwell County, NC.",
    url: `${BUSINESS.website}/locations/granite-falls-nc`,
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

export default function GraniteFallsPage() {
  return (
    <>
      <StructuredData data={getLocalBusinessSchema("Granite Falls")} />
      <StructuredData data={getBreadcrumbSchema([
        { name: "Home", url: BUSINESS.website },
        { name: "Locations", url: `${BUSINESS.website}/locations` },
        { name: "Granite Falls, NC", url: `${BUSINESS.website}/locations/granite-falls-nc` },
      ])} />

      <section className="bg-[#2a2a2a] text-white py-14 md:py-20">
        <div className="container mx-auto px-4">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center gap-2 text-sm text-[#d1d1d1]">
              <li><a href="/" className="hover:text-[#e07a30]">Home</a></li>
              <li aria-hidden="true">/</li>
              <li><a href="/locations" className="hover:text-[#e07a30]">Locations</a></li>
              <li aria-hidden="true">/</li>
              <li className="text-[#e07a30]" aria-current="page">Granite Falls, NC</li>
            </ol>
          </nav>
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="h-6 w-6 text-[#e07a30]" aria-hidden="true" />
              <span className="text-[#e07a30] font-semibold text-sm uppercase tracking-wide">Granite Falls, NC</span>
            </div>
            <h1 className="font-[family-name:var(--font-barlow-condensed)] text-4xl md:text-5xl font-extrabold mb-4">
              Commercial Cleaning Services in Granite Falls, NC
            </h1>
            <p className="text-[#d1d1d1] text-lg max-w-2xl">
              Granite Falls is a thriving community in Caldwell County with a growing
              commercial base. Bedrock Commercial Cleaning brings professional, reliable
              office and facility cleaning services to businesses throughout Granite Falls
              and the surrounding area.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20" aria-labelledby="granite-falls-content-heading">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-6">
              <h2 id="granite-falls-content-heading" className="font-[family-name:var(--font-barlow-condensed)] text-3xl font-bold text-[#2a2a2a]">
                Professional Cleaning for Granite Falls Area Businesses
              </h2>
              <p className="text-[#6b6b6b] leading-relaxed">
                Located along the South Fork of the Catawba River, Granite Falls has
                developed a diverse business community along NC-321 and throughout the
                town. Whether you operate a professional office, a medical practice,
                or a retail establishment in Granite Falls, Bedrock Commercial Cleaning
                can provide the consistent, professional cleaning your business requires.
              </p>
              <p className="text-[#6b6b6b] leading-relaxed">
                Our team works with Granite Falls businesses on schedules that fit your
                operation — whether that&apos;s daily cleaning, a few times per week, or
                periodic deep cleaning. We&apos;re flexible, local, and committed to the
                quality of our work.
              </p>
              <h3 className="font-[family-name:var(--font-barlow-condensed)] text-xl font-bold text-[#2a2a2a]">
                Why Granite Falls Businesses Choose Bedrock
              </h3>
              <ul className="space-y-3">
                {[
                  "Serving Granite Falls and surrounding Caldwell County areas",
                  "Flexible cleaning schedules for all business types",
                  "Medical and office cleaning experience",
                  "Consistent, professional staff",
                  "Fully licensed, bonded, and insured",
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
                <h3 className="font-[family-name:var(--font-barlow-condensed)] text-lg font-bold text-[#2a2a2a] mb-3">Services in Granite Falls</h3>
                <ul className="space-y-2">
                  {SERVICES.map((s) => (
                    <li key={s.slug}><Link href={s.href} className="text-sm text-[#e07a30] hover:underline font-medium">{s.title}</Link></li>
                  ))}
                </ul>
              </div>
              <div className="bg-[#2a2a2a] rounded-lg p-5 text-white">
                <h3 className="font-[family-name:var(--font-barlow-condensed)] text-lg font-bold mb-2">Get a Free Quote</h3>
                <p className="text-sm text-[#d1d1d1] mb-4">Serving Granite Falls area businesses.</p>
                <a href={BUSINESS.phoneHref} className="block text-center py-3 bg-[#e07a30] text-white font-bold rounded-md hover:bg-[#c96820] transition-colors min-h-[44px] leading-[20px]">Call {BUSINESS.phone}</a>
                <Link href="/contact" className="block text-center py-3 mt-2 border border-white/30 text-white font-semibold rounded-md hover:bg-white/10 transition-colors text-sm min-h-[44px] leading-[20px]">Request Quote Online</Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="py-10 bg-[#f4f4f4]" aria-labelledby="granite-falls-areas-heading">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 id="granite-falls-areas-heading" className="font-[family-name:var(--font-barlow-condensed)] text-2xl font-bold text-[#2a2a2a] mb-3">
            Coverage Area from Granite Falls
          </h2>
          <p className="text-[#6b6b6b] text-sm">
            From Granite Falls we serve{" "}
            <Link href="/locations/lenoir-nc" className="text-[#e07a30] hover:underline">Lenoir</Link>,{" "}
            <Link href="/locations/hickory-nc" className="text-[#e07a30] hover:underline">Hickory</Link>,
            and businesses throughout Caldwell County and the surrounding foothills region.
          </p>
        </div>
      </section>

      <CTABanner
        headline="Professional Cleaning for Granite Falls Businesses"
        subtext="Contact us today for a free commercial cleaning quote in Granite Falls, NC."
        primaryCTA={{ label: "Get a Free Quote", href: "/contact" }}
        secondaryCTA={{ label: `Call ${BUSINESS.phone}`, href: BUSINESS.phoneHref }}
        variant="orange"
      />
    </>
  )
}
