// Coser 图片获取：#原神cos / #星铁cos / #鸣潮cos / #搜索cos
// 命令：#游戏名cos [热门|最新|日榜|周榜|月榜|关键词] [x数量]
//       #搜索cos 原神 甘雨 [x2]
// 图片来自米游社 / 库街区，回复统一备注来源。
import plugin from '../../../lib/plugins/plugin.js'
import { segment } from 'oicq'
import { matchGame, gameListText, fetchCosPosts, flattenImages } from '#luoluo.models'

const PLUGIN = '落落插件:COS'
const MAX_COUNT = 10
const DEFAULT_COUNT = 3
const COOLDOWN_MS = 5 * 1000
const lastHit = {}

// 榜单中文 → 内部类型
const KIND_ALIAS = {
  热门: '热门', 最新: '最新', 日榜: '日榜', 周榜: '周榜', 月榜: '月榜',
  今日: '日榜', 本周: '周榜', 本月: '月榜', 新: '最新', 热: '热门'
}

function inCooldown (key) {
  const t = lastHit[key]
  if (t && Date.now() - t < COOLDOWN_MS) return true
  lastHit[key] = Date.now()
  return false
}

function parseCount (text) {
  const m = String(text || '').match(/[xX×*]\s*(\d+)/)
  if (!m) return DEFAULT_COUNT
  const n = Number(m[1])
  return Number.isFinite(n) ? Math.min(MAX_COUNT, Math.max(1, n)) : DEFAULT_COUNT
}

/**
 * 解析参数：游戏、榜单类型、搜索词、数量
 */
function parseArgs (raw, skipKind = false) {
  let text = String(raw || '').trim()
  const count = parseCount(text)
  text = text.replace(/[xX×*]\s*\d+/g, ' ').trim()

  let game = null
  let platform = null
  let kind = '热门'
  let keyword = ''

  const gameMatch = text.match(/(原神|崩坏3|崩三|大别野|星穹铁道|星铁|崩铁|铁道|绝区零|绝零|绝区|鸣潮|战双帕弥什|战双)/i)
  if (gameMatch) {
    const g = matchGame(gameMatch[0])
    if (g) { game = g.name; platform = g.platform }
    text = text.replace(gameMatch[0], ' ')
  }

  //  再找榜单类型（搜索模式下跳过，避免搜索词里含「新」「热」被误判）
  if (!skipKind) {
    for (const [alias, k] of Object.entries(KIND_ALIAS)) {
      if (text.includes(alias)) { kind = k; text = text.replace(alias, ' '); break }
    }
  }

  keyword = text.replace(/\s+/g, ' ').trim()
  return { game, platform, kind, keyword, count }
}

function usageText () {
  return [
    '【Cos 图片】用法：',
    '#原神cos            热门 cos（默认 3 张）',
    '#星铁cos 最新 x5    最新 cos 5 张',
    '#原神cos 日榜       日榜 cos',
    '#原神cos 甘雨 x3    搜索关键词',
    '#鸣潮cos            库街区 Cosplay 板块',
    `支持游戏：${gameListText}`,
    '数量上限 10 张，5 秒内每人限一次。图片来源于米游社 / 库街区。'
  ].join('\n')
}

async function replyImages (e, game, platform, kind, keyword, count, isSearch) {
  const uid = e.sender?.user_id || e.user_id || 'unknown'
  const key = `${uid}:${game || '?'}`
  if (inCooldown(key)) {
    await e.reply('慢一点~ 5 秒后再发一次 cos 请求哦', true)
    return
  }

  if (!game) {
    await e.reply(usageText(), true)
    return
  }

  await e.reply(`[COS] 正在从${platform === 'kuro' ? '库街区' : '米游社'}获取 ${kind} cos 图...`, true)

  try {
    const posts = await fetchCosPosts(game, platform, isSearch ? '搜索' : kind, keyword, Math.max(count * 5, 20))
    if (!posts.length) {
      await e.reply(`[COS] 没找到${keyword ? `「${keyword}」相关的` : ''}cos 图，换个关键词或游戏试试`, true)
      return
    }
    const images = flattenImages(posts, count)
    if (!images.length) {
      await e.reply('[COS] 这批帖子没有可用图片，稍后再试', true)
      return
    }

    const source = images[0].source || (platform === 'kuro' ? '库街区' : '米游社')
    const title = images[0].title ? `\n标题：${images[0].title}` : ''
    const header = [
      `【${game} ${isSearch ? `搜索「${keyword}」` : kind} cos】`,
      `共 ${images.length} 张${title}`,
      `图片来源于${source}`
    ].join('\n')
    await e.reply(header)

    const chain = images.map(img => segment.image(img.url))
    await e.reply(chain)
  } catch (err) {
    logger.error(`${PLUGIN}: 获取失败 ${err?.stack || err}`)
    await e.reply(`[COS] 获取失败：${err?.message || '接口异常'}，请稍后再试`, true)
  }
}

export class cos extends plugin {
  constructor () {
    super({
      name: `${PLUGIN}:查图`,
      dsc: '获取米游社/库街区 coser 图片',
      event: 'message',
      priority: 800,
      rule: [
        { reg: /^#搜索cos\s*([\s\S]*)$/i, fnc: 'search', log: true },
        { reg: /^#((?!搜索|search)[\s\S]+?)(cos图|coser|cos)\s*([\s\S]*)$/i, fnc: 'gameCos', log: true },
        { reg: /^#(cos图|coser|cos)\s*([\s\S]*)$/i, fnc: 'normal', log: true }
      ]
    })
  }

  async gameCos (e) {
    const m = e.msg.match(/^#((?!搜索|search)[\s\S]+?)(cos图|coser|cos|COS)\s*([\s\S]*)$/i)
    if (!m) return false
    const g = matchGame(m[1].trim())
    if (!g) {
      if (/^(搜索|search)$/i.test(m[1].trim())) return false
      await e.reply(usageText(), true)
      return true
    }
    const raw = m[3] || ''
    const { kind, keyword, count } = parseArgs(raw)
    await replyImages(e, g.name, g.platform, kind, keyword, count, !!keyword)
    return true
  }

  async normal (e) {
    const raw = e.msg.replace(/^#(cos图|coser|cos)\s*/i, '')
    const { game, platform, kind, keyword, count } = parseArgs(raw)
    if (!game && keyword) {
      await replyImages(e, '原神', 'miyo', '搜索', keyword, count, true)
      return true
    }
    await replyImages(e, game, platform, kind, keyword, count, false)
    return true
  }

  async search (e) {
    const raw = e.msg.replace(/^#搜索(cos|COS)\s*/i, '')
    const { game, platform, keyword, count } = parseArgs(raw, true)
    if (!keyword) {
      await e.reply('#搜索cos 用法：#搜索cos 原神 甘雨 x3', true)
      return true
    }
    await replyImages(e, game || '原神', platform || 'miyo', '搜索', keyword, count, true)
    return true
  }
}
