import React from 'react'
import { techStackData } from '../data/techStack'
import { TechIcon, techLabel } from './TechIcon'

export const TechStackSection: React.FC = () => (
  <section
    id="stack"
    aria-labelledby="stack-title"
    className="w-full bg-[hsl(0_0%_7%)] py-24 md:py-32 px-5 sm:px-8 lg:px-14 border-t border-white/10"
  >
    <div className="max-w-7xl mx-auto">
      <div className="max-w-2xl mb-14 md:mb-16">
        <p className="text-sm text-[hsl(119_99%_46%)] mb-4">Our stack</p>
        <h2 id="stack-title" className="text-section-title text-white mb-4">
          The right tool for the problem.
        </h2>
        <p className="text-[hsl(0_0%_65%)] text-base leading-relaxed">
          These are the tools we work with. We pick stable, maintainable technology that suits your
          product, not every tool on every project.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {techStackData.map((category) => (
          <div key={category.category} className="border border-white/10 rounded-2xl p-6 bg-[hsl(0_0%_10%)]">
            <h3 className="text-sm font-semibold text-white capitalize mb-5 pb-4 border-b border-white/10">
              {category.category}
            </h3>
            <ul className="space-y-3.5">
              {category.items.map((tech) => (
                <li key={tech} className="flex items-center gap-3 text-sm text-[hsl(0_0%_80%)]">
                  <TechIcon name={tech} className="w-5 h-5 flex-shrink-0" />
                  {techLabel(tech)}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
)
