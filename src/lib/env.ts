const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

export const SUPABASE_URL = url ?? ''
export const SUPABASE_KEY = key ?? ''
export const supabaseReady = Boolean(url && key)
export const WHATSAPP_NUMBER = '917575097762'

export const waLink = (
  text = 'Hello CodWebX, I would like to discuss a project with you.',
): string => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
