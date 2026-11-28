import plugin from '../../../lib/plugins/plugin.js'

// 老版本 Yunzai 没有全局 fetch，就退回 node-fetch
const fetchFn = globalThis.fetch || (await import('node-fetch')).default

const HOSTS = [
  'https://60s.crystelf.top',
  'https://60s.zellon.top'
]

async function request (url, timeout = 8000) {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), timeout)
  try {
    const res = await fetchFn(url, {
      signal: ctrl.signal,
      headers: { 'User-Agent': 'luoluo-plugin' }
    })
    if (!res.ok) return null
    return await res.text()
  } catch (e) {
    return null
  } finally {
    clearTimeout(timer)
  }
}

async function getHistoryText () {
  for (const host of HOSTS) {
    const text = await request(`${host}/v2/today-in-history?encoding=text`)
    if (text && text.trim().startsWith('历史上的今天')) return text.trim()
  }
  return null
}

export class historyToday extends plugin {
  constructor () {
    super({
      name: '落落插件:历史上的今天',
      dsc: '历史上的今天',
      event: 'message',
      priority: 800,
      rule: [
        { reg: '^#历史上的今天$', fnc: 'historyToday' }
      ]
    })
  }

  async historyToday (e) {
    const text = await getHistoryText()
    await e.reply(text || '历史上的今天暂时连不上，等会儿再问吧', true)
    return true
  }
}
