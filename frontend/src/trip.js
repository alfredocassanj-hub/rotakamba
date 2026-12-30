const BASE = (import.meta.env.VITE_FIREBASE_URL || '').replace(/\/$/, '')
export const configured = Boolean(BASE)

export async function api(id, method = 'GET', body) {
  const res = await fetch(`${BASE}/trips/${id}.json`, { method, body: body && JSON.stringify(body) })
  if (!res.ok) throw new Error(res.status)
  return res.json()
}

export function meters([a, b], [c, d]) {
  const r = Math.PI / 180
  const h = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2
  return 12742000 * Math.asin(Math.sqrt(h))
}
