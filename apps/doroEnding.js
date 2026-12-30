import plugin from '../../../lib/plugins/plugin.js'
import { segment } from 'oicq'
import { Store } from '#luoluo'
import { DORO_ENDINGS, pickDailyEnding, pickRandomEnding, fetchDoroImage } from '#luoluo.models'

const PLUGIN = '落落插件:今日doro结局'
const dailyRandom = new Map() // Redis 不可用时的进程内兜底

function todayStr () {
  const d = new Date()
  const p = n => String(n).padStart(2, '0')
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}`
}

function userId (e) {
  return String(e.sender?.user_id || e.user_id || '')
}

async function getTodayRandom (uid, day) {
  const saved = await Store.getJSON(Store.key('doro', 'random', day, uid))
  if (saved) return saved
  return dailyRandom.get(`${day}:${uid}`) || null
}

async function setTodayRandom (uid, day, name) {
  dailyRandom.set(`${day}:${uid}`, name)
  for (const k of dailyRandom.keys()) {
    if (!k.startsWith(`${day}:`)) dailyRandom.delete(k)
  }
  // key 自带日期，次日自动换新；48 小时过期避免残留
  await Store.setJSON(Store.key('doro', 'random', day, uid), name, 48 * 3600)
}

async function sendEnding (e, ending, isReroll, repeated = false) {
  const img = await fetchDoroImage(ending)
  const lines = [
    repeated ? '【今日随机 doro 结局 · 已抽过】' : isReroll ? '【随机 doro 结局】' : '【今日 doro 结局】',
    `《${ending.name}》`,
    ending.desc
  ]
  if (img) {
    lines.push(`图片来源于${img.source}`)
  } else {
    lines.push('图片暂时取不到，先只看文字结局～')
  }
  if (repeated) {
    lines.push('每人每天只能抽一个随机结局，明天再来吧～ 发 #今日doro结局 看今天的固定结局')
  } else if (isReroll) {
    lines.push('每人每天限抽一个随机结局，发 #今日doro结局 看今天的固定结局')
  } else {
    lines.push('发 #doro结局 抽今天的随机结局（每人每天一次）')
  }
  await e.reply(lines.join('\n'))

  if (img) {
    try {
      await e.reply(segment.image(img.buf))
    } catch (err) {
      if (globalThis.logger?.error) globalThis.logger.error(`${PLUGIN}: 图片发送失败 ${err.message}`)
    }
  }
  return true
}

export class doroEnding extends plugin {
  constructor () {
    super({
      name: PLUGIN,
      dsc: '每日抽取一个 doro 结局',
      event: 'message',
      priority: 800,
      rule: [
        { reg: /^[#＃]今日(?:[dD][oO][rR][oO])?结局$/, fnc: 'today' },
        { reg: /^[#＃](?:[dD][oO][rR][oO]|随机)结局$/, fnc: 'reroll' }
      ]
    })
  }

  async today () {
    const gid = String(this.e.group_id || this.e.user_id || '')
    return sendEnding(this.e, pickDailyEnding(gid), false)
  }

  async reroll () {
    const uid = userId(this.e)
    const day = todayStr()
    const saved = uid ? await getTodayRandom(uid, day) : null
    if (saved) {
      const ending = DORO_ENDINGS.find(x => x.name === saved)
      if (ending) return sendEnding(this.e, ending, true, true)
    }
    const ending = pickRandomEnding()
    if (uid) await setTodayRandom(uid, day, ending.name)
    return sendEnding(this.e, ending, true)
  }
}
