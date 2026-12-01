import React from 'react'
import { waLink } from '../lib/env'

export const SubPageLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="min-h-screen bg-[hsl(0_0%_7%)] text-white font-sora">
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[hsl(0_0%_7%)]/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
        <a href="/" className="text-lg font-bold">
          Cod<span className="text-[hsl(119_99%_46%)]">WebX</span>
        </a>
        <nav className="flex items-center gap-4 text-sm text-[hsl(0_0%_70%)]">
          <a href="/case-studies/" className="hover:text-white">Case studies</a>
          <a href="/blog/" className="hover:text-white">Blog</a>
          <a href={waLink()} className="rounded-full bg-[hsl(119_99%_46%)] px-4 py-1.5 font-semibold text-black">
            Talk to team
          </a>
        </nav>
      </div>
    </header>
    <main className="mx-auto max-w-5xl px-5 py-12">{children}</main>
    <footer className="border-t border-white/10 py-8 text-center text-xs text-[hsl(0_0%_55%)]">
      © {new Date().getFullYear()} CodWebX · Ahmedabad, India ·{' '}
      <a href="/" className="hover:text-white">Back to home</a>
    </footer>
  </div>
)
