import type { Metadata } from "next"
import { ServiceCard } from "@/components/cards/ServiceCard"
import { CTABanner } from "@/components/sections/CTABanner"
import { StructuredData } from "@/components/seo/StructuredData"
import { getBreadcrumbSchema } from "@/lib/structured-data"
import { SERVICES, BUSINESS } from "@/lib/constants"

export const metadata: Metadata = {
  title: "Commercial Cleaning Services in Hickory & Morganton NC",
  description:
    "Bedrock Commercial Cleaning offers professional office cleaning, dental office cleaning, medical office cleaning, floor care, and commercial cleaning services across Western NC.",
  alternates: {
    canonical: `${BUSINESS.website}/services`,
  },
  openGraph: {
    title: "Commercial Cleaning Services in Hickory & Morganton NC | Bedrock Commercial Cleaning",
    description:
      "Professional commercial cleaning services including office, dental, medical, and floor care across Western NC.",
    url: `${BUSINESS.website}/services`,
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

export default function ServicesPage() {
  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: BUSINESS.website },
    { name: "Services", url: `${BUSINESS.website}/services` },
  ])

  return (
    <>
      <StructuredData data={breadcrumbs} />

      {/* Page Header */}
      <section className="bg-[#2a2a2a] text-white py-14 md:py-20">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center justify-center gap-2 text-sm text-[#d1d1d1]">
              <li><a href="/" className="hover:text-[#e07a30]">Home</a></li>
              <li aria-hidden="true">/</li>
              <li className="text-[#e07a30]" aria-current="page">Services</li>
            </ol>
          </nav>
          <h1 className="font-[family-name:var(--font-barlow-condensed)] text-4xl md:text-5xl font-extrabold mb-4">
            Our Commercial Cleaning Services
          </h1>
          <p className="text-[#d1d1d1] text-lg">
            Professional cleaning tailored to your industry. From dental offices and
            medical practices to general commercial spaces — we have the training,
            equipment, and reliability your business requires.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-20" aria-labelledby="services-list-heading">
        <div className="container mx-auto px-4">
          <h2 id="services-list-heading" className="sr-only">Services List</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((service) => (
              <ServiceCard
                key={service.slug}
                title={service.title}
                description={service.description}
                icon={service.icon}
                href={service.href}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Commitment section */}
      <section className="py-12 bg-[#f4f4f4]" aria-labelledby="commitment-heading">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2
            id="commitment-heading"
            className="font-[family-name:var(--font-barlow-condensed)] text-2xl md:text-3xl font-bold text-[#2a2a2a] mb-4"
          >
            Every Service Backed by Our Commitment to Excellence
          </h2>
          <p className="text-[#6b6b6b] mb-6">
            Bedrock Commercial Cleaning is fully licensed, bonded, and insured. Every
            service is performed by trained professionals who understand the unique
            standards of your industry — whether that&apos;s HIPAA-compliant discretion
            for medical facilities or infection control protocols for dental offices.
          </p>
          <p className="text-[#6b6b6b]">
            Not sure which service is right for your business? Call us at{" "}
            <a
              href={BUSINESS.phoneHref}
              className="text-[#e07a30] font-semibold hover:underline"
            >
              {BUSINESS.phone}
            </a>{" "}
            and we&apos;ll help you build the right cleaning plan.
          </p>
        </div>
      </section>

      <CTABanner
        headline="Request a Free Cleaning Quote"
        subtext="Tell us about your facility and we'll put together a custom cleaning plan that fits your schedule and budget."
        primaryCTA={{ label: "Get a Free Quote", href: "/contact" }}
        secondaryCTA={{ label: `Call ${BUSINESS.phone}`, href: BUSINESS.phoneHref }}
        variant="charcoal"
      />
    </>
  )
}
