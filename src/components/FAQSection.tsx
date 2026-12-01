import React, { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import { faqsData } from '../data/faqs'

export const FAQSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('faq-1')

  const toggleFAQ = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <section className="relative w-full bg-[hsl(0_0%_7%)] py-24 md:py-32 px-5 sm:px-8 lg:px-14 border-t border-white/10">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-14 md:mb-16">
          <p className="text-sm text-[hsl(119_99%_46%)] mb-4">Frequently asked questions</p>
          <h2
            className="text-section-title font-semibold tracking-tight text-white leading-tight mb-4"
          >
            Clear answers to common questions.
          </h2>
          <p className="text-[hsl(0_0%_65%)] text-sm md:text-base font-light max-w-lg mx-auto">
            Everything you need to know about our delivery process and how we work
            with clients.
          </p>
        </div>

        {/* Accordion List */}
        <div className="divide-y divide-white/10 border-y border-white/10">
          {faqsData.map((faq, index) => {
            const isOpen = openId === faq.id
            return (
              <div key={faq.id} className="py-6">
                <button
                  type="button"
                  onClick={() => toggleFAQ(faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${faq.id}`}
                  id={`faq-question-${faq.id}`}
                  className="w-full flex items-center justify-between gap-6 text-left group cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[hsl(119_99%_46%)] rounded-lg"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-mono text-[hsl(119_99%_46%)]">
                      0{index + 1}
                    </span>
                    <span className="text-base sm:text-lg font-semibold text-white group-hover:text-[hsl(119_99%_46%)] transition-colors tracking-tight">
                      {faq.question}
                    </span>
                  </div>

                  <div className={`w-8 h-8 rounded-full border ${isOpen ? 'border-[hsl(119_99%_46%)] bg-[hsl(119_99%_46%/0.1)] text-[hsl(119_99%_46%)]' : 'border-white/20 text-white group-hover:border-white'} flex items-center justify-center transition-colors flex-shrink-0`}>
                    {isOpen ? (
                      <Minus className="w-3.5 h-3.5" />
                    ) : (
                      <Plus className="w-3.5 h-3.5" />
                    )}
                  </div>
                </button>

                <div
                  id={`faq-answer-${faq.id}`}
                  role="region"
                  aria-labelledby={`faq-question-${faq.id}`}
                  hidden={!isOpen}
                  className="overflow-hidden"
                >
                  <div className="pt-3 pl-8 md:pl-10 pr-4">
                    <p className="text-[hsl(0_0%_70%)] text-sm leading-relaxed font-light">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
