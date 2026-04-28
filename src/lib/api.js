import { n8nGet, n8nPost } from './n8n'

export async function fetchMenuItems() {
  const data = await n8nGet('/webhook/group-buy/menu')
  return Array.isArray(data) ? data : null
}

export async function fetchPickupLocations() {
  const data = await n8nGet('/webhook/group-buy/locations')
  return Array.isArray(data) ? data : null
}

export async function fetchRestaurantSettings() {
  const data = await n8nGet('/webhook/group-buy/settings')
  return data && typeof data === 'object' ? data : null
}

export async function submitOrder(payload) {
  return n8nPost('/webhook/group-buy/order', payload)
}

export async function fetchAiSuggestion(cartItems, menuItems) {
  const data = await n8nPost('/webhook/group-buy/ai-suggest', {
    cart: cartItems.map(({ item, qty }) => ({ id: item.id, name_en: item.name_en, qty })),
    menu: menuItems.map((item) => ({ id: item.id, name_en: item.name_en, category: item.category })),
  })
  if (!data || !data.item_id) return null
  return data
}
