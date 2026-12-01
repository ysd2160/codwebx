import React, { useState } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { projectsData } from '../data/projects'
import { Project } from '../types'
import { CaseStudyModal } from './CaseStudyModal'
import { TechBadge } from './TechIcon'

interface PortfolioSectionProps {
  onStartProject?: (context?: string) => void
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ onStartProject }) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const handleStartProject = (context?: string) => {
    if (onStartProject) {
      onStartProject(context)
    } else {
      document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="w-full bg-[hsl(0_0%_7%)] py-24 md:py-32 px-5 sm:px-8 lg:px-14 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-14 md:mb-16">
          <p className="text-sm text-[hsl(119_99%_46%)] mb-4">Selected work</p>
          <h2 id="work-title" className="text-section-title text-white mb-4">
            Built for a real business.
          </h2>
          <p className="text-[hsl(0_0%_65%)] text-base leading-relaxed">
            A delivered project, running in daily use.
          </p>
        </div>

        {projectsData.map((project) => (
          <article
            key={project.id}
            className="grid grid-cols-1 lg:grid-cols-12 gap-0 border border-white/10 rounded-2xl overflow-hidden bg-[hsl(0_0%_10%)]"
          >
            <div className="lg:col-span-7 relative flex items-center justify-center bg-black/40 p-6 min-h-72 border-b lg:border-b-0 lg:border-r border-white/10">
              <img
                src={project.image}
                alt={`${project.name} website and POS screens`}
                width={900}
                height={600}
                loading="lazy"
                decoding="async"
                className="max-h-[420px] w-auto max-w-full object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                }}
              />
            </div>

            <div className="lg:col-span-5 p-7 md:p-10 flex flex-col">
              <div className="flex items-center gap-3 mb-4">
                <img
                  src="/assets/images/good-vibes-logo.webp"
                  alt="Good Vibes Cafe logo"
                  width={28}
                  height={28}
                  loading="lazy"
                  className="w-7 h-7 rounded-full object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                  }}
                />
                <p className="text-xs text-[hsl(0_0%_60%)] uppercase tracking-wider">{project.category}</p>
              </div>

              <h3 className="text-2xl md:text-3xl font-semibold text-white mb-3">{project.name}</h3>
              <p className="text-[hsl(0_0%_70%)] leading-relaxed mb-6">{project.description}</p>

              <ul className="space-y-2.5 mb-6">
                {project.features?.slice(0, 4).map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-[hsl(0_0%_78%)]">
                    <Check className="w-4 h-4 mt-0.5 text-[hsl(119_99%_46%)] flex-shrink-0" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mb-8">
                {project.techStack.map((t) => (
                  <TechBadge key={t} name={t} />
                ))}
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="mt-auto inline-flex items-center gap-2 text-sm font-medium text-[hsl(119_99%_46%)] hover:underline w-fit cursor-pointer"
              >
                Read the case study
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <p className="text-[hsl(0_0%_60%)] text-sm">Have a similar project in mind?</p>
          <button
            type="button"
            onClick={() => handleStartProject('general project enquiry')}
            className="inline-flex items-center gap-2 text-white border border-white/25 text-sm px-6 py-3 rounded-full hover:border-white/60 transition-colors cursor-pointer"
          >
            Talk to us
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onStartSimilarProject={(name) => handleStartProject(`interested in a solution like ${name}`)}
      />
    </section>
  )
}
