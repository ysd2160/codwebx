import React from 'react'
import { useRows } from '../hooks/useRows'
import { waLink } from '../lib/env'
import type { Demo } from '../types/content'

export const DemosSection: React.FC = () => {
  const { rows, loading } = useRows<Demo>('demos', 'sort_order', true)

  return (
    <section
      id="demos"
      className="relative w-full bg-[hsl(0_0%_7%)] py-24 md:py-32 px-5 sm:px-8 lg:px-14 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        <p className="text-sm text-[hsl(119_99%_46%)] mb-4">Live demos</p>
        <h2 className="text-section-title font-semibold tracking-tight text-white leading-tight">
          See it working before you decide.
        </h2>
        <p className="mt-4 max-w-xl text-sm md:text-base font-light text-[hsl(0_0%_65%)]">
          Open a live demo, click around, and tell us what you would change. No commitment.
        </p>

        {!loading && rows.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-white/10 p-8">
            <p className="text-[hsl(0_0%_70%)] text-sm md:text-base">
              New demos are being added. Message us on WhatsApp and we will walk you through one today.
            </p>
            <a
              href={waLink('Hello CodWebX, I would like to see a demo.')}
              className="mt-6 inline-block rounded-full bg-[hsl(119_99%_46%)] px-6 py-2.5 text-sm font-semibold text-black"
            >
              Request a demo
            </a>
          </div>
        ) : (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rows.map((d) => (
              <article
                key={d.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
              >
                {d.image_url && (
                  <img src={d.image_url} alt={d.title} loading="lazy" className="aspect-video w-full object-cover" />
                )}
                <div className="flex flex-1 flex-col p-5">
                  {d.category && <p className="text-xs font-mono uppercase tracking-wider text-[hsl(119_99%_46%)]">{d.category}</p>}
                  <h3 className="mt-1 text-lg font-semibold text-white">{d.title}</h3>
                  {d.description && <p className="mt-2 flex-1 text-sm font-light text-[hsl(0_0%_65%)]">{d.description}</p>}
                  {d.demo_url && (
                    <a
                      href={d.demo_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 text-sm font-semibold text-[hsl(119_99%_46%)] hover:underline"
                    >
                      Open live demo
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
