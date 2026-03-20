import Link from "next/link"
import { ServiceCard } from "@/components/cards/ServiceCard"
import { SERVICES } from "@/lib/constants"

// Extra card for post-construction (not a full page but included in grid)
const extraServices = [
  {
    slug: "post-construction-cleanup",
    title: "Post-Construction Cleanup",
    description:
      "Thorough post-construction and renovation cleanup to make your newly built or remodeled space move-in ready for your team.",
    icon: "Hammer",
    href: "/services/post-construction-cleanup",
  },
]

export function ServicesGrid() {
  const allServices = [...SERVICES, ...extraServices]

  return (
    <section className="py-16 md:py-20" aria-labelledby="services-heading">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2
            id="services-heading"
            className="font-[family-name:var(--font-barlow-condensed)] text-3xl md:text-4xl font-extrabold text-[#2a2a2a] mb-3"
          >
            Commercial Cleaning Services
          </h2>
          <p className="text-[#6b6b6b] max-w-2xl mx-auto">
            From daily office maintenance to specialized medical and dental
            cleaning, we provide professional services tailored to your
            industry&apos;s unique requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {allServices.map((service) => (
            <ServiceCard
              key={service.slug}
              title={service.title}
              description={service.description}
              icon={service.icon}
              href={service.href}
            />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/services"
            className="inline-flex items-center justify-center px-6 py-3 border-2 border-[#2a2a2a] text-[#2a2a2a] font-bold rounded-md hover:bg-[#2a2a2a] hover:text-white transition-colors min-h-[44px]"
          >
            View All Services
          </Link>
        </div>
      </div>
    </section>
  )
}
