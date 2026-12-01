import React, { useCallback, useEffect, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'
import { supabaseReady } from '../lib/env'
import { usePageMeta } from '../hooks/useRows'

type FieldType = 'text' | 'textarea' | 'number' | 'bool' | 'list' | 'image'
interface Field {
  name: string
  label: string
  type: FieldType
  hint?: string
}
interface Tab {
  table: string
  label: string
  titleKey: string
  fields: Field[]
}
type Row = Record<string, unknown>

const contentFields = (extra: Field[] = []): Field[] => [
  { name: 'title', label: 'Title', type: 'text' },
  { name: 'slug', label: 'URL slug', type: 'text', hint: 'Leave empty to create it from the title' },
  ...extra,
  { name: 'summary', label: 'Short summary', type: 'textarea' },
  { name: 'content', label: 'Full content', type: 'textarea', hint: 'Leave a blank line between paragraphs' },
  { name: 'image_url', label: 'Cover image', type: 'image' },
  { name: 'tags', label: 'Tags', type: 'list', hint: 'Separate with commas' },
  { name: 'published', label: 'Published (visible on the site)', type: 'bool' },
]

const TABS: Tab[] = [
  {
    table: 'case_studies',
    label: 'Case studies',
    titleKey: 'title',
    fields: contentFields([
      { name: 'client', label: 'Client', type: 'text' },
      { name: 'category', label: 'Category', type: 'text' },
    ]),
  },
  { table: 'blog_posts', label: 'Blog posts', titleKey: 'title', fields: contentFields() },
  {
    table: 'demos',
    label: 'Demos',
    titleKey: 'title',
    fields: [
      { name: 'title', label: 'Title', type: 'text' },
      { name: 'category', label: 'Category', type: 'text', hint: 'Example: Cafe, Pharmacy, Restaurant' },
      { name: 'description', label: 'Description', type: 'textarea' },
      { name: 'demo_url', label: 'Live demo URL', type: 'text', hint: 'Example: https://cafe.codwebx.in' },
      { name: 'image_url', label: 'Screenshot', type: 'image' },
      { name: 'sort_order', label: 'Order (small number first)', type: 'number' },
      { name: 'published', label: 'Published (visible on the site)', type: 'bool' },
    ],
  },
  {
    table: 'pricing_plans',
    label: 'Pricing',
    titleKey: 'name',
    fields: [
      { name: 'name', label: 'Plan name', type: 'text' },
      { name: 'price', label: 'Price text', type: 'text', hint: 'Example: Starting at 25,000 INR' },
      { name: 'description', label: 'Description', type: 'textarea' },
      { name: 'features', label: 'Features', type: 'list', hint: 'Separate with commas or new lines' },
      { name: 'sort_order', label: 'Order (small number first)', type: 'number' },
      { name: 'published', label: 'Published (visible when prices are on)', type: 'bool' },
    ],
  },
]

const slugify = (s: string) =>
  s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')

const inputCls =
  'w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-[hsl(119_99%_46%)]'
const btnCls =
  'rounded-full bg-[hsl(119_99%_46%)] px-5 py-2 text-sm font-semibold text-black disabled:opacity-50'
const ghostCls =
  'rounded-full border border-white/20 px-4 py-2 text-sm text-white/80 hover:border-white/50'

const AdminPage: React.FC = () => {
  const [session, setSession] = useState<Session | null>(null)
  const [checking, setChecking] = useState<boolean>(supabaseReady)
  usePageMeta('Admin | CodWebX', 'CodWebX admin', '/admin/', true)

  useEffect(() => {
    if (!supabaseReady) return
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setChecking(false)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => setSession(s))
    return () => sub.subscription.unsubscribe()
  }, [])

  return (
    <div className="min-h-screen bg-[hsl(0_0%_7%)] px-5 py-10 text-white font-sora">
      <div className="mx-auto max-w-3xl">
        {!supabaseReady ? (
          <p className="text-white/70">
            Supabase is not set up yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY (see README-UPDATE.md), then
            restart the site.
          </p>
        ) : checking ? (
          <p className="text-white/50">Loading...</p>
        ) : session ? (
          <Dashboard email={session.user.email ?? ''} />
        ) : (
          <Login />
        )}
      </div>
    </div>
  )
}

export default AdminPage

const Login: React.FC = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async () => {
    setBusy(true)
    setError('')
    const { error: err } = await supabase.auth.signInWithPassword({ email, password })
    if (err) setError(err.message)
    setBusy(false)
  }

  return (
    <div className="mx-auto mt-16 max-w-sm">
      <h1 className="text-2xl font-bold">Admin sign in</h1>
      <div className="mt-6 space-y-3">
        <input className={inputCls} type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input
          className={inputCls}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
        />
        {error && <p className="text-sm text-red-400">{error}</p>}
        <button className={btnCls} onClick={submit} disabled={busy}>
          {busy ? 'Signing in...' : 'Sign in'}
        </button>
      </div>
    </div>
  )
}

const ImageInput: React.FC<{ value: string; onChange: (url: string) => void }> = ({ value, onChange }) => {
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')

  const upload = async (file: File) => {
    setBusy(true)
    setErr('')
    const safe = file.name.toLowerCase().replace(/[^a-z0-9.]+/g, '-')
    const path = `${Date.now()}-${safe}`
    const { error } = await supabase.storage.from('media').upload(path, file)
    if (error) {
      setErr(`Upload failed: ${error.message}`)
    } else {
      onChange(supabase.storage.from('media').getPublicUrl(path).data.publicUrl)
    }
    setBusy(false)
  }

  return (
    <div>
      <input className={inputCls} placeholder="Paste an image URL, or upload below" value={value} onChange={(e) => onChange(e.target.value)} />
      <input
        type="file"
        accept="image/*"
        className="mt-2 text-xs text-white/60"
        onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])}
      />
      {busy && <p className="mt-1 text-xs text-white/50">Uploading...</p>}
      {err && <p className="mt-1 text-xs text-red-400">{err}</p>}
      {value && <img src={value} alt="preview" className="mt-2 h-24 rounded-lg object-cover" />}
    </div>
  )
}

const Dashboard: React.FC<{ email: string }> = ({ email }) => {
  const [tabIdx, setTabIdx] = useState(0)
  const tab = TABS[tabIdx]
  const [rows, setRows] = useState<Row[]>([])
  const [editing, setEditing] = useState<Row | null>(null)
  const [msg, setMsg] = useState('')
  const [showPricing, setShowPricing] = useState(false)

  const load = useCallback(async () => {
    const { data, error } = await supabase.from(tab.table).select('*').order('created_at', { ascending: false })
    if (error) setMsg(error.message)
    setRows((data as Row[]) ?? [])
  }, [tab.table])

  useEffect(() => {
    setEditing(null)
    setMsg('')
    load()
  }, [load])

  useEffect(() => {
    supabase
      .from('site_settings')
      .select('value')
      .eq('key', 'show_pricing')
      .maybeSingle()
      .then(({ data }) => setShowPricing(data?.value === true))
  }, [])

  const startEdit = (row: Row) => {
    const copy: Row = { ...row }
    for (const f of tab.fields) {
      if (f.type === 'list') copy[f.name] = ((row[f.name] as string[] | null) ?? []).join(', ')
    }
    setEditing(copy)
  }

  const startNew = () => {
    const blank: Row = {}
    for (const f of tab.fields) blank[f.name] = f.type === 'bool' ? false : f.type === 'number' ? 0 : ''
    setEditing(blank)
  }

  const save = async () => {
    if (!editing) return
    const payload: Row = {}
    for (const f of tab.fields) {
      const v = editing[f.name]
      if (f.type === 'list') {
        payload[f.name] = String(v ?? '')
          .split(/[,\n]/)
          .map((s) => s.trim())
          .filter(Boolean)
      } else if (f.type === 'number') payload[f.name] = Number(v || 0)
      else if (f.type === 'bool') payload[f.name] = Boolean(v)
      else payload[f.name] = String(v ?? '')
    }
    if (tab.fields.some((f) => f.name === 'slug')) {
      payload.slug = slugify(String(payload.slug || payload.title || ''))
    }
    const { error } = editing.id
      ? await supabase.from(tab.table).update(payload).eq('id', editing.id as string)
      : await supabase.from(tab.table).insert(payload)
    if (error) {
      setMsg(`Could not save: ${error.message}`)
      return
    }
    setMsg('Saved.')
    setEditing(null)
    load()
  }

  const remove = async (id: string) => {
    if (!window.confirm('Delete this item permanently?')) return
    const { error } = await supabase.from(tab.table).delete().eq('id', id)
    setMsg(error ? `Could not delete: ${error.message}` : 'Deleted.')
    load()
  }

  const togglePricing = async (on: boolean) => {
    setShowPricing(on)
    const { error } = await supabase.from('site_settings').upsert({ key: 'show_pricing', value: on })
    setMsg(
      error
        ? `Could not update: ${error.message}`
        : on
          ? 'Prices are now visible on the site.'
          : 'Prices are hidden. Visitors see "Talk to team".',
    )
  }

  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">CodWebX admin</h1>
        <div className="flex items-center gap-3 text-sm text-white/60">
          <span className="hidden sm:inline">{email}</span>
          <button className={ghostCls} onClick={() => supabase.auth.signOut()}>
            Sign out
          </button>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {TABS.map((t, i) => (
          <button key={t.table} onClick={() => setTabIdx(i)} className={i === tabIdx ? btnCls : ghostCls}>
            {t.label}
          </button>
        ))}
      </div>

      {tab.table === 'pricing_plans' && (
        <label className="mt-6 flex items-center gap-3 rounded-xl border border-white/10 p-4 text-sm">
          <input type="checkbox" checked={showPricing} onChange={(e) => togglePricing(e.target.checked)} />
          Show prices on the public site (off = visitors see "Talk to team")
        </label>
      )}

      {msg && <p className="mt-4 text-sm text-[hsl(119_99%_46%)]">{msg}</p>}

      {editing ? (
        <div className="mt-6 space-y-4 rounded-2xl border border-white/10 p-5">
          {tab.fields.map((f) => (
            <div key={f.name}>
              {f.type === 'bool' ? (
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={Boolean(editing[f.name])}
                    onChange={(e) => setEditing({ ...editing, [f.name]: e.target.checked })}
                  />
                  {f.label}
                </label>
              ) : (
                <>
                  <label className="mb-1 block text-sm text-white/70">{f.label}</label>
                  {f.type === 'image' ? (
                    <ImageInput
                      value={String(editing[f.name] ?? '')}
                      onChange={(url) => setEditing({ ...editing, [f.name]: url })}
                    />
                  ) : f.type === 'textarea' ? (
                    <textarea
                      rows={f.name === 'content' ? 10 : 3}
                      className={inputCls}
                      value={String(editing[f.name] ?? '')}
                      onChange={(e) => setEditing({ ...editing, [f.name]: e.target.value })}
                    />
                  ) : (
                    <input
                      className={inputCls}
                      type={f.type === 'number' ? 'number' : 'text'}
                      value={String(editing[f.name] ?? '')}
                      onChange={(e) => setEditing({ ...editing, [f.name]: e.target.value })}
                    />
                  )}
                  {f.hint && <p className="mt-1 text-xs text-white/40">{f.hint}</p>}
                </>
              )}
            </div>
          ))}
          <div className="flex gap-3">
            <button className={btnCls} onClick={save}>
              Save
            </button>
            <button className={ghostCls} onClick={() => setEditing(null)}>
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          <button className={`${btnCls} mt-6`} onClick={startNew}>
            Add new
          </button>
          <ul className="mt-4 divide-y divide-white/10 rounded-2xl border border-white/10">
            {rows.length === 0 && <li className="p-5 text-sm text-white/50">Nothing here yet. Add your first item.</li>}
            {rows.map((r) => (
              <li key={String(r.id)} className="flex items-center justify-between gap-3 p-4">
                <div className="min-w-0">
                  <p className="truncate font-medium">{String(r[tab.titleKey] ?? 'Untitled')}</p>
                  <p className="text-xs text-white/40">{r.published ? 'Published' : 'Draft'}</p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button className={ghostCls} onClick={() => startEdit(r)}>
                    Edit
                  </button>
                  <button className={ghostCls} onClick={() => remove(String(r.id))}>
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  )
}
