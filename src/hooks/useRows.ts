import { useEffect, useState } from 'react'
import { supabaseReady } from '../lib/env'

export function useRows<T>(table: string, order = 'created_at', ascending = false) {
  const [rows, setRows] = useState<T[]>([])
  const [loading, setLoading] = useState<boolean>(supabaseReady)

  useEffect(() => {
    if (!supabaseReady) return
    let active = true
    import('../lib/supabase').then(({ supabase }) =>
      supabase
        .from(table)
        .select('*')
        .eq('published', true)
        .order(order, { ascending })
        .then(({ data }) => {
          if (!active) return
          setRows((data as T[]) ?? [])
          setLoading(false)
        }),
    )
    return () => {
      active = false
    }
  }, [table, order, ascending])

  return { rows, loading }
}

export function useSetting<T>(key: string, fallback: T): T {
  const [value, setValue] = useState<T>(fallback)

  useEffect(() => {
    if (!supabaseReady) return
    let active = true
    import('../lib/supabase').then(({ supabase }) =>
      supabase
        .from('site_settings')
        .select('value')
        .eq('key', key)
        .maybeSingle()
        .then(({ data }) => {
          if (active && data && data.value !== null) setValue(data.value as T)
        }),
    )
    return () => {
      active = false
    }
  }, [key])

  return value
}

// Sets <title>, description and canonical for pages that are not the home page.
export function usePageMeta(title: string, description: string, path: string, noindex = false) {
  useEffect(() => {
    document.title = title
    const setMeta = (selector: string, create: () => HTMLElement, attr: string, value: string) => {
      let el = document.head.querySelector(selector) as HTMLElement | null
      if (!el) {
        el = create()
        document.head.appendChild(el)
      }
      el.setAttribute(attr, value)
    }
    setMeta('meta[name="description"]', () => {
      const m = document.createElement('meta')
      m.setAttribute('name', 'description')
      return m
    }, 'content', description)
    setMeta('link[rel="canonical"]', () => {
      const l = document.createElement('link')
      l.setAttribute('rel', 'canonical')
      return l
    }, 'href', `https://codwebx.in${path}`)
    setMeta('meta[name="robots"]', () => {
      const m = document.createElement('meta')
      m.setAttribute('name', 'robots')
      return m
    }, 'content', noindex ? 'noindex, nofollow' : 'index, follow')
  }, [title, description, path, noindex])
}
