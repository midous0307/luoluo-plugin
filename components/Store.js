const PREFIX = 'luoluo:'

export function redis () {
  return globalThis.redis || null
}

export const key = (...parts) => PREFIX + parts.join(':')

export async function getJSON (k, def = null) {
  const r = redis()
  if (!r) return def
  try {
    const txt = await r.get(k.startsWith(PREFIX) ? k : key(k))
    return txt ? JSON.parse(txt) : def
  } catch { return def }
}

export async function setJSON (k, val, ttl = 3600 * 24 * 365) {
  const r = redis()
  if (!r) return false
  try {
    await r.set(k.startsWith(PREFIX) ? k : key(k), JSON.stringify(val), { EX: ttl })
    return true
  } catch { return false }
}

export async function del (k) {
  const r = redis()
  if (!r) return false
  try {
    await r.del(k.startsWith(PREFIX) ? k : key(k))
    return true
  } catch { return false }
}

export default { redis, key, getJSON, setJSON, del }
