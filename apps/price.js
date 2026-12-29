import plugin from '../../../lib/plugins/plugin.js'
import { PriceSources } from '#luoluo.models'

const PLUGIN = '落落插件:价格查询'

// 涨跌配色：国内习惯 涨红跌绿
const RED = '\u{1F534}'   // 🔴 涨
const GREEN = '\u{1F7E2}' // 🟢 跌

function todayText () {
  const d = new Date(Date.now() + 8 * 3600 * 1000) // 北京时间
  return d.toISOString().slice(0, 10)
}

// #今日油价 省份（必须带省份，官方机器人无法读取用户资料里的所在地）
async function oilReply (e, arg) {
  const province = PriceSources.normalizeProvince(arg)
  if (!province) {
    await e.reply([
      '【今日油价】请带上省份再查询',
      '用法：#今日油价 省份',
      '例：#今日油价 浙江 / #今日油价 上海 / #今日油价 魔都'
    ].join('\n'), true)
    return
  }
  await e.reply(`[油价] 正在查询 ${province} 的油价...`, true)
  const data = await PriceSources.getOilPrice(province)
  if (data.error) {
    logger.error(`${PLUGIN}:油价获取失败 ${province}`)
    await e.reply(['[油价] 数据获取失败，稍后再试试。'].join('\n'), true)
    return
  }
  const lines = [
    `【${data.province}今日油价】`,
    `92号汽油　${data['92']} 元/升`,
    `95号汽油　${data['95']} 元/升`,
    `98号汽油　${data['98']} 元/升`,
    `0号柴油　 ${data['0']} 元/升`,
    data.updated ? `更新于 ${data.updated}` : `查询于 ${todayText()}`,
    '数据来源：今日油价网(abapi.cn)，仅供参考，以加油站实际报价为准'
  ]
  await e.reply(lines.join('\n'), true)
}

// #天然气价格 / #今日气价
async function lngReply (e) {
  await e.reply('[天然气] 正在查询车用LNG价格...', true)
  const data = await PriceSources.getLngPrice()
  if (data.error) {
    logger.error(`${PLUGIN}:天然气获取失败 ${data.error}`)
    await e.reply(['[天然气] 数据获取失败，稍后再试试。'].join('\n'), true)
    return
  }
  const lines = [`【车用LNG价格】${data.date}`, '单位：元/千克']
  for (const r of data.list) {
    let mark = ''
    const chg = Number(r.change)
    if (Number.isFinite(chg) && chg !== 0) mark = chg > 0 ? ` ${RED}+${chg}` : ` ${GREEN}${chg}`
    lines.push(`${r.area}　${r.price}${mark}`)
  }
  lines.push('数据来源：上海石油天然气交易中心（官方）')
  await e.reply(lines.join('\n'), true)
}

// #今日金价
async function goldReply (e) {
  await e.reply('[金价] 正在查询今日金价，境外源可能稍慢...', true)
  const data = await PriceSources.getGoldPrice()
  if (data.error) {
    logger.error(`${PLUGIN}:金价获取失败 ${data.error}`)
    await e.reply(['[金价] 数据获取失败，稍后再试试。'].join('\n'), true)
    return
  }
  const lines = [
    '【今日金价】',
    `24K金　${data.gram24k} 元/克`,
    data.ounce ? `每盎司　${data.ounce} 元` : '',
    `查询于 ${todayText()}`,
    '数据来源：gold-platform.com，仅供参考'
  ].filter(Boolean)
  await e.reply(lines.join('\n'), true)
}

export class price extends plugin {
  constructor () {
    super({
      name: '落落插件:价格查询',
      dsc: '今日油价、车用天然气、今日金价查询',
      event: 'message',
      priority: 800,
      rule: [
        { reg: '^#(今日)?油价\\s*(.*)$', fnc: 'oil' },
        { reg: '^#(今日)?(天然气价格|气价)$', fnc: 'lng' },
        { reg: '^#(今日)?金价$', fnc: 'gold' }
      ]
    })
  }

  async oil (e) {
    const arg = (e.msg || '').replace(/^#(今日)?油价\s*/, '').trim()
    await oilReply(e, arg)
    return true
  }

  async lng (e) {
    await lngReply(e)
    return true
  }

  async gold (e) {
    await goldReply(e)
    return true
  }
}
