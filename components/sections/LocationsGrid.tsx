import { LocationCard } from "@/components/cards/LocationCard"
import { LOCATIONS, BUSINESS } from "@/lib/constants"

export function LocationsGrid() {
  return (
    <section className="py-16 md:py-20 bg-[#f4f4f4]" aria-labelledby="locations-heading">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2
            id="locations-heading"
            className="font-[family-name:var(--font-barlow-condensed)] text-3xl md:text-4xl font-extrabold text-[#2a2a2a] mb-3"
          >
            Serving Businesses Across Western NC
          </h2>
          <p className="text-[#6b6b6b] max-w-2xl mx-auto">
            Bedrock Commercial Cleaning provides professional janitorial and
            facility cleaning services throughout Hickory, Morganton, Lenoir,
            Granite Falls, Newton, Conover, Lincolnton, Vale, and all
            surrounding communities across Catawba, Burke, Caldwell, and
            Lincoln counties.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {LOCATIONS.map((location) => (
            <LocationCard
              key={location.slug}
              city={location.city}
              state={location.state}
              description={location.description}
              href={location.href}
            />
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="text-[#6b6b6b] text-sm">
            Not sure if we serve your area?{" "}
            <a
              href={BUSINESS.phoneHref}
              className="text-[#e07a30] font-semibold hover:underline"
            >
              Call us at {BUSINESS.phone}
            </a>{" "}
            and we&apos;ll let you know.
          </p>
        </div>
      </div>
    </section>
  )
}
