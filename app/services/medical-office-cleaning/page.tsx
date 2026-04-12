import type { Metadata } from "next"
import { CTABanner } from "@/components/sections/CTABanner"
import { StructuredData } from "@/components/seo/StructuredData"
import { getServiceSchema, getBreadcrumbSchema, getFAQSchema } from "@/lib/structured-data"
import { BUSINESS, LOCATIONS } from "@/lib/constants"
import { Stethoscope, ShieldCheck, CheckCircle2, Lock } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Medical Office Cleaning Services in Hickory & Morganton NC",
  description:
    "HIPAA-compliant medical office cleaning for clinics, physician practices, and healthcare facilities across Hickory, Morganton, and Western NC. Infection control protocols. Call 828-261-6906.",
  alternates: {
    canonical: `${BUSINESS.website}/services/medical-office-cleaning`,
  },
  openGraph: {
    title: "Medical Office Cleaning Services in Hickory & Morganton NC | Bedrock Commercial Cleaning",
    description:
      "HIPAA-compliant medical office cleaning with infection control protocols across Western NC.",
    url: `${BUSINESS.website}/services/medical-office-cleaning`,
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
    question: "Are your cleaners trained in medical infection control?",
    answer:
      "Yes. Our team is trained in infection control practices specific to healthcare environments, including proper use of EPA-registered hospital-grade disinfectants, color-coded microfiber systems to prevent cross-contamination, and correct dwell times for disinfectants.",
  },
  {
    question: "Do you clean exam rooms and treatment areas?",
    answer:
      "Yes. We clean and disinfect exam tables, countertops, equipment surfaces, and all high-touch areas using disinfectants appropriate for healthcare settings. We follow a consistent room-by-room protocol.",
  },
  {
    question: "How do you protect patient privacy (HIPAA)?",
    answer:
      "Our staff is trained to maintain strict confidentiality. We do not read, photograph, or interact with patient records, charts, lab results, or any visible protected health information (PHI). Your practice's HIPAA compliance is always our priority.",
  },
  {
    question: "Can you clean after hours so patients aren't disrupted?",
    answer:
      "Absolutely. We offer flexible after-hours and weekend scheduling so your facility is cleaned and ready before your first patient of the day. We work around your patient schedule, not the other way around.",
  },
  {
    question: "Do you handle medical waste or sharps containers?",
    answer:
      "No. We do not collect, transport, or dispose of regulated medical waste, sharps containers, or biohazardous materials. These must be handled by your licensed medical waste disposal vendor. Our scope is the cleaning and disinfection of facility surfaces.",
  },
]

export default function MedicalOfficeCleaningPage() {
  const serviceSchema = getServiceSchema(
    "Medical Office Cleaning",
    "HIPAA-compliant medical office cleaning with infection control protocols for clinics and healthcare facilities in Hickory, Morganton, and Western NC.",
    `${BUSINESS.website}/services/medical-office-cleaning`
  )
  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: BUSINESS.website },
    { name: "Services", url: `${BUSINESS.website}/services` },
    { name: "Medical Office Cleaning", url: `${BUSINESS.website}/services/medical-office-cleaning` },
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
              <li className="text-[#e07a30]" aria-current="page">Medical Office Cleaning</li>
            </ol>
          </nav>
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <Stethoscope className="h-8 w-8 text-[#e07a30]" aria-hidden="true" />
            </div>
            <h1 className="font-[family-name:var(--font-barlow-condensed)] text-4xl md:text-5xl font-extrabold mb-4">
              Medical Office Cleaning Services in Hickory &amp; Morganton NC
            </h1>
            <p className="text-[#d1d1d1] text-lg max-w-2xl">
              Healthcare facilities have unique cleaning requirements that go far beyond
              standard janitorial work. Bedrock Commercial Cleaning provides HIPAA-compliant,
              infection-control-focused cleaning for medical practices across Western NC.
            </p>
          </div>
        </div>
      </section>

      {/* Services breakdown */}
      <section className="py-14 md:py-20" aria-labelledby="medical-services-heading">
        <div className="container mx-auto px-4">
          <h2 id="medical-services-heading" className="font-[family-name:var(--font-barlow-condensed)] text-3xl font-bold text-[#2a2a2a] mb-10 text-center">
            Medical Office Cleaning — What We Cover
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              {
                title: "Exam Room Cleaning & Disinfection",
                body: "Exam tables, countertops, equipment surfaces, and high-touch areas are cleaned and disinfected using hospital-grade, EPA-registered disinfectants. We follow a consistent protocol across every room.",
              },
              {
                title: "Waiting Room & Reception Standards",
                body: "Patient waiting areas are cleaned to a high-touch surface standard — chairs, armrests, check-in areas, magazines racks, and reception counters. First impressions matter in healthcare.",
              },
              {
                title: "Restroom & Hand Hygiene Stations",
                body: "All restrooms are thoroughly disinfected with special attention to faucets, handles, and dispensers. We restock soap, paper towels, and toilet paper as part of our standard service.",
              },
              {
                title: "HIPAA-Compliant Discretion",
                body: "Our team is trained to maintain strict confidentiality. We never read, photograph, or engage with patient records, charts, lab results, or any visible PHI. Your patients' privacy is always protected.",
              },
              {
                title: "Infection Control Protocols",
                body: "We follow established infection control practices including use of color-coded microfiber cloths to prevent cross-contamination, proper PPE usage, and correct disinfectant dwell times.",
              },
              {
                title: "What We Don't Handle",
                body: "We do not collect or transport regulated medical waste, sharps containers, or biohazardous materials. These must be handled through your licensed medical waste disposal vendor. Our scope is cleaning and disinfection of facility surfaces.",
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

      {/* Trust signals */}
      <section className="py-12 bg-[#f4f4f4]" aria-labelledby="medical-trust-heading">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 id="medical-trust-heading" className="font-[family-name:var(--font-barlow-condensed)] text-2xl font-bold text-[#2a2a2a] mb-6 text-center">
            Why Medical Practices Trust Bedrock
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: Lock, label: "HIPAA-Trained Staff", sub: "Patient privacy protected" },
              { icon: ShieldCheck, label: "Licensed, Bonded & Insured", sub: "Full protection coverage" },
              { icon: Stethoscope, label: "Healthcare-Specific Training", sub: "Beyond general cleaning" },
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

      {/* FAQ */}
      <section className="py-12 bg-[#f4f4f4]" aria-labelledby="medical-faq-heading">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2
            id="medical-faq-heading"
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
      <section className="py-10 bg-[#f4f4f4]" aria-labelledby="medical-areas-heading">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2
            id="medical-areas-heading"
            className="font-[family-name:var(--font-barlow-condensed)] text-2xl font-bold text-[#2a2a2a] mb-3"
          >
            Medical Office Cleaning Service Areas
          </h2>
          <p className="text-[#6b6b6b] text-sm mb-4">
            We provide HIPAA-compliant medical office cleaning to healthcare practices throughout the Western NC foothills region.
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
        headline="Get a Free Medical Office Cleaning Quote"
        subtext="We'll build a cleaning plan that meets your facility's infection control requirements and fits your patient schedule."
        primaryCTA={{ label: "Request a Quote", href: "/contact" }}
        secondaryCTA={{ label: `Call ${BUSINESS.phone}`, href: BUSINESS.phoneHref }}
        variant="orange"
      />
    </>
  )
}
