import plugin from '../../../lib/plugins/plugin.js'
import { segment } from 'oicq'
import { HttpClient } from '#luoluo'

const PLUGIN = '落落插件'

const HOSTS = [
  'https://60s.crystelf.top',
  'https://60s.zellon.top'
]

// encoding=image 会重定向到图片 CDN，跟着跳转把图片取回来
async function getNewsImage () {
  for (const host of HOSTS) {
    const buf = await HttpClient.fetchImage(`${host}/v2/60s?encoding=image`, { timeout: 10000 })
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
