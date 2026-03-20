import Link from "next/link"
import { MapPin } from "lucide-react"
import { cn } from "@/lib/utils"

interface LocationCardProps {
  city: string
  state: string
  description: string
  href: string
  className?: string
}

export function LocationCard({
  city,
  state,
  description,
  href,
  className,
}: LocationCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group flex flex-col bg-white border border-[#d1d1d1] rounded-lg p-5 hover:border-[#e07a30] hover:shadow-md transition-all duration-200",
        className
      )}
      aria-label={`Commercial cleaning services in ${city}, ${state}`}
    >
      <div className="flex items-start gap-3 mb-2">
        <MapPin
          className="h-5 w-5 text-[#e07a30] shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <h3 className="font-[family-name:var(--font-barlow-condensed)] text-lg font-bold text-[#2a2a2a] group-hover:text-[#e07a30] transition-colors">
          {city}, {state}
        </h3>
      </div>
      <p className="text-sm text-[#6b6b6b] leading-relaxed ml-8">
        {description}
      </p>
      <span className="mt-3 ml-8 text-sm font-semibold text-[#e07a30] group-hover:underline">
        View services →
      </span>
    </Link>
  )
}
