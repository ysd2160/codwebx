import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import { TechIcon, techLabel } from './TechIcon'

interface HeroSectionProps {
  onExploreWork?: () => void
  onStartProject?: () => void
}

const heroTech = ['react', 'node.js', 'mongodb', 'laravel', 'postgresql', 'typescript']

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreWork, onStartProject }) => {
  const scrollTo = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative bg-[hsl(0_0%_7%)] pt-32 sm:pt-40 pb-20 md:pb-28 px-5 sm:px-8 lg:px-14">
      <div className="max-w-7xl mx-auto">
        <p className="text-sm text-[hsl(119_99%_46%)] mb-5">CodWebX · IT company in Ahmedabad</p>

        <h1 className="text-hero font-bold text-white max-w-4xl mb-6">
          Website, app and software development in Ahmedabad.
        </h1>

        <p className="text-body-fluid text-[hsl(0_0%_70%)] max-w-2xl mb-10">
          We build business websites, web and mobile applications, and custom software. You talk
          directly to the engineers doing the work, from the first call to launch.
        </p>

        <div className="flex flex-wrap items-center gap-4 mb-16">
          <button
            onClick={() => (onStartProject ? onStartProject() : scrollTo('#contact'))}
            type="button"
            className="inline-flex items-center gap-2 bg-[hsl(119_99%_46%)] text-[hsl(0_0%_4%)] text-sm sm:text-base font-semibold px-7 py-3.5 rounded-full hover:bg-[hsl(119_99%_52%)] transition-colors cursor-pointer"
          >
            Start a project
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            onClick={() => (onExploreWork ? onExploreWork() : scrollTo('#work'))}
            type="button"
            className="inline-flex items-center gap-2 text-white border border-white/25 text-sm sm:text-base font-medium px-7 py-3.5 rounded-full hover:border-white/60 transition-colors cursor-pointer"
          >
            See our work
          </button>
        </div>

        <div>
          <p className="text-xs text-[hsl(0_0%_55%)] mb-4">Technologies we work with</p>
          <ul className="flex flex-wrap gap-x-8 gap-y-4">
            {heroTech.map((t) => (
              <li key={t} className="flex items-center gap-2.5 text-sm text-[hsl(0_0%_75%)]">
                <TechIcon name={t} className="w-6 h-6" />
                {techLabel(t)}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
