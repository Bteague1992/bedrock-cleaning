"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"
import type { FAQItem } from "@/types"

interface FAQProps {
  faqs: FAQItem[]
  heading?: string
}

export function FAQ({ faqs, heading = "Frequently Asked Questions" }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="py-16 md:py-20" aria-labelledby="faq-heading">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-10">
          <h2
            id="faq-heading"
            className="font-[family-name:var(--font-barlow-condensed)] text-3xl md:text-4xl font-extrabold text-[#2a2a2a]"
          >
            {heading}
          </h2>
        </div>

        <dl className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            const itemId = `faq-${index}`
            const panelId = `faq-panel-${index}`

            return (
              <div
                key={index}
                className="border border-[#d1d1d1] rounded-lg overflow-hidden"
              >
                <dt>
                  <button
                    id={itemId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex items-center justify-between w-full px-5 py-4 text-left font-semibold text-[#2a2a2a] hover:bg-[#f4f4f4] transition-colors gap-4 min-h-[52px]"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 text-[#e07a30] shrink-0 transition-transform duration-200",
                        isOpen && "rotate-180"
                      )}
                      aria-hidden="true"
                    />
                  </button>
                </dt>
                <dd
                  id={panelId}
                  role="region"
                  aria-labelledby={itemId}
                  hidden={!isOpen}
                  className={cn(
                    "px-5 text-[#6b6b6b] text-sm leading-relaxed transition-all",
                    isOpen ? "py-4 border-t border-[#d1d1d1]" : "py-0"
                  )}
                >
                  {faq.answer}
                </dd>
              </div>
            )
          })}
        </dl>
      </div>
    </section>
  )
}
