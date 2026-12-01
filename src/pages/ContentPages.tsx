import React, { useEffect, useState } from 'react'
import { SubPageLayout } from '../components/SubPageLayout'
import { usePageMeta, useRows } from '../hooks/useRows'
import { supabaseReady, waLink } from '../lib/env'
import type { ContentItem } from '../types/content'

interface ListProps {
  table: string
  base: string
  title: string
  intro: string
}

const ListPage: React.FC<ListProps> = ({ table, base, title, intro }) => {
  const { rows, loading } = useRows<ContentItem>(table)
  usePageMeta(`${title} | CodWebX`, intro, `${base}/`)

  return (
    <SubPageLayout>
      <h1 className="text-4xl font-extrabold sm:text-5xl">{title}</h1>
      <p className="mt-4 max-w-xl font-light text-[hsl(0_0%_65%)]">{intro}</p>
      {!loading && rows.length === 0 && (
        <p className="mt-10 text-[hsl(0_0%_55%)]">Nothing published yet. Check back soon.</p>
      )}
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {rows.map((r) => (
          <a
            key={r.id}
            href={`${base}/${r.slug}/`}
            className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-colors hover:border-[hsl(119_99%_46%)]/60"
          >
            {r.image_url && (
              <img src={r.image_url} alt={r.title} loading="lazy" className="aspect-video w-full object-cover" />
            )}
            <div className="p-5">
              {(r.category || r.client) && (
                <p className="text-xs font-mono uppercase tracking-wider text-[hsl(119_99%_46%)]">
                  {r.category || r.client}
                </p>
              )}
              <h2 className="mt-1 text-lg font-semibold">{r.title}</h2>
              {r.summary && <p className="mt-2 text-sm font-light text-[hsl(0_0%_65%)]">{r.summary}</p>}
            </div>
          </a>
        ))}
      </div>
    </SubPageLayout>
  )
}

interface DetailProps {
  table: string
  base: string
  slug: string
  backLabel: string
}

const DetailPage: React.FC<DetailProps> = ({ table, base, slug, backLabel }) => {
  const [item, setItem] = useState<ContentItem | null>(null)
  const [state, setState] = useState<'loading' | 'ok' | 'missing'>('loading')

  useEffect(() => {
    if (!supabaseReady) {
      setState('missing')
      return
    }
    let active = true
    import('../lib/supabase').then(({ supabase }) =>
      supabase
        .from(table)
        .select('*')
        .eq('slug', slug)
        .eq('published', true)
        .maybeSingle()
        .then(({ data }) => {
          if (!active) return
          if (data) {
            setItem(data as ContentItem)
            setState('ok')
          } else {
            setState('missing')
          }
        }),
    )
    return () => {
      active = false
    }
  }, [table, slug])

  usePageMeta(
    item ? `${item.title} | CodWebX` : 'CodWebX',
    item?.summary || 'CodWebX, website, app and software development in Ahmedabad.',
    `${base}/${slug}/`,
    state === 'missing',
  )

  return (
    <SubPageLayout>
      <a href={`${base}/`} className="text-sm text-[hsl(0_0%_65%)] hover:text-white">
        &larr; {backLabel}
      </a>
      {state === 'loading' && <p className="mt-8 text-[hsl(0_0%_55%)]">Loading...</p>}
      {state === 'missing' && (
        <p className="mt-8 text-[hsl(0_0%_70%)]">This page was not found. It may be unpublished or moved.</p>
      )}
      {state === 'ok' && item && (
        <article className="mt-6 max-w-2xl">
          <h1 className="text-3xl font-extrabold sm:text-5xl">{item.title}</h1>
          {item.client && <p className="mt-3 text-[hsl(119_99%_46%)]">{item.client}</p>}
          {item.image_url && <img src={item.image_url} alt={item.title} className="mt-8 w-full rounded-2xl" />}
          <div className="mt-8">
            {(item.content ?? '').split(/\n{2,}/).map((p, i) => (
              <p key={i} className="mb-5 whitespace-pre-line font-light leading-relaxed text-[hsl(0_0%_80%)]">
                {p}
              </p>
            ))}
          </div>
          {item.tags && item.tags.length > 0 && (
            <p className="mt-6 text-sm text-[hsl(0_0%_55%)]">{item.tags.join(', ')}</p>
          )}
          <a
            href={waLink(`Hello CodWebX, I read "${item.title}" and want to discuss a project.`)}
            className="mt-10 inline-block rounded-full bg-[hsl(119_99%_46%)] px-6 py-2.5 text-sm font-semibold text-black"
          >
            Talk to team
          </a>
        </article>
      )}
    </SubPageLayout>
  )
}

export const CaseStudiesPage: React.FC = () => (
  <ListPage
    table="case_studies"
    base="/case-studies"
    title="Case studies"
    intro="Real problems we solved for real businesses, and how we did it."
  />
)
export const CaseStudyDetail: React.FC<{ slug: string }> = ({ slug }) => (
  <DetailPage table="case_studies" base="/case-studies" slug={slug} backLabel="All case studies" />
)
export const BlogPage: React.FC = () => (
  <ListPage
    table="blog_posts"
    base="/blog"
    title="Blog"
    intro="Notes on websites, software and running a small business online."
  />
)
export const BlogDetail: React.FC<{ slug: string }> = ({ slug }) => (
  <DetailPage table="blog_posts" base="/blog" slug={slug} backLabel="All posts" />
)
