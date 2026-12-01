import React from 'react'
import { Activity, Cloud, CreditCard, Plug, ShieldCheck } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { techIcons } from '../data/techIcons'

const generic: Record<string, { label: string; Icon: LucideIcon }> = {
  'rest apis': { label: 'REST APIs', Icon: Plug },
  'authentication systems': { label: 'Authentication', Icon: ShieldCheck },
  'cloud deployment': { label: 'Cloud deployment', Icon: Cloud },
  'payment integrations': { label: 'Payment integrations', Icon: CreditCard },
  'analytics and monitoring': { label: 'Analytics & monitoring', Icon: Activity },
}

// "React 19" -> "react", "Node.js" -> "node.js"
const normalize = (name: string): string =>
  name.toLowerCase().replace(/\s+\d+(\.\d+)*$/, '').trim()

export const techLabel = (name: string): string => {
  const key = normalize(name)
  return techIcons[key]?.label ?? generic[key]?.label ?? name
}

export const TechIcon: React.FC<{ name: string; className?: string }> = ({
  name,
  className = 'w-5 h-5',
}) => {
  const key = normalize(name)
  const brand = techIcons[key]
  if (brand) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill={brand.color} aria-hidden="true" focusable="false">
        <path d={brand.path} />
      </svg>
    )
  }
  const g = generic[key]
  return g ? <g.Icon className={`${className} text-white/70`} aria-hidden="true" /> : null
}

export const TechBadge: React.FC<{ name: string }> = ({ name }) => (
  <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-white/80">
    <TechIcon name={name} className="w-4 h-4" />
    {techLabel(name)}
  </span>
)
