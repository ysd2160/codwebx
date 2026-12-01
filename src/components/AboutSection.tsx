import React from 'react'
import { ArrowUpRight, MapPin } from 'lucide-react'

const standards = [
  {
    title: 'Direct engineer collaboration',
    desc: 'You talk directly to the engineers building your solution. No account managers or translation errors in between.',
  },
  {
    title: 'Built for actual operations',
    desc: 'Every feature is shaped around how your team really works, keeping workflows fast and cutting daily friction.',
  },
  {
    title: 'Maintainable architecture',
    desc: 'Clean code, modern stacks and modular systems that grow with your business without full rewrites.',
  },
]

export const AboutSection: React.FC = () => (
  <section
    id="about"
    aria-labelledby="about-title"
    className="w-full bg-[hsl(0_0%_7%)] py-24 md:py-32 px-5 sm:px-8 lg:px-14 border-t border-white/10"
  >
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
      <div className="lg:col-span-6">
        <p className="text-sm text-[hsl(119_99%_46%)] mb-4">About CodWebX</p>
        <h2 id="about-title" className="text-section-title text-white mb-6">
          A small team that cares about the details.
        </h2>
        <p className="text-[hsl(0_0%_78%)] text-base md:text-lg leading-relaxed mb-6">
          CodWebX is an IT company based in Ahmedabad, Gujarat, working with clients locally and
          remotely. We provide website development, application development and custom software
          development.
        </p>
        <p className="flex items-center gap-2 text-sm text-[hsl(0_0%_70%)] mb-10">
          <MapPin className="w-4 h-4 text-[hsl(119_99%_46%)]" aria-hidden="true" />
          Ahmedabad, Gujarat, India · Serving clients locally and remotely
        </p>
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault()
            document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
          }}
          className="inline-flex items-center gap-2 text-sm font-medium text-[hsl(119_99%_46%)] hover:underline"
        >
          Start a conversation with our team
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>

      <div className="lg:col-span-6">
        <ul className="divide-y divide-white/10 border-y border-white/10">
          {standards.map((item, i) => (
            <li key={item.title} className="flex gap-5 py-6">
              <span className="text-sm text-[hsl(0_0%_50%)] mt-0.5">0{i + 1}</span>
              <div>
                <h3 className="text-base font-semibold text-white mb-1">{item.title}</h3>
                <p className="text-sm text-[hsl(0_0%_68%)] leading-relaxed">{item.desc}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-[hsl(0_0%_60%)]">
          Delivered in production: Good Vibes Cafe website and POS solution (billing and inventory).
        </p>
      </div>
    </div>
  </section>
)
