import React from 'react'
import { whyUsPrinciples } from '../data/whyUs'
import { CheckCircle2 } from 'lucide-react'

export const BenefitsSection: React.FC = () => {
  return (
    <section className="relative w-full bg-[hsl(0_0%_7%)] py-24 md:py-32 px-5 sm:px-8 lg:px-14 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="max-w-3xl mb-14 md:mb-16">
          <p className="text-sm text-[hsl(119_99%_46%)] mb-4">Why CodWebX</p>
          <h2
            className="text-section-title font-semibold tracking-tight text-white leading-tight mb-4"
          >
            Good technology starts with understanding.
          </h2>
          <p
            className="text-[hsl(0_0%_65%)] text-sm md:text-base font-light leading-relaxed"
          >
            We don't sell bloated templates or force unnecessary tools onto your
            business. We engineer solutions that fit your real-world workflows.
          </p>
        </div>

        {/* 4 Principles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {whyUsPrinciples.map((principle, index) => (
            <div
              key={principle.id}
              className="bg-[hsl(0_0%_10%)] border border-white/10 hover:border-[hsl(119_99%_46%/0.3)] rounded-2xl p-8 sm:p-10 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-mono text-[hsl(119_99%_46%)] bg-[hsl(119_99%_46%/0.08)] border border-[hsl(119_99%_46%/0.25)] px-3 py-1 rounded-full">
                    Principle 0{index + 1}
                  </span>
                  <CheckCircle2 className="w-5 h-5 text-[hsl(119_99%_46%)] opacity-70 group-hover:opacity-100 transition-opacity" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 tracking-tight group-hover:text-[hsl(119_99%_46%)] transition-colors">
                  {principle.title}
                </h3>
              </div>
              <p className="text-[hsl(0_0%_65%)] text-sm md:text-base leading-relaxed font-light mt-4">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
