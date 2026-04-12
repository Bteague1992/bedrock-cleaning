import type { Metadata } from "next"
import { CTABanner } from "@/components/sections/CTABanner"
import { StructuredData } from "@/components/seo/StructuredData"
import { getServiceSchema, getBreadcrumbSchema, getFAQSchema } from "@/lib/structured-data"
import { BUSINESS, LOCATIONS } from "@/lib/constants"
import Link from "next/link"
import { ShieldCheck, Clock, SmilePlus, CheckCircle2 } from "lucide-react"

export const metadata: Metadata = {
  title: "Dental Office Cleaning Services in Hickory & Morganton NC",
  description:
    "Professional dental office cleaning in Hickory, Morganton, and Western NC. Infection control protocols, operatory cleaning, HIPAA-compliant discretion, and after-hours availability. Call 828-261-6906.",
  alternates: {
    canonical: `${BUSINESS.website}/services/dental-office-cleaning`,
  },
  openGraph: {
    title: "Dental Office Cleaning Services in Hickory & Morganton NC | Bedrock Commercial Cleaning",
    description:
      "Specialized cleaning for dental practices with infection control standards and after-hours availability across Western NC.",
    url: `${BUSINESS.website}/services/dental-office-cleaning`,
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

const faqs = [
  {
    question: "Do you clean operatories and treatment rooms?",
    answer:
      "Yes. We follow established infection control protocols for operatory and treatment room cleaning, including disinfecting surfaces, chairs, equipment panels, and light handles using appropriate EPA-registered disinfectants.",
  },
  {
    question: "Are your cleaners trained in dental office infection control?",
    answer:
      "Our team is trained in the specific cleaning and disinfection requirements of dental environments, including high-touch surface protocols and the differentiation between cleaning, sanitizing, and disinfecting.",
  },
  {
    question: "Can you clean after hours so we don't disrupt patient care?",
    answer:
      "Absolutely. We offer flexible scheduling including evenings and weekends so your cleaning is always done before your first patient appointment.",
  },
  {
    question: "Do you handle dental waste or sharps disposal?",
    answer:
      "No. We do not handle regulated medical or dental waste, sharps containers, or biohazardous materials. These must be managed through your licensed waste disposal vendor. We focus on the cleaning and disinfection of surfaces and facilities.",
  },
]

export default function DentalOfficeCleaningPage() {
  const serviceSchema = getServiceSchema(
    "Dental Office Cleaning",
    "Professional dental office cleaning services with infection control protocols, operatory cleaning, and HIPAA-compliant discretion in Hickory, Morganton, and Western NC.",
    `${BUSINESS.website}/services/dental-office-cleaning`
  )
  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: BUSINESS.website },
    { name: "Services", url: `${BUSINESS.website}/services` },
    { name: "Dental Office Cleaning", url: `${BUSINESS.website}/services/dental-office-cleaning` },
  ])
  const faqSchema = getFAQSchema(faqs)

  return (
    <>
      <StructuredData data={serviceSchema} />
      <StructuredData data={breadcrumbs} />
      <StructuredData data={faqSchema} />

      {/* Hero */}
      <section className="bg-[#2a2a2a] text-white py-14 md:py-20">
        <div className="container mx-auto px-4">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center gap-2 text-sm text-[#d1d1d1]">
              <li><a href="/" className="hover:text-[#e07a30]">Home</a></li>
              <li aria-hidden="true">/</li>
              <li><a href="/services" className="hover:text-[#e07a30]">Services</a></li>
              <li aria-hidden="true">/</li>
              <li className="text-[#e07a30]" aria-current="page">Dental Office Cleaning</li>
            </ol>
          </nav>
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <SmilePlus className="h-8 w-8 text-[#e07a30]" aria-hidden="true" />
            </div>
            <h1 className="font-[family-name:var(--font-barlow-condensed)] text-4xl md:text-5xl font-extrabold mb-4">
              Dental Office Cleaning Services in Hickory &amp; Morganton NC
            </h1>
            <p className="text-[#d1d1d1] text-lg max-w-2xl">
              We understand that dental offices require a higher standard of cleanliness
              than ordinary commercial spaces. Our trained team follows dental-specific
              infection control protocols to keep your practice safe, professional,
              and ready for patients every day.
            </p>
          </div>
        </div>
      </section>

      {/* Key standards */}
      <section className="py-14 md:py-20" aria-labelledby="dental-standards-heading">
        <div className="container mx-auto px-4">
          <h2 id="dental-standards-heading" className="font-[family-name:var(--font-barlow-condensed)] text-3xl font-bold text-[#2a2a2a] mb-10 text-center">
            What We Do in Dental Offices
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              {
                title: "Operatory & Treatment Room Cleaning",
                body: "We clean and disinfect dental chairs, unit surfaces, light handles, countertops, and equipment panels using EPA-registered disinfectants appropriate for dental environments. Between-appointment preparation is your job — end-of-day deep cleaning is ours.",
              },
              {
                title: "Infection Control Standards",
                body: "Our team is trained on the difference between cleaning, sanitizing, and disinfecting, and we apply the right method to the right surface. We work within the infection control framework your practice requires.",
              },
              {
                title: "Waiting Room & Reception",
                body: "Patient-facing areas are cleaned to a hospitality standard — floors vacuumed and mopped, furniture wiped, trash emptied, windows and glass cleaned, and restrooms disinfected so your practice makes the right first impression.",
              },
              {
                title: "Sterilization Area & Lab",
                body: "We clean and disinfect sterilization area surfaces, sinks, and countertops. We do not touch sterilization equipment, autoclave records, or packaged instruments — those remain solely in your team's hands.",
              },
              {
                title: "HIPAA-Compliant Discretion",
                body: "We never read, photograph, or discuss any patient records, x-rays, or materials visible in your office. Our team is trained on confidentiality and professional discretion in healthcare settings.",
              },
              {
                title: "After-Hours Availability",
                body: "We schedule cleaning at a time that works for your practice — typically evenings or early mornings before your first appointment. Your team should never arrive to a space that hasn't already been professionally cleaned.",
              },
            ].map((item) => (
              <article
                key={item.title}
                className="bg-white border border-[#d1d1d1] rounded-lg p-6"
              >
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

      {/* Trust section */}
      <section className="py-12 bg-[#f4f4f4]" aria-labelledby="dental-trust-heading">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 id="dental-trust-heading" className="font-[family-name:var(--font-barlow-condensed)] text-2xl md:text-3xl font-bold text-[#2a2a2a] mb-6 text-center">
            Why Dental Practices in Hickory &amp; Morganton Choose Bedrock
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: ShieldCheck, label: "Licensed, Bonded & Insured", sub: "Full coverage and protection" },
              { icon: Clock, label: "After-Hours Scheduling", sub: "We work around your patients" },
              { icon: SmilePlus, label: "Dental-Specific Training", sub: "Not just general cleaning" },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div key={item.label} className="bg-white rounded-lg p-5 text-center border border-[#d1d1d1]">
                  <Icon className="h-8 w-8 text-[#e07a30] mx-auto mb-3" aria-hidden="true" />
                  <p className="font-bold text-[#2a2a2a] text-sm">{item.label}</p>
                  <p className="text-xs text-[#6b6b6b] mt-1">{item.sub}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Target keywords / SEO content */}
      <section className="py-12" aria-labelledby="dental-areas-heading">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 id="dental-areas-heading" className="font-[family-name:var(--font-barlow-condensed)] text-2xl font-bold text-[#2a2a2a] mb-4">
            Dental Office Cleaning Across Western NC
          </h2>
          <p className="text-[#6b6b6b] mb-4">
            We provide dental office cleaning in Hickory NC, dental office cleaning in
            Morganton NC, and throughout the Western NC region including Lenoir, Newton,
            Conover, Lincolnton, Granite Falls, and Vale. Whether you operate a solo
            practice or a multi-doctor group, we can accommodate your schedule and
            cleaning requirements.
          </p>
          <p className="text-[#6b6b6b]">
            Looking for janitorial services for dental offices in NC? Contact Bedrock
            Commercial Cleaning at{" "}
            <a href={BUSINESS.phoneHref} className="text-[#e07a30] font-semibold hover:underline">
              {BUSINESS.phone}
            </a>{" "}
            for a free quote tailored to your practice.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 bg-[#f4f4f4]" aria-labelledby="dental-faq-heading">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 id="dental-faq-heading" className="font-[family-name:var(--font-barlow-condensed)] text-2xl font-bold text-[#2a2a2a] mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details key={faq.question} className="bg-white border border-[#d1d1d1] rounded-lg">
                <summary className="px-5 py-4 font-semibold text-[#2a2a2a] cursor-pointer hover:text-[#e07a30] list-none flex items-center justify-between gap-4">
                  {faq.question}
                </summary>
                <div className="px-5 pb-4 text-sm text-[#6b6b6b] leading-relaxed border-t border-[#d1d1d1] pt-4">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-10 bg-[#f4f4f4]" aria-labelledby="dental-areas-heading">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2
            id="dental-areas-heading"
            className="font-[family-name:var(--font-barlow-condensed)] text-2xl font-bold text-[#2a2a2a] mb-3"
          >
            Dental Office Cleaning Service Areas
          </h2>
          <p className="text-[#6b6b6b] text-sm mb-4">
            We provide specialized dental office cleaning to practices throughout the Western NC foothills region.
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
        headline="Get a Free Dental Office Cleaning Quote"
        subtext="Call us or fill out our quote form. We'll create a cleaning plan that fits your practice's schedule and infection control requirements."
        primaryCTA={{ label: "Request a Quote", href: "/contact" }}
        secondaryCTA={{ label: `Call ${BUSINESS.phone}`, href: BUSINESS.phoneHref }}
        variant="orange"
      />
    </>
  )
}
