import React from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { servicesData } from '../data/services'
import { TechBadge } from './TechIcon'

interface ServicesSectionProps {
  onSelectService?: (serviceName: string) => void
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const handleClick = (title: string) => {
    onSelectService?.(title)
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="w-full bg-[hsl(0_0%_7%)] py-24 md:py-32 px-5 sm:px-8 lg:px-14 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-14 md:mb-20">
          <p className="text-sm text-[hsl(119_99%_46%)] mb-4">What we build</p>
          <h2 id="services-title" className="text-section-title text-white mb-4">
            Three things, done well.
          </h2>
          <p className="text-[hsl(0_0%_65%)] text-base leading-relaxed">
            Websites, applications and custom software for businesses in Ahmedabad and beyond.
          </p>
        </div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {servicesData.map((service) => (
            <article key={service.id} className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-12 md:py-14">
              <div className="lg:col-span-5">
                <p className="text-sm text-[hsl(0_0%_50%)] mb-3">{service.number}</p>
                <h3 className="text-2xl md:text-3xl font-semibold text-white mb-3">{service.title}</h3>
                <p className="text-[hsl(0_0%_70%)] leading-relaxed">{service.heading}</p>
              </div>

              <div className="lg:col-span-7">
                <p className="text-[hsl(0_0%_75%)] leading-relaxed mb-6">{service.description}</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 mb-8">
                  {service.capabilities.map((c) => (
                    <li key={c} className="flex items-start gap-2.5 text-sm text-[hsl(0_0%_75%)]">
                      <Check className="w-4 h-4 mt-0.5 text-[hsl(119_99%_46%)] flex-shrink-0" aria-hidden="true" />
                      {c}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 mb-8">
                  {service.tech.map((t) => (
                    <TechBadge key={t} name={t} />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => handleClick(service.title)}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[hsl(119_99%_46%)] hover:underline cursor-pointer"
                >
                  {service.ctaText}
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
