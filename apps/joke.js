import plugin from '../../../lib/plugins/plugin.js'
import { segment } from 'oicq'

const PLUGIN = '落落插件'

const API = 'https://api.tianapi.com/joke/index?key=bd3bffa6239428252b083784aa929736'

// 老版本 Yunzai 没有全局 fetch，就退回 node-fetch
const fetchFn = globalThis.fetch || (await import('node-fetch')).default

async function getJoke (timeout = 8000) {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), timeout)
  try {
    const res = await fetchFn(API, {
      signal: ctrl.signal,
      headers: { 'User-Agent': 'luoluo-plugin' }
    })
    if (!res.ok) return null
    const data = await res.json()
    if (data.code !== 200) return null
    const list = data.newslist
    if (!Array.isArray(list) || !list.length) return null
    const item = list[Math.floor(Math.random() * list.length)]
    const content = String(item?.content || '').trim()
    return content || null
  } catch (e) {
    return null
  } finally {
    clearTimeout(timer)
  }
}

export class joke extends plugin {
  constructor () {
    super({
      name: '落落插件:讲个笑话',
      dsc: '讲个笑话',
      event: 'message',
      priority: 800,
      rule: [
        { reg: '^#.*(讲个笑话|讲笑话|来个笑话|笑话)$', fnc: 'joke' }
      ]
    })
  }

  async joke (e) {
    const content = await getJoke()
    if (!content) {
      logger.error(`${PLUGIN}:笑话接口请求失败，本次不发送`)
      return true
    }
    await e.reply([segment.at(e.user_id), '\n', content], true)
    return true
  }
}
