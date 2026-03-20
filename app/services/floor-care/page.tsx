import type { Metadata } from "next"
import { CTABanner } from "@/components/sections/CTABanner"
import { StructuredData } from "@/components/seo/StructuredData"
import { getServiceSchema, getBreadcrumbSchema } from "@/lib/structured-data"
import { BUSINESS } from "@/lib/constants"
import { Layers, CheckCircle2 } from "lucide-react"

export const metadata: Metadata = {
  title: "Commercial Floor Care Services in Hickory & Morganton NC",
  description:
    "Professional floor care services including stripping, waxing, buffing, and carpet cleaning for businesses across Hickory, Morganton, and Western NC. Call 828-261-6906.",
  alternates: {
    canonical: `${BUSINESS.website}/services/floor-care`,
  },
  openGraph: {
    title: "Commercial Floor Care Services in Hickory & Morganton NC | Bedrock Commercial Cleaning",
    description: "Professional floor care including stripping, waxing, buffing, and carpet cleaning across Western NC.",
    url: `${BUSINESS.website}/services/floor-care`,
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

export default function FloorCarePage() {
  const serviceSchema = getServiceSchema(
    "Commercial Floor Care",
    "Professional floor care services including stripping, waxing, buffing, and carpet cleaning for businesses in Hickory, Morganton, and Western NC.",
    `${BUSINESS.website}/services/floor-care`
  )
  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: BUSINESS.website },
    { name: "Services", url: `${BUSINESS.website}/services` },
    { name: "Floor Care", url: `${BUSINESS.website}/services/floor-care` },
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
              <li className="text-[#e07a30]" aria-current="page">Floor Care</li>
            </ol>
          </nav>
          <div className="max-w-3xl">
            <Layers className="h-8 w-8 text-[#e07a30] mb-4" aria-hidden="true" />
            <h1 className="font-[family-name:var(--font-barlow-condensed)] text-4xl md:text-5xl font-extrabold mb-4">
              Commercial Floor Care Services in Hickory &amp; Morganton NC
            </h1>
            <p className="text-[#d1d1d1] text-lg max-w-2xl">
              Your floors take the most abuse of any surface in your facility. Bedrock
              Commercial Cleaning provides professional floor care services to extend
              the life of your floors and keep your facility looking its best.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20" aria-labelledby="floor-services-heading">
        <div className="container mx-auto px-4">
          <h2 id="floor-services-heading" className="font-[family-name:var(--font-barlow-condensed)] text-3xl font-bold text-[#2a2a2a] mb-10 text-center">
            Floor Care Services We Provide
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              {
                title: "Stripping & Waxing",
                body: "We strip old wax buildup from hard floors and apply fresh finish coats to restore the original luster. Essential for VCT tile, vinyl composite, and other hard floor types that require periodic refinishing.",
              },
              {
                title: "Buffing & Burnishing",
                body: "High-speed buffing and burnishing brings a high-gloss shine to hard floors between stripping cycles. Perfect for lobbies, hallways, and high-traffic areas where appearance matters.",
              },
              {
                title: "Carpet Cleaning",
                body: "Hot water extraction (steam cleaning) removes deep-set dirt, allergens, and stains from commercial carpets. We service offices, lobbies, hallways, and conference rooms.",
              },
              {
                title: "Hard Floor Sweeping & Mopping",
                body: "Included in regular cleaning schedules — we sweep and damp mop hard floors at every visit to maintain their appearance and prevent dirt buildup.",
              },
              {
                title: "Tile & Grout Cleaning",
                body: "Commercial tile floors and grout lines are professionally cleaned to remove embedded dirt and restore the appearance of tiled surfaces in restrooms, kitchens, and entryways.",
              },
              {
                title: "Floor Scrubbing",
                body: "Industrial floor scrubbers remove stubborn dirt from hard floors more effectively than mop and bucket cleaning — ideal for warehouses, large facilities, and heavily trafficked areas.",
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

      <CTABanner
        headline="Get a Free Floor Care Quote"
        subtext="Tell us about your facility's flooring and we'll recommend the right care plan to keep your floors looking great."
        primaryCTA={{ label: "Request a Quote", href: "/contact" }}
        secondaryCTA={{ label: `Call ${BUSINESS.phone}`, href: BUSINESS.phoneHref }}
        variant="charcoal"
      />
    </>
  )
}
