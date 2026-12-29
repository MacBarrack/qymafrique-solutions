import { createClient } from "@supabase/supabase-js"

// Service-role client for server-only use. It bypasses RLS, so it must never be
// imported into a client component.
export function createAdminClient() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!url || !serviceKey) {
    throw new Error("Supabase admin credentials are not configured")
  }

  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  })
}

export interface InquiryRecord {
  id: string
  reference: string
  kind: "quote" | "contact"
  name: string
  email: string
  phone: string | null
  company: string | null
  project_type: string | null
  budget: string | null
  timeline: string | null
  description: string
  reference_links: string | null
  source_page: string | null
  status: "new" | "contacted" | "won" | "lost"
  email_delivered: boolean
  created_at: string
}
