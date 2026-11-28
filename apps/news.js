import plugin from '../../../lib/plugins/plugin.js'
import { segment } from 'oicq'

const PLUGIN = '落落插件'

// 老版本 Yunzai 没有全局 fetch，就退回 node-fetch
const fetchFn = globalThis.fetch || (await import('node-fetch')).default

const HOSTS = [
  'https://60s.crystelf.top',
  'https://60s.zellon.top'
]

// encoding=image 会重定向到图片 CDN，跟着跳转把图片取回来
async function requestImage (url, timeout = 10000) {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), timeout)
  try {
    const res = await fetchFn(url, {
      signal: ctrl.signal,
      redirect: 'follow',
      headers: { 'User-Agent': 'luoluo-plugin' }
    })
    if (!res.ok) return null
    const type = String(res.headers?.get?.('content-type') || '')
    if (!type.startsWith('image/')) return null
    const buf = Buffer.from(await res.arrayBuffer())
    return buf.length > 1024 ? buf : null
  } catch (e) {
    return null
  } finally {
    clearTimeout(timer)
  }
}

async function getNewsImage () {
  for (const host of HOSTS) {
    const buf = await requestImage(`${host}/v2/60s?encoding=image`)
    if (buf) return segment.image(buf)
  }
  return null
}

export class news extends plugin {
  constructor () {
    super({
      name: '落落插件:今日新闻',
      dsc: '每天 60 秒读懂世界',
      event: 'message',
      priority: 800,
      rule: [
        { reg: '^#(今日)?新闻$', fnc: 'news' }
      ]
    })
  }

  async news (e) {
    const msg = await getNewsImage()
    if (!msg) {
      logger.error(`${PLUGIN}:今日新闻图片获取失败`)
      return true
    }
    await e.reply(msg, true)
    return true
  }
}
