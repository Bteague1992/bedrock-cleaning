import { MapPin, ShieldCheck, Users, ThumbsUp } from "lucide-react"

const reasons = [
  {
    icon: MapPin,
    title: "Local & Responsive",
    description:
      "We're based right here in Western NC. When you call, you reach a local team that knows your community — not a national call center.",
  },
  {
    icon: ShieldCheck,
    title: "Licensed, Bonded & Insured",
    description:
      "Full liability coverage, bonding, and licensing means you're protected. We carry everything required to work in professional and medical environments.",
  },
  {
    icon: Users,
    title: "Consistent, Trained Staff",
    description:
      "You'll see the same professional cleaners time after time. Our staff is trained to the standards required by your industry — not just general cleaning.",
  },
  {
    icon: ThumbsUp,
    title: "Satisfaction Guaranteed",
    description:
      "If something isn't right, we'll make it right — no hassle. We stand behind our work and aim to be the last cleaning company you'll ever need.",
  },
]

export function WhyChooseUs() {
  return (
    <section
      className="py-16 md:py-20 bg-[#2a2a2a] text-white"
      aria-labelledby="why-heading"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2
            id="why-heading"
            className="font-[family-name:var(--font-barlow-condensed)] text-3xl md:text-4xl font-extrabold mb-3"
          >
            Why Businesses Choose{" "}
            <span className="text-[#e07a30]">Bedrock</span>
          </h2>
          <p className="text-[#d1d1d1] max-w-2xl mx-auto">
            We built Bedrock Commercial Cleaning to be the kind of cleaning
            company we&apos;d want for our own business — reliable, professional,
            and genuinely invested in your success.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason) => {
            const Icon = reason.icon
            return (
              <article
                key={reason.title}
                className="bg-white/5 border border-white/10 rounded-lg p-6 hover:bg-white/10 transition-colors"
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-[#e07a30]/20 mb-4">
                  <Icon
                    className="h-6 w-6 text-[#e07a30]"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-[family-name:var(--font-barlow-condensed)] text-xl font-bold text-white mb-2">
                  {reason.title}
                </h3>
                <p className="text-sm text-[#d1d1d1] leading-relaxed">
                  {reason.description}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
