import Link from "next/link"
import { Phone, Mail, Clock, MapPin } from "lucide-react"
import { BUSINESS, SERVICES, LOCATIONS } from "@/lib/constants"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#2a2a2a] text-white" aria-label="Site footer">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex flex-col leading-none mb-4" aria-label="Bedrock Commercial Cleaning home">
              <span className="font-[family-name:var(--font-barlow-condensed)] text-2xl font-extrabold tracking-tight text-white uppercase">
                BEDROCK
              </span>
              <span className="font-[family-name:var(--font-barlow-condensed)] text-xs font-semibold tracking-widest text-[#e07a30] uppercase">
                Commercial Cleaning
              </span>
            </Link>
            <p className="text-[#d1d1d1] text-sm leading-relaxed mb-4">
              Professional commercial cleaning services for businesses across
              Western North Carolina. Licensed, bonded, and insured.
            </p>
            <div className="space-y-2">
              <a
                href={BUSINESS.phoneHref}
                className="flex items-center gap-2 text-sm text-[#d1d1d1] hover:text-[#e07a30] transition-colors"
                aria-label={`Call ${BUSINESS.phone}`}
              >
                <Phone className="h-4 w-4 text-[#e07a30] shrink-0" aria-hidden="true" />
                {BUSINESS.phone}
              </a>
              <a
                href={BUSINESS.emailHref}
                className="flex items-center gap-2 text-sm text-[#d1d1d1] hover:text-[#e07a30] transition-colors break-all"
                aria-label={`Email ${BUSINESS.email}`}
              >
                <Mail className="h-4 w-4 text-[#e07a30] shrink-0" aria-hidden="true" />
                {BUSINESS.email}
              </a>
              <div className="flex items-center gap-2 text-sm text-[#d1d1d1]">
                <Clock className="h-4 w-4 text-[#e07a30] shrink-0" aria-hidden="true" />
                {BUSINESS.hours}
              </div>
              <div className="flex items-start gap-2 text-sm text-[#d1d1d1]">
                <MapPin className="h-4 w-4 text-[#e07a30] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Hickory, Morganton &amp; Western NC</span>
              </div>
            </div>
          </div>

          {/* Services column */}
          <div>
            <h3 className="font-[family-name:var(--font-barlow-condensed)] text-base font-bold tracking-wider uppercase text-white mb-4">
              Services
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/services"
                  className="text-sm text-[#d1d1d1] hover:text-[#e07a30] transition-colors"
                >
                  All Services
                </Link>
              </li>
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={service.href}
                    className="text-sm text-[#d1d1d1] hover:text-[#e07a30] transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations column */}
          <div>
            <h3 className="font-[family-name:var(--font-barlow-condensed)] text-base font-bold tracking-wider uppercase text-white mb-4">
              Service Areas
            </h3>
            <ul className="space-y-2">
              {LOCATIONS.map((location) => (
                <li key={location.slug}>
                  <Link
                    href={location.href}
                    className="text-sm text-[#d1d1d1] hover:text-[#e07a30] transition-colors"
                  >
                    {location.city}, {location.state}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company column */}
          <div>
            <h3 className="font-[family-name:var(--font-barlow-condensed)] text-base font-bold tracking-wider uppercase text-white mb-4">
              Company
            </h3>
            <ul className="space-y-2 mb-6">
              <li>
                <Link
                  href="/"
                  className="text-sm text-[#d1d1d1] hover:text-[#e07a30] transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-sm text-[#d1d1d1] hover:text-[#e07a30] transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-[#d1d1d1] hover:text-[#e07a30] transition-colors"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-[#d1d1d1] hover:text-[#e07a30] transition-colors"
                >
                  Get a Free Quote
                </Link>
              </li>
            </ul>

            <div className="bg-[#e07a30] rounded-md p-4">
              <p className="text-white font-semibold text-sm mb-2">Ready to get started?</p>
              <a
                href={BUSINESS.phoneHref}
                className="block text-center w-full py-2 bg-white text-[#e07a30] font-bold text-sm rounded hover:bg-[#f4f4f4] transition-colors min-h-[44px] leading-[28px]"
              >
                Call {BUSINESS.phone}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#6b6b6b]">
          <p>
            &copy; {currentYear} {BUSINESS.name}. All rights reserved.
          </p>
          <p>Licensed, Bonded &amp; Insured in North Carolina</p>
        </div>
      </div>
    </footer>
  )
}
