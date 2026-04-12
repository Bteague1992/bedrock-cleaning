import type { Metadata } from "next"
import { CTABanner } from "@/components/sections/CTABanner"
import { StructuredData } from "@/components/seo/StructuredData"
import { getServiceSchema, getBreadcrumbSchema, getFAQSchema } from "@/lib/structured-data"
import { BUSINESS, LOCATIONS } from "@/lib/constants"
import Link from "next/link"
import { Hammer, CheckCircle2 } from "lucide-react"

export const metadata: Metadata = {
  title: "Post-Construction Cleanup Services in Hickory & Morganton NC",
  description:
    "Professional post-construction and renovation cleanup for commercial buildings across Hickory, Morganton, and Western NC. We remove debris, dust, and construction residue to make your space move-in ready. Call 828-261-6906.",
  alternates: {
    canonical: `${BUSINESS.website}/services/post-construction-cleanup`,
  },
  openGraph: {
    title: "Post-Construction Cleanup Services in Hickory & Morganton NC | Bedrock Commercial Cleaning",
    description: "Professional post-construction and renovation cleanup for commercial spaces across Western NC.",
    url: `${BUSINESS.website}/services/post-construction-cleanup`,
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

const faqs = [
  {
    question: "What does post-construction cleanup include?",
    answer:
      "Our post-construction cleanup covers removal of construction dust and debris, cleaning of all surfaces including windows, floors, counters, and fixtures, vacuuming of vents and ledges, and a final polish to make the space ready for occupancy.",
  },
  {
    question: "Can you clean after a renovation while other work is still finishing up?",
    answer:
      "We can coordinate a phased cleanup where we complete initial rough cleaning while finishing work continues, then perform a final detail clean once all trades are done. Contact us to discuss your project timeline.",
  },
  {
    question: "Do you handle drywall dust cleanup?",
    answer:
      "Yes. Drywall dust is one of the most challenging aspects of post-construction cleanup and we have the equipment and process to remove it thoroughly from all surfaces, including air vents, light fixtures, and window sills.",
  },
  {
    question: "How long does post-construction cleanup take?",
    answer:
      "Timeline depends on the size of the space and the extent of the work done. A typical office buildout of 2,000–5,000 sq ft usually takes one to two days. We'll give you an estimate after reviewing the scope.",
  },
]

export default function PostConstructionCleanupPage() {
  const serviceSchema = getServiceSchema(
    "Post-Construction Cleanup",
    "Thorough post-construction and renovation cleanup to make newly built or remodeled commercial spaces move-in ready across Hickory, Morganton, and Western NC.",
    `${BUSINESS.website}/services/post-construction-cleanup`
  )
  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: BUSINESS.website },
    { name: "Services", url: `${BUSINESS.website}/services` },
    { name: "Post-Construction Cleanup", url: `${BUSINESS.website}/services/post-construction-cleanup` },
  ])
  const faqSchema = getFAQSchema(faqs)

  return (
    <>
      <StructuredData data={serviceSchema} />
      <StructuredData data={breadcrumbs} />
      <StructuredData data={faqSchema} />

      <section className="bg-[#2a2a2a] text-white py-14 md:py-20">
        <div className="container mx-auto px-4">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center gap-2 text-sm text-[#d1d1d1]">
              <li><a href="/" className="hover:text-[#e07a30]">Home</a></li>
              <li aria-hidden="true">/</li>
              <li><a href="/services" className="hover:text-[#e07a30]">Services</a></li>
              <li aria-hidden="true">/</li>
              <li className="text-[#e07a30]" aria-current="page">Post-Construction Cleanup</li>
            </ol>
          </nav>
          <div className="max-w-3xl">
            <Hammer className="h-8 w-8 text-[#e07a30] mb-4" aria-hidden="true" />
            <h1 className="font-[family-name:var(--font-barlow-condensed)] text-4xl md:text-5xl font-extrabold mb-4">
              Post-Construction Cleanup in Hickory &amp; Morganton NC
            </h1>
            <p className="text-[#d1d1d1] text-lg max-w-2xl">
              After construction or renovation wraps up, the real work begins. Bedrock
              Commercial Cleaning provides thorough post-construction cleanup for commercial
              buildings across Western NC — removing debris, dust, and residue so your
              space is ready for business.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20" aria-labelledby="postconstruction-services-heading">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2
            id="postconstruction-services-heading"
            className="font-[family-name:var(--font-barlow-condensed)] text-3xl font-bold text-[#2a2a2a] mb-10 text-center"
          >
            What&apos;s Included in Post-Construction Cleanup
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "Construction Dust & Debris Removal",
                body: "We remove all visible construction dust from every surface — walls, ceilings, floors, windowsills, vents, and light fixtures. Drywall dust is a specialty; we have the equipment to capture it thoroughly.",
              },
              {
                title: "Window & Glass Cleaning",
                body: "Construction leaves paint overspray, caulk residue, and adhesive on glass surfaces. We clean all interior glass to a streak-free finish so your new space makes the right impression.",
              },
              {
                title: "Floor Cleaning & Protection",
                body: "Whether your new floors are hardwood, LVP, tile, or carpet, we clean according to the manufacturer's requirements. We remove construction adhesive, grout haze, and debris without damaging finished surfaces.",
              },
              {
                title: "Fixture & Millwork Detailing",
                body: "New cabinetry, trim, fixtures, and hardware get a thorough wipe-down to remove dust, fingerprints, stickers, and installation residue. Every detail is addressed before your team moves in.",
              },
              {
                title: "HVAC Vent & Return Cleaning",
                body: "Construction dust accumulates in vents and returns. We vacuum and wipe all registers to prevent your HVAC system from redistributing debris once it's turned on.",
              },
              {
                title: "Final Walkthrough & Touch-Up",
                body: "We do a complete walkthrough before signing off, addressing any spots missed and ensuring the space meets your move-in standard. You don't accept the space until you're satisfied.",
              },
            ].map((item) => (
              <article key={item.title} className="bg-white border border-[#d1d1d1] rounded-lg p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[#e07a30] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-[family-name:var(--font-barlow-condensed)] text-lg font-bold text-[#2a2a2a] mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#6b6b6b] leading-relaxed">{item.body}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 bg-[#f4f4f4]" aria-labelledby="postconstruction-faq-heading">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2
            id="postconstruction-faq-heading"
            className="font-[family-name:var(--font-barlow-condensed)] text-2xl font-bold text-[#2a2a2a] mb-6"
          >
            Common Questions
          </h2>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details key={faq.question} className="bg-white border border-[#d1d1d1] rounded-lg">
                <summary className="px-5 py-4 font-semibold text-[#2a2a2a] cursor-pointer text-sm">
                  {faq.question}
                </summary>
                <p className="px-5 pb-4 text-sm text-[#6b6b6b] leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-10 bg-[#f4f4f4]" aria-labelledby="postconstruction-areas-heading">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2
            id="postconstruction-areas-heading"
            className="font-[family-name:var(--font-barlow-condensed)] text-2xl font-bold text-[#2a2a2a] mb-3"
          >
            Post-Construction Cleanup Service Areas
          </h2>
          <p className="text-[#6b6b6b] text-sm mb-4">
            We serve contractors and property owners throughout the Western NC foothills region.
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
        headline="Get a Post-Construction Cleanup Quote"
        subtext="Tell us about your project and we'll give you a free quote. We serve contractors and property owners throughout Western NC."
        primaryCTA={{ label: "Request a Quote", href: "/contact" }}
        secondaryCTA={{ label: `Call ${BUSINESS.phone}`, href: BUSINESS.phoneHref }}
        variant="orange"
      />
    </>
  )
}