import React from 'react'
import { useRows, useSetting } from '../hooks/useRows'
import { waLink } from '../lib/env'
import type { PricingPlan } from '../types/content'

export const PricingSection: React.FC = () => {
  const showPricing = useSetting<boolean>('show_pricing', false)
  const { rows } = useRows<PricingPlan>('pricing_plans', 'sort_order', true)
  const visible = showPricing && rows.length > 0

  return (
    <section
      id="pricing"
      className="relative w-full bg-[hsl(0_0%_7%)] py-24 md:py-32 px-5 sm:px-8 lg:px-14 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        <p className="text-sm text-[hsl(119_99%_46%)] mb-4">Pricing</p>
        <h2 className="text-section-title font-semibold tracking-tight text-white leading-tight">
          Pricing that follows your scope.
        </h2>

        {visible ? (
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {rows.map((p) => (
              <article key={p.id} className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <h3 className="text-xl font-semibold text-white">{p.name}</h3>
                <p className="mt-3 text-3xl font-bold text-[hsl(119_99%_46%)]">{p.price?.trim() || 'Custom'}</p>
                {p.description && <p className="mt-3 text-sm font-light text-[hsl(0_0%_65%)]">{p.description}</p>}
                <ul className="mt-4 flex-1 space-y-2 text-sm text-[hsl(0_0%_80%)]">
                  {(p.features ?? []).map((f) => (
                    <li key={f} className="flex gap-2">
                      <span className="text-[hsl(119_99%_46%)]">+</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href={waLink(`Hello CodWebX, I am interested in the ${p.name} plan.`)}
                  className="mt-6 rounded-full border border-[hsl(119_99%_46%)] px-5 py-2.5 text-center text-sm font-semibold text-[hsl(119_99%_46%)] transition-colors hover:bg-[hsl(119_99%_46%)] hover:text-black"
                >
                  Talk to team
                </a>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-2xl border border-white/10 p-8">
            <p className="max-w-xl text-sm md:text-base font-light text-[hsl(0_0%_70%)]">
              Every project is different. Tell us what you need and we will send a clear proposal after a short discovery call.
            </p>
            <a
              href={waLink()}
              className="mt-6 inline-block rounded-full bg-[hsl(119_99%_46%)] px-6 py-2.5 text-sm font-semibold text-black"
            >
              Talk to team
            </a>
          </div>
        )}
      </div>
    </section>
  )
}
