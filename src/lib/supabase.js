const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL || '').trim().replace(/\/+$/, '')
const publishableKey = (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || '').trim()

export const supabaseConfigured = Boolean(supabaseUrl && publishableKey)

export async function loadPublishedMenu() {
  if (!supabaseConfigured) return []

  const endpoint = new URL('/rest/v1/momomia_menu_items', supabaseUrl)
  endpoint.searchParams.set('select', 'id,name,category,description,image_url,is_demo,is_verified,sort_order')
  endpoint.searchParams.set('is_published', 'eq.true')
  endpoint.searchParams.set('or', '(is_demo.eq.true,is_verified.eq.true)')
  endpoint.searchParams.set('order', 'sort_order.asc')

  const response = await fetch(endpoint, {
    headers: {
      apikey: publishableKey,
      accept: 'application/json',
    },
  })

  if (!response.ok) throw new Error('The public menu catalog is unavailable.')
  return response.json()
}
