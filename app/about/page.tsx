import type { Metadata } from "next"
import Link from "next/link"
import { CTABanner } from "@/components/sections/CTABanner"
import { TrustBadges } from "@/components/sections/TrustBadges"
import { StructuredData } from "@/components/seo/StructuredData"
import { getBreadcrumbSchema } from "@/lib/structured-data"
import { BUSINESS, LOCATIONS } from "@/lib/constants"
import { ShieldCheck, Users, MapPin, ThumbsUp, Clock } from "lucide-react"

export const metadata: Metadata = {
  title: "About Bedrock Commercial Cleaning | Western NC Cleaning Company",
  description:
    "Learn about Bedrock Commercial Cleaning — a locally owned, licensed, bonded, and insured commercial cleaning company serving Hickory, Morganton, and Western NC businesses.",
  alternates: {
    canonical: `${BUSINESS.website}/about`,
  },
  openGraph: {
    title: "About Bedrock Commercial Cleaning | Western NC",
    description:
      "A locally owned commercial cleaning company serving businesses across Western NC. Licensed, bonded, and insured.",
    url: `${BUSINESS.website}/about`,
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

export default function AboutPage() {
  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: BUSINESS.website },
    { name: "About", url: `${BUSINESS.website}/about` },
  ])

  return (
    <>
      <StructuredData data={breadcrumbs} />

      {/* Hero */}
      <section className="bg-[#2a2a2a] text-white py-14 md:py-20">
        <div className="container mx-auto px-4">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center gap-2 text-sm text-[#d1d1d1]">
              <li><a href="/" className="hover:text-[#e07a30]">Home</a></li>
              <li aria-hidden="true">/</li>
              <li className="text-[#e07a30]" aria-current="page">About</li>
            </ol>
          </nav>
          <div className="max-w-3xl">
            <h1 className="font-[family-name:var(--font-barlow-condensed)] text-4xl md:text-5xl font-extrabold mb-4">
              About Bedrock Commercial Cleaning
            </h1>
            <p className="text-[#d1d1d1] text-lg max-w-2xl">
              We&apos;re a locally owned commercial cleaning company built on the belief that
              businesses in Western North Carolina deserve professional, reliable, and
              consistently high-quality cleaning services — without the impersonal
              experience of a national franchise.
            </p>
          </div>
        </div>
      </section>

      <TrustBadges />

      {/* Our Story */}
      <section className="py-14 md:py-20" aria-labelledby="story-heading">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 id="story-heading" className="font-[family-name:var(--font-barlow-condensed)] text-3xl font-bold text-[#2a2a2a] mb-5">
                Built for Western NC Businesses
              </h2>
              <div className="space-y-4 text-[#6b6b6b] leading-relaxed">
                <p>
                  Bedrock Commercial Cleaning was founded with a simple mission: provide
                  professional, reliable commercial cleaning that businesses in Hickory,
                  Morganton, and Western NC can count on — day in and day out.
                </p>
                <p>
                  We understand that when you hire a cleaning company, you&apos;re bringing
                  people into your professional space and trusting them with your business.
                  That trust is something we take seriously. Our team is trained, vetted,
                  and held to high standards of professionalism and performance.
                </p>
                <p>
                  We specialize in environments that require a higher level of care —
                  medical offices, dental practices, and other professional settings where
                  cleanliness directly impacts patient and client confidence. But we also
                  serve law firms, general offices, retail spaces, and commercial facilities
                  of all types throughout the region.
                </p>
                <p>
                  As a local business ourselves, we understand what it means to work hard
                  for your clients and to represent your community well. That&apos;s the spirit
                  we bring to every cleaning contract we take on.
                </p>
              </div>
            </div>
            <div className="space-y-4">
              {[
                {
                  icon: ShieldCheck,
                  title: "Licensed, Bonded & Insured",
                  body: "We carry full liability insurance and bonding in North Carolina. You can request documentation at any time.",
                },
                {
                  icon: Users,
                  title: "Consistent, Trained Staff",
                  body: "You'll see the same professional team at every cleaning. No revolving door of strangers — familiar faces you can trust.",
                },
                {
                  icon: MapPin,
                  title: "Locally Based",
                  body: "We're based right here in Western NC — not a distant franchise. When you call, you reach someone who knows your community.",
                },
                {
                  icon: Clock,
                  title: "Flexible Scheduling",
                  body: "We work around your hours — early mornings, evenings, weekends. Cleaning should never disrupt your business.",
                },
                {
                  icon: ThumbsUp,
                  title: "Satisfaction Guaranteed",
                  body: "If something isn't right, we'll make it right. We stand behind every job and aim to be the last cleaning company you'll ever need.",
                },
              ].map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.title} className="flex items-start gap-4 bg-[#f4f4f4] rounded-lg p-4">
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-[#e07a30]/10 shrink-0">
                      <Icon className="h-5 w-5 text-[#e07a30]" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-[family-name:var(--font-barlow-condensed)] text-base font-bold text-[#2a2a2a]">{item.title}</h3>
                      <p className="text-sm text-[#6b6b6b] mt-0.5">{item.body}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Service areas */}
      <section className="py-12 bg-[#f4f4f4]" aria-labelledby="areas-heading">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 id="areas-heading" className="font-[family-name:var(--font-barlow-condensed)] text-2xl font-bold text-[#2a2a2a] mb-5">
            Our Service Areas
          </h2>
          <p className="text-[#6b6b6b] mb-5">
            We serve businesses throughout Western NC including:
          </p>
          <ul className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {LOCATIONS.map((location) => (
              <li key={location.slug}>
                <Link
                  href={location.href}
                  className="block text-center px-3 py-2.5 bg-white border border-[#d1d1d1] rounded-md text-sm font-medium text-[#2a2a2a] hover:border-[#e07a30] hover:text-[#e07a30] transition-colors"
                >
                  {location.city}, NC
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTABanner
        headline="Ready to Work With Us?"
        subtext="Get in touch today for a free commercial cleaning quote. We'd love to earn your business."
        primaryCTA={{ label: "Get a Free Quote", href: "/contact" }}
        secondaryCTA={{ label: `Call ${BUSINESS.phone}`, href: BUSINESS.phoneHref }}
        variant="charcoal"
      />
    </>
  )
}
