import Link from "next/link"
import {
  Building2,
  Stethoscope,
  SmilePlus,
  Store,
  Layers,
  Hammer,
  type LucideProps,
} from "lucide-react"
import { cn } from "@/lib/utils"

const iconMap: Record<string, React.ComponentType<LucideProps>> = {
  Building2,
  Stethoscope,
  SmilePlus,
  Store,
  Layers,
  Hammer,
}

interface ServiceCardProps {
  title: string
  description: string
  icon: string
  href: string
  className?: string
}

export function ServiceCard({
  title,
  description,
  icon,
  href,
  className,
}: ServiceCardProps) {
  const Icon = iconMap[icon] ?? Building2

  return (
    <Link
      href={href}
      className={cn(
        "group flex flex-col bg-white border border-[#d1d1d1] rounded-lg p-6 hover:border-[#e07a30] hover:shadow-md transition-all duration-200",
        className
      )}
      aria-label={`Learn about ${title}`}
    >
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-[#f4f4f4] group-hover:bg-[#e07a30]/10 mb-4 transition-colors">
        <Icon
          className="h-6 w-6 text-[#e07a30]"
          aria-hidden="true"
        />
      </div>
      <h3 className="font-[family-name:var(--font-barlow-condensed)] text-xl font-bold text-[#2a2a2a] mb-2 group-hover:text-[#e07a30] transition-colors">
        {title}
      </h3>
      <p className="text-sm text-[#6b6b6b] leading-relaxed flex-1">{description}</p>
      <span className="mt-4 text-sm font-semibold text-[#e07a30] group-hover:underline">
        Learn more →
      </span>
    </Link>
  )
}
