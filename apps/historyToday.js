import plugin from '../../../lib/plugins/plugin.js'
import { HttpClient } from '#luoluo'

const HOSTS = [
  'https://60s.crystelf.top',
  'https://60s.zellon.top'
]

async function getHistoryText () {
  for (const host of HOSTS) {
    const text = await HttpClient.fetchText(`${host}/v2/today-in-history?encoding=text`, { timeout: 8000 })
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
