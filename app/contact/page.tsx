import type { Metadata } from "next"
import { Phone, Mail, Clock, MapPin } from "lucide-react"
import { QuoteForm } from "@/components/forms/QuoteForm"
import { StructuredData } from "@/components/seo/StructuredData"
import { getBreadcrumbSchema, getFAQSchema } from "@/lib/structured-data"
import { BUSINESS, FAQS } from "@/lib/constants"

export const metadata: Metadata = {
  title: "Get a Free Commercial Cleaning Quote | Contact Us",
  description:
    "Request a free commercial cleaning quote for your Hickory, Morganton, or Western NC business. Call 828-261-6906 or fill out our online form. We respond within one business day.",
  alternates: {
    canonical: `${BUSINESS.website}/contact`,
  },
  openGraph: {
    title: "Get a Free Commercial Cleaning Quote | Bedrock Commercial Cleaning",
    description:
      "Contact Bedrock Commercial Cleaning for a free quote. Call 828-261-6906 or fill out our online form.",
    url: `${BUSINESS.website}/contact`,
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

export default function ContactPage() {
  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: BUSINESS.website },
    { name: "Contact", url: `${BUSINESS.website}/contact` },
  ])
  const faqSchema = getFAQSchema(FAQS)

  return (
    <>
      <StructuredData data={breadcrumbs} />
      <StructuredData data={faqSchema} />

      {/* Hero */}
      <section className="bg-[#2a2a2a] text-white py-14 md:py-20">
        <div className="container mx-auto px-4">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center gap-2 text-sm text-[#d1d1d1]">
              <li><a href="/" className="hover:text-[#e07a30]">Home</a></li>
              <li aria-hidden="true">/</li>
              <li className="text-[#e07a30]" aria-current="page">Contact</li>
            </ol>
          </nav>
          <div className="max-w-3xl">
            <h1 className="font-[family-name:var(--font-barlow-condensed)] text-4xl md:text-5xl font-extrabold mb-4">
              Get a Free Commercial Cleaning Quote
            </h1>
            <p className="text-[#d1d1d1] text-lg max-w-2xl">
              Fill out the form below and we&apos;ll follow up with a custom quote for your
              facility. For faster service, call us directly at{" "}
              <a href={BUSINESS.phoneHref} className="text-[#e07a30] font-semibold hover:underline">
                {BUSINESS.phone}
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Contact section */}
      <section className="py-14 md:py-20" aria-labelledby="contact-form-heading">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 max-w-5xl mx-auto">
            {/* Form */}
            <div className="lg:col-span-2">
              <h2 id="contact-form-heading" className="font-[family-name:var(--font-barlow-condensed)] text-2xl font-bold text-[#2a2a2a] mb-6">
                Request a Quote
              </h2>
              <QuoteForm />
            </div>

            {/* Contact info sidebar */}
            <aside className="space-y-5">
              <div className="bg-[#f4f4f4] rounded-lg p-5 border border-[#d1d1d1]">
                <h2 className="font-[family-name:var(--font-barlow-condensed)] text-lg font-bold text-[#2a2a2a] mb-4">
                  Contact Information
                </h2>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Phone className="h-4 w-4 text-[#e07a30]" aria-hidden="true" />
                      <span className="text-xs font-bold uppercase tracking-wide text-[#6b6b6b]">Phone</span>
                    </div>
                    <a
                      href={BUSINESS.phoneHref}
                      className="text-[#2a2a2a] font-semibold hover:text-[#e07a30] transition-colors text-lg"
                    >
                      {BUSINESS.phone}
                    </a>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Mail className="h-4 w-4 text-[#e07a30]" aria-hidden="true" />
                      <span className="text-xs font-bold uppercase tracking-wide text-[#6b6b6b]">Email</span>
                    </div>
                    <a
                      href={BUSINESS.emailHref}
                      className="text-[#2a2a2a] font-semibold hover:text-[#e07a30] transition-colors text-sm break-all"
                    >
                      {BUSINESS.email}
                    </a>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Clock className="h-4 w-4 text-[#e07a30]" aria-hidden="true" />
                      <span className="text-xs font-bold uppercase tracking-wide text-[#6b6b6b]">Hours</span>
                    </div>
                    <p className="text-[#2a2a2a] font-semibold">{BUSINESS.hours}</p>
                    <p className="text-xs text-[#6b6b6b] mt-0.5">Cleaning services available after hours by arrangement</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <MapPin className="h-4 w-4 text-[#e07a30]" aria-hidden="true" />
                      <span className="text-xs font-bold uppercase tracking-wide text-[#6b6b6b]">Service Area</span>
                    </div>
                    <p className="text-sm text-[#2a2a2a]">
                      Hickory, Morganton, Lenoir, Newton, Conover, Lincolnton, Granite Falls, Vale &amp; surrounding areas
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-[#2a2a2a] rounded-lg p-5 text-white">
                <h3 className="font-[family-name:var(--font-barlow-condensed)] text-base font-bold mb-2">Prefer to Talk?</h3>
                <p className="text-sm text-[#d1d1d1] mb-4">
                  Call us directly and we can discuss your cleaning needs and give you a rough estimate on the spot.
                </p>
                <a
                  href={BUSINESS.phoneHref}
                  className="flex items-center justify-center gap-2 w-full py-3 bg-[#e07a30] text-white font-bold rounded-md hover:bg-[#c96820] transition-colors min-h-[44px]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {BUSINESS.phone}
                </a>
              </div>

              <div className="border border-[#d1d1d1] rounded-lg p-5">
                <h3 className="font-[family-name:var(--font-barlow-condensed)] text-base font-bold text-[#2a2a2a] mb-3">
                  What Happens Next?
                </h3>
                <ol className="space-y-3">
                  {[
                    "We review your quote request",
                    "We follow up by phone or email within one business day",
                    "We schedule a walkthrough if needed",
                    "You receive a detailed, no-obligation quote",
                  ].map((step, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#e07a30] text-white text-xs font-bold shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <span className="text-sm text-[#6b6b6b]">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
