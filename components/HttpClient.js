// 统一 HTTP 入口：超时控制、默认 UA、node-fetch 兜底，失败统一返回 null
const fetchFn = globalThis.fetch || (await import('node-fetch')).default

const DEFAULT_UA = 'Mozilla/5.0 (compatible; luoluo-plugin)'

/** 返回原始 Response（调用方自行判断状态/头/内容），网络异常返回 null */
export async function request (url, opts = {}) {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), opts.timeout ?? 10000)
  try {
    return await fetchFn(url, {
      method: opts.method,
      headers: { 'User-Agent': DEFAULT_UA, ...(opts.headers || {}) },
      body: opts.body,
      redirect: opts.redirect || 'follow',
      signal: ctrl.signal
    })
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}

/** 取文本，HTTP 非 2xx 或网络异常返回 null */
export async function fetchText (url, opts = {}) {
  const res = await request(url, opts)
  if (!res?.ok) return null
  try { return await res.text() } catch { return null }
}

/** 取 JSON，解析失败返回 null */
export async function fetchJson (url, opts = {}) {
  const txt = await fetchText(url, opts)
  if (!txt) return null
  try { return JSON.parse(txt) } catch { return null }
}

/** 取二进制；默认拒绝 html/text 响应，避免把 404 页面当图片或音频 */
export async function fetchBuffer (url, opts = {}) {
  const res = await request(url, opts)
  if (!res?.ok) return null
  const ct = String(res.headers?.get?.('content-type') || '').toLowerCase()
  if (ct.includes('html') || ct.includes('text')) return null
  try { return Buffer.from(await res.arrayBuffer()) } catch { return null }
}

/** 取图片 Buffer，额外校验 content-type 与最小长度 */
export async function fetchImage (url, opts = {}) {
  const res = await request(url, opts)
  if (!res?.ok) return null
  const type = String(res.headers?.get?.('content-type') || '')
  if (!type.startsWith('image/')) return null
  try {
    const buf = Buffer.from(await res.arrayBuffer())
    return buf.length > 1024 ? buf : null
  } catch { return null }
}

export default { request, fetchText, fetchJson, fetchBuffer, fetchImage }
