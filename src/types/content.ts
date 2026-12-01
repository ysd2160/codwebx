export interface ContentItem {
  id: string
  slug: string
  title: string
  client?: string | null
  category?: string | null
  summary?: string | null
  content?: string | null
  image_url?: string | null
  tags?: string[] | null
  created_at: string
}

export interface Demo {
  id: string
  title: string
  category?: string | null
  description?: string | null
  demo_url?: string | null
  image_url?: string | null
}

export interface PricingPlan {
  id: string
  name: string
  description?: string | null
  price?: string | null
  features?: string[] | null
}
