import type { Metadata } from "next"
import { Hero } from "@/components/sections/Hero"
import { TrustBadges } from "@/components/sections/TrustBadges"
import { ServicesGrid } from "@/components/sections/ServicesGrid"
import { WhyChooseUs } from "@/components/sections/WhyChooseUs"
import { LocationsGrid } from "@/components/sections/LocationsGrid"
import { FAQ } from "@/components/sections/FAQ"
import { CTABanner } from "@/components/sections/CTABanner"
import { StructuredData } from "@/components/seo/StructuredData"
import { getLocalBusinessSchema, getFAQSchema } from "@/lib/structured-data"
import { BUSINESS, FAQS } from "@/lib/constants"

export const metadata: Metadata = {
  title:
    "Commercial Cleaning Services in Hickory & Morganton NC | Bedrock Commercial Cleaning",
  description:
    "Professional commercial cleaning for dental offices, medical practices, law firms, and businesses across Hickory, Morganton, Lenoir, and Western NC. Licensed, bonded, insured. Call 828-261-6906.",
  alternates: {
    canonical: BUSINESS.website,
  },
  openGraph: {
    title:
      "Commercial Cleaning Services in Hickory & Morganton NC | Bedrock Commercial Cleaning",
    description:
      "Professional commercial cleaning for dental offices, medical practices, law firms, and businesses across Western NC. Licensed, bonded, insured.",
    url: BUSINESS.website,
    type: "website",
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

export default function HomePage() {
  return (
    <>
      <StructuredData data={getLocalBusinessSchema()} />
      <StructuredData data={getFAQSchema(FAQS)} />
      <Hero />
      <TrustBadges />
      <ServicesGrid />
      <WhyChooseUs />
      <LocationsGrid />
      <FAQ faqs={FAQS} />
      <CTABanner
        headline="Ready to Get Started?"
        subtext="Contact us today for a free, no-obligation commercial cleaning quote. We serve businesses throughout Western North Carolina."
        primaryCTA={{ label: "Get a Free Quote", href: "/contact" }}
        secondaryCTA={{ label: `Call ${BUSINESS.phone}`, href: BUSINESS.phoneHref }}
      />
    </>
  )
}
