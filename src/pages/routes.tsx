import React, { lazy, Suspense } from 'react'

const AdminPage = lazy(() => import('./AdminPage'))
const CaseStudiesPage = lazy(() => import('./ContentPages').then((m) => ({ default: m.CaseStudiesPage })))
const CaseStudyDetail = lazy(() => import('./ContentPages').then((m) => ({ default: m.CaseStudyDetail })))
const BlogPage = lazy(() => import('./ContentPages').then((m) => ({ default: m.BlogPage })))
const BlogDetail = lazy(() => import('./ContentPages').then((m) => ({ default: m.BlogDetail })))

const wrap = (el: React.JSX.Element): React.JSX.Element => (
  <Suspense
    fallback={<div className="min-h-screen bg-[hsl(0_0%_7%)] p-8 text-sm text-[hsl(0_0%_55%)] font-sora">Loading...</div>}
  >
    {el}
  </Suspense>
)

// Returns a page for /admin, /case-studies/* and /blog/*, or null for the normal home page.
export function resolveExtraRoute(pathname: string): React.JSX.Element | null {
  const parts = pathname.split('/').filter(Boolean)
  const slug = parts[1] ? decodeURIComponent(parts[1]) : ''
  if (parts[0] === 'admin') return wrap(<AdminPage />)
  if (parts[0] === 'case-studies') return wrap(slug ? <CaseStudyDetail slug={slug} /> : <CaseStudiesPage />)
  if (parts[0] === 'blog') return wrap(slug ? <BlogDetail slug={slug} /> : <BlogPage />)
  return null
}
