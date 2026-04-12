import type { Metadata } from "next"
import { CTABanner } from "@/components/sections/CTABanner"
import { StructuredData } from "@/components/seo/StructuredData"
import { getLocalBusinessSchema, getBreadcrumbSchema } from "@/lib/structured-data"
import { BUSINESS, SERVICES } from "@/lib/constants"
import { MapPin, CheckCircle2 } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: `Commercial Cleaning Vale NC | ${BUSINESS.name} | ${BUSINESS.phone}`,
  description:
    "Professional commercial cleaning in Vale, NC and Lincoln County. Office and facility cleaning services for businesses in the Vale area. Licensed, bonded, insured. Call 828-261-6906.",
  alternates: { canonical: `${BUSINESS.website}/locations/vale-nc` },
  openGraph: {
    title: `Commercial Cleaning Vale NC | ${BUSINESS.name}`,
    description: "Professional commercial cleaning in Vale and Lincoln County, NC.",
    url: `${BUSINESS.website}/locations/vale-nc`,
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

export default function ValePage() {
  return (
    <>
      <StructuredData data={getLocalBusinessSchema("Vale")} />
      <StructuredData data={getBreadcrumbSchema([
        { name: "Home", url: BUSINESS.website },
        { name: "Locations", url: `${BUSINESS.website}/locations` },
        { name: "Vale, NC", url: `${BUSINESS.website}/locations/vale-nc` },
      ])} />

      <section className="bg-[#2a2a2a] text-white py-14 md:py-20">
        <div className="container mx-auto px-4">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center gap-2 text-sm text-[#d1d1d1]">
              <li><a href="/" className="hover:text-[#e07a30]">Home</a></li>
              <li aria-hidden="true">/</li>
              <li><a href="/locations" className="hover:text-[#e07a30]">Locations</a></li>
              <li aria-hidden="true">/</li>
              <li className="text-[#e07a30]" aria-current="page">Vale, NC</li>
            </ol>
          </nav>
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="h-6 w-6 text-[#e07a30]" aria-hidden="true" />
              <span className="text-[#e07a30] font-semibold text-sm uppercase tracking-wide">Vale, NC</span>
            </div>
            <h1 className="font-[family-name:var(--font-barlow-condensed)] text-4xl md:text-5xl font-extrabold mb-4">
              Commercial Cleaning Services in Vale, NC
            </h1>
            <p className="text-[#d1d1d1] text-lg max-w-2xl">
              Vale is a small but growing community in Lincoln County, situated between
              Lincolnton and the Catawba County border. Bedrock Commercial Cleaning
              serves businesses throughout the Vale area with quality commercial
              cleaning services.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20" aria-labelledby="vale-content-heading">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-6">
              <h2 id="vale-content-heading" className="font-[family-name:var(--font-barlow-condensed)] text-3xl font-bold text-[#2a2a2a]">
                Commercial Cleaning in the Vale Area
              </h2>
              <p className="text-[#6b6b6b] leading-relaxed">
                Vale may be a smaller community, but the businesses here deserve the same
                level of professional cleaning service as any larger city. Bedrock
                Commercial Cleaning extends our full range of services to Vale and the
                surrounding Lincoln County area, with no minimum size or contract
                requirements that would exclude smaller businesses.
              </p>
              <p className="text-[#6b6b6b] leading-relaxed">
                We&apos;re familiar with the rural and suburban business environments throughout
                Lincoln County. Whether you run a professional office, a small medical
                practice, or any other type of commercial facility in or near Vale,
                we can build a cleaning plan that works for you.
              </p>
              <h3 className="font-[family-name:var(--font-barlow-condensed)] text-xl font-bold text-[#2a2a2a]">
                Why Vale Area Businesses Choose Bedrock
              </h3>
              <ul className="space-y-3">
                {[
                  "Serving Vale and Lincoln County businesses of all sizes",
                  "No minimum size requirements — we serve small and large facilities",
                  "Office, medical, and general commercial cleaning available",
                  "Flexible scheduling to fit your operation",
                  "Licensed, bonded, and insured throughout NC",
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
                <h3 className="font-[family-name:var(--font-barlow-condensed)] text-lg font-bold text-[#2a2a2a] mb-3">Services in Vale</h3>
                <ul className="space-y-2">
                  {SERVICES.map((s) => (
                    <li key={s.slug}><Link href={s.href} className="text-sm text-[#e07a30] hover:underline font-medium">{s.title}</Link></li>
                  ))}
                </ul>
              </div>
              <div className="bg-[#2a2a2a] rounded-lg p-5 text-white">
                <h3 className="font-[family-name:var(--font-barlow-condensed)] text-lg font-bold mb-2">Get a Free Quote</h3>
                <p className="text-sm text-[#d1d1d1] mb-4">Serving Vale and Lincoln County.</p>
                <a href={BUSINESS.phoneHref} className="block text-center py-3 bg-[#e07a30] text-white font-bold rounded-md hover:bg-[#c96820] transition-colors min-h-[44px] leading-[20px]">Call {BUSINESS.phone}</a>
                <Link href="/contact" className="block text-center py-3 mt-2 border border-white/30 text-white font-semibold rounded-md hover:bg-white/10 transition-colors text-sm min-h-[44px] leading-[20px]">Request Quote Online</Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="py-10 bg-[#f4f4f4]" aria-labelledby="vale-areas-heading">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 id="vale-areas-heading" className="font-[family-name:var(--font-barlow-condensed)] text-2xl font-bold text-[#2a2a2a] mb-3">
            Coverage Area from Vale
          </h2>
          <p className="text-[#6b6b6b] text-sm">
            From Vale we serve{" "}
            <Link href="/locations/lincolnton-nc" className="text-[#e07a30] hover:underline">Lincolnton</Link>,{" "}
            <Link href="/locations/conover-nc" className="text-[#e07a30] hover:underline">Conover</Link>,
            and surrounding communities in Lincoln and Catawba counties.
          </p>
        </div>
      </section>

      <CTABanner
        headline="Professional Cleaning for Vale Area Businesses"
        subtext="Contact Bedrock Commercial Cleaning for a free quote in Vale and Lincoln County, NC."
        primaryCTA={{ label: "Get a Free Quote", href: "/contact" }}
        secondaryCTA={{ label: `Call ${BUSINESS.phone}`, href: BUSINESS.phoneHref }}
        variant="orange"
      />
    </>
  )
}
