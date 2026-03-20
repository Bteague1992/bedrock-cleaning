import { ShieldCheck, Award, MapPin, Users } from "lucide-react"

const badges = [
  {
    icon: ShieldCheck,
    label: "Licensed & Insured",
    sub: "Fully covered",
  },
  {
    icon: Award,
    label: "Bonded",
    sub: "Your protection",
  },
  {
    icon: Users,
    label: "Locally Owned",
    sub: "Western NC based",
  },
  {
    icon: MapPin,
    label: "Serving 8+ Cities",
    sub: "Across Western NC",
  },
]

export function TrustBadges() {
  return (
    <section aria-label="Trust signals" className="bg-[#f4f4f4] border-y border-[#d1d1d1] py-6">
      <div className="container mx-auto px-4">
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-4" role="list">
          {badges.map((badge) => {
            const Icon = badge.icon
            return (
              <li
                key={badge.label}
                className="flex flex-col sm:flex-row items-center gap-3 justify-center text-center sm:text-left"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#e07a30]/10 shrink-0">
                  <Icon
                    className="h-5 w-5 text-[#e07a30]"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <p className="font-[family-name:var(--font-barlow-condensed)] font-bold text-[#2a2a2a] text-base leading-tight">
                    {badge.label}
                  </p>
                  <p className="text-xs text-[#6b6b6b]">{badge.sub}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
