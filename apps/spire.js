// 杀戮尖塔2 群内游戏 - 命令层
import plugin from '../../../lib/plugins/plugin.js'
import Cfg from '../components/Cfg.js'
import Platform from '../components/Platform.js'
import Engine from '../games/spire/engine.js'
import SpireRender from '../games/spire/render.js'
import heroes, { resolveHero } from '../games/spire/data/heroes.js'
import cards from '../games/spire/data/cards_generated.js'
import relics from '../games/spire/data/relics_generated.js'
import meta from '../games/spire/data/meta.js'
import render from '../components/common-lib/render.js'
import lodash from 'lodash'

const PLUGIN = '落落插件'
const KEY_PREFIX = 'luoluo:spire:'
const RUN_TTL = 3600 * 24 // 24 小时

// 会话管理
let Session = {
  key (gid) { return `${KEY_PREFIX}${gid}:run` },
  lockKey (gid) { return `${KEY_PREFIX}${gid}:lock` },
  screenKey (gid) { return `${KEY_PREFIX}${gid}:screen` },

  async get (gid) {
    try {
      const txt = await redis.get(Session.key(gid))
      if (!txt) return null
      const run = JSON.parse(txt)
      // 兼容旧版本：升级牌过去写成了 xxx+，统一还原成原 id + upgraded 记录
      for (const p of (run.players || [])) {
        p.upgraded = p.upgraded || []
        for (const key of ['deck', 'hand', 'drawPile', 'discardPile', 'exhaustPile']) {
          if (!Array.isArray(p[key])) continue
          p[key] = p[key].map(id => {
            if (typeof id !== 'string' || !id.endsWith('+')) return id
            const base = id.slice(0, -1)
            if (!p.upgraded.includes(base)) p.upgraded.push(base)
            return base
          })
        }
      }
      return run
    } catch (e) { return null }
  },

  async save (gid, run) {
    run.updatedAt = Date.now()
    await redis.set(Session.key(gid), JSON.stringify(run), { EX: RUN_TTL })
  },

  async del (gid) {
    await redis.del(Session.key(gid))
  },

  // 防重入锁
  async tryLock (gid) {
    try {
      const ret = await redis.set(Session.lockKey(gid), '1', { NX: true, EX: 10 })
      return !!ret
    } catch (e) { return true }
  },

  async unlock (gid) {
    try { await redis.del(Session.lockKey(gid)) } catch (e) {}
  },

  // 上一张画面的消息 id，只留 150 秒（官方撤回窗口是 120 秒）
  async getScreenIds (gid) {
    try {
      const txt = await redis.get(Session.screenKey(gid))
      return txt ? JSON.parse(txt) : []
    } catch (e) { return [] }
  },

  async saveScreenIds (gid, ids) {
    try {
      if (!ids || !ids.length) return
      await redis.set(Session.screenKey(gid), JSON.stringify(ids), { EX: 150 })
    } catch (e) {}
  }
}

// 发送一张画面（官方 raw 模式把图片和按钮合成同一条消息）
async function sendImageButtons (e, html, buttons, title, recallOld = false, tpl = 'spire/battle') {
  const gid = Platform.getGroupId(e)
  const hasButtons = buttons && buttons.length

  if (Platform.isOfficial(e) && Platform.getMode() !== 'legacy' && hasButtons) {
    if (recallOld) {
      const oldIds = await Session.getScreenIds(gid)
      if (oldIds.length) await Platform.recall(e, oldIds)
    }
    try {
      // runtime.render(retType:'base64') 返回的是 segment.image(...) 图片段对象，
      // 不是裸 base64 字符串，不能再包一层 segment.image。
      const imageSeg = await render(tpl, { html, title }, { e, retBase64: true })
      if (!imageSeg || imageSeg.type !== 'image') throw new Error('渲染未返回图片段')
      imageSeg.summary = title
      const ret = await e.reply([
        imageSeg,
        { type: 'button', data: Platform.buildButtons(buttons) }
      ])
      await Session.saveScreenIds(gid, Platform.extractIds(ret, e))
      return
    } catch (err) {
      logger.warn(`[${PLUGIN}] 尖塔合并消息失败，降级为图片+文字：${err}`)
    }
  }

  // 兜底：普通渲染发图 + 文字命令提示
  try {
    await render(tpl, { html, title }, { e })
  } catch (err) {
    logger.error(`[${PLUGIN}] 尖塔渲染失败：${err}`)
    await e.reply(`[尖塔] 画面渲染失败，请稍后重试。`)
    return
  }
  if (hasButtons) {
    await e.reply(`[尖塔] ${buttons.flat().map(b => b.label).join(' ')}`)
  }
}

// 发送游戏画面（按配置撤回上一屏）
async function sendScreen (e, run, html, buttons) {
  const title = run.phase === 'battle' ? '战斗' : (run.phase === 'map' ? '地图' : '尖塔')
  // 地图选节点画面用竖屏专用模板，其它画面仍用横屏战斗模板
  const tpl = run.phase === 'map' ? 'spire/map' : 'spire/battle'
  await sendImageButtons(e, html, buttons, title, true, tpl)
}

// 战斗按钮
function battleButtons (run) {
  const p = run.players[0]
  const rows = []

  // 多敌人时先给一行目标选择，点了会刷新画面并锁定目标
  const aliveEnemies = run.battle.enemies.filter(e => e.alive)
  if (aliveEnemies.length > 1) {
    rows.push(aliveEnemies.map(e => ({
      label: `${run.battle.targetIdx === e.idx ? '🎯' : ''}${e.idx + 1}.${String(e.name).slice(0, 4)}`,
      data: Platform.cmdData(run, `目标 ${e.idx + 1}`),
      permission: 2
    })))
  }

  let row = []
  p.hand.forEach((cardId, idx) => {
    const c = cards[cardId]
    if (!c) return
    if (row.length === 5) { rows.push(row); row = [] }
    row.push({
      label: `[${idx + 1}]${c.name}(${c.cost})`,
      data: Platform.cmdData(run, `出牌 ${idx + 1} ${run.battle.targetIdx + 1}`),
      permission: 2
    })
  })
  if (row.length) rows.push(row)
  // 药水按钮（有药水才显示，点一下喝掉；目标类药水用当前锁定目标）
  if (p.potions.length) {
    rows.push(p.potions.map((id, i) => ({
      label: `🧪${i + 1}.${Engine.potions[id]?.name || '药水'}`,
      data: Platform.cmdData(run, `药水 ${i + 1} ${run.battle.targetIdx + 1}`),
      permission: 2
    })))
  }
  rows.push([
    { label: '结束回合', data: Platform.cmdData(run, '结束回合'), permission: 2 },
    { label: '查看状态', data: Platform.cmdData(run, '状态'), permission: 2 }
  ])
  return rows
}

// 地图按钮
function mapButtons (run) {
  const nodes = Engine.getAvailableNodes(run)
  const icons = { battle: '⚔️战斗', elite: '💀精英', boss: '👑Boss', event: '❓事件', shop: '🛒商店', rest: '🔥休息', treasure: '💎宝箱' }
  return [nodes.map(n => ({
    label: icons[n.type] || n.type,
    data: Platform.cmdData(run, `节点 ${n.id}`),
    permission: 2
  }))]
}

// 奖励按钮
function rewardButtons (run) {
  const rows = []
  const row = (run.reward.cards || []).map((id, idx) => {
    const c = cards[id]
    return { label: `选牌${idx + 1} ${c ? c.name : '?'}`, data: Platform.cmdData(run, `选牌 ${idx + 1}`), permission: 2 }
  })
  rows.push(row)
  const extra = []
  if (run.reward.relic) extra.push({ label: '拿遗物', data: Platform.cmdData(run, '拿遗物'), permission: 2 })
  extra.push({ label: '跳过奖励', data: Platform.cmdData(run, '跳过'), permission: 2 })
  rows.push(extra)
  return rows
}

// 显示当前画面
async function showCurrent (e, run) {
  let html, buttons
  switch (run.phase) {
    case 'battle':
      html = SpireRender.battle(run); buttons = battleButtons(run); break
    case 'map':
      html = SpireRender.map(run); buttons = mapButtons(run); break
    case 'reward':
      html = SpireRender.reward(run); buttons = rewardButtons(run); break
    case 'event':
      html = SpireRender.event(run)
      buttons = [run.event.choices.map((c, i) => ({ label: `[${i + 1}]${c.label}`, data: Platform.cmdData(run, `事件 ${i + 1}`), permission: 2 }))]; break
    case 'rest':
      html = SpireRender.rest(run)
      buttons = [[{ label: '休息回血', data: Platform.cmdData(run, '休息 1'), permission: 2 }, { label: '升级卡牌', data: Platform.cmdData(run, '休息 2'), permission: 2 }]]
      break
    case 'shop':
      html = SpireRender.shop(run)
      buttons = [
        run.shop.cards.map((item, i) => ({ label: `买牌${i + 1} 💰${item.price}`, data: Platform.cmdData(run, `购买 卡牌 ${i + 1}`), permission: 2 })),
        (run.shop.relics || []).map((item, i) => ({ label: `🏺${relics[item.id]?.name || '遗物'} 💰${item.price}`, data: Platform.cmdData(run, `购买 遗物 ${i + 1}`), permission: 2 })),
        (run.shop.potions || []).map((item, i) => ({ label: `🧪${Engine.potions[item.id]?.name || '药水'} 💰${item.price}`, data: Platform.cmdData(run, `购买 药水 ${i + 1}`), permission: 2 })),
        [{ label: '离开商店', data: Platform.cmdData(run, '离开'), permission: 2 }]
      ].filter(row => row.length)
      break
    case 'victory':
    case 'over':
      html = SpireRender.result(run); buttons = []; break
    default:
      html = SpireRender.map(run); buttons = mapButtons(run)
  }
  await sendScreen(e, run, html, buttons)
}

// 协议限制提示：尖塔只给带按钮的官方机器人玩
async function rejectProtocol (e) {
  await e.reply(`[尖塔] 本游戏仅支持 QQ 官方机器人（带交互按钮）。\n当前协议：${Platform.protocolName(e)}\n请在官方机器人中游玩。如需用其他协议本地测试，请把 config/config.js 里的 spireOfficialOnly 改为 false。`)
  return true
}

// 帮助
async function sendHelp (e) {
  const msg = `【${PLUGIN} · 杀戮尖塔2】
单人完整三幕爬塔（每幕 15 层，原版分支地图），可选五位角色。
#尖塔单人 — 打开角色选择画面
#尖塔单人 <序号/角色名> — 直接开局
　1 铁甲战士　2 静默猎手　3 故障机器人　4 储君　5 亡灵契约师
#尖塔出牌 <序号> [目标序号] — 出牌（或点按钮）；多敌人时可临时指定目标
#尖塔目标 <序号> — 切换当前锁定的攻击目标
#尖塔药水 <序号> [目标序号] — 喝药水（不耗能量，最多带 3 瓶）
#尖塔结束回合 — 结束回合
#尖塔选牌 <序号> — 选择奖励（本角色专属卡牌）
#尖塔拿遗物 — 收取精英/首领遗物
#尖塔节点 <节点ID> — 选择地图路线
#尖塔状态 — 查看当前状态（含药水栏）
#尖塔数据 — 查看当前数值快照版本
#尖塔帮助 — 本帮助
#尖塔结束 — 结束当前对局
提示：官方机器人可直接点击画面下方的按钮操作。`
  await e.reply(msg)
}

// 开局角色选择画面
async function showHeroSelect (e) {
  const buttons = [Object.values(heroes).map((h, i) => ({
    label: `${i + 1}.${h.name}`,
    data: `#尖塔选角 ${Object.keys(heroes)[i]}`,
    permission: 2
  }))]
  await sendImageButtons(e, SpireRender.heroSelect(), buttons, '选择角色')
}

// 真正开一局
async function startRun (e, heroId) {
  const gid = Platform.getGroupId(e)
  if (await Session.get(gid)) {
    await e.reply('[尖塔] 本群已有一局进行中，请先 #尖塔结束')
    return
  }
  const run = Engine.createRun(Platform.getUserId(e), heroId)
  await Session.save(gid, run)
  await e.reply(`[尖塔] ${heroes[heroId].name} 开始登塔！完整三幕，每幕 15 层。`)
  await showCurrent(e, run)
}

// 单人开局：无参数给出角色选择，有参数直接开局
async function handleSolo (e, arg) {
  if (!arg) return showHeroSelect(e)
  const heroId = resolveHero(arg)
  if (!heroId) {
    await e.reply(`[尖塔] 未知角色。可选：${Object.values(heroes).map(h => h.name).join(' / ')}`)
    return
  }
  await startRun(e, heroId)
}

// 按钮/文字选角
async function handleSelectHero (e, arg) {
  const heroId = resolveHero(arg)
  if (!heroId) {
    await e.reply('[尖塔] 未知角色，请重新选择')
    return showHeroSelect(e)
  }
  await startRun(e, heroId)
}

// 状态查看
async function handleStatus (e) {
  const gid = Platform.getGroupId(e)
  const run = await Session.get(gid)
  if (!run) { await e.reply('[尖塔] 当前没有对局'); return }
  const lines = run.players.map(p => {
    const potionText = p.potions.length
      ? p.potions.map((id, i) => `[${i + 1}]${Engine.potions[id]?.name || id}`).join(' ')
      : '（空）'
    const extra = [p.stars ? `⭐${p.stars}` : '', p.osty ? `💀奥斯提${p.osty}` : ''].filter(Boolean).join(' ')
    return `${p.name} ❤️${p.hp}/${p.maxHp} 💰${p.gold} 牌组${p.deck.length} 遗物${p.relics.length} ${extra}\n　药水(${p.potions.length}/${Engine.POTION_SLOTS})：${potionText}`
  })
  const msg = `【尖塔状态】\n第${run.act}幕 第${run.floor}/15层 · ${run.phase}\n${lines.join('\n')}`
  await e.reply(msg)
}

// 数据快照版本
async function handleData (e) {
  const msg = `【尖塔数据快照】
来源：${meta.source}
版本：${meta.sourceCommit}
生成：${meta.generatedAt}
卡牌 ${meta.cards} · 遗物 ${meta.relics} · 敌人 ${meta.enemies} · 药水 ${meta.potions || 0}
数值随官方调整更新，由维护者刷新数据后推送。`
  await e.reply(msg)
}

// 主命令分发
async function handleCommand (e, cmd, arg) {
  const gid = Platform.getGroupId(e)

  // 按钮回调解析
  const parsed = Platform.parseCallback(e.msg, await Session.get(gid))
  if (parsed) {
    const parts = parsed.trim().split(/\s+/)
    cmd = parts[0]; arg = parts.slice(1).join(' ')
  }

  switch (cmd) {
    case '帮助': return sendHelp(e)
    case '单人': return handleSolo(e, arg)
    case '选角': return handleSelectHero(e, arg)
    case '状态': return handleStatus(e)
    case '数据': return handleData(e)
    case '结束': {
      await Session.del(gid)
      await e.reply('[尖塔] 对局已结束')
      return
    }
  }

  // 以下需要对局
  const run = await Session.get(gid)
  if (!run) { await e.reply('[尖塔] 当前没有对局，先发送 #尖塔单人 选择角色'); return }

  if (!(await Session.tryLock(gid))) {
    await e.reply('[尖塔] 上一步操作还在处理中，稍后再试')
    return
  }

  try {
    let ret
    switch (cmd) {
      case '出牌': {
        // 语法：出牌 <手牌序号> [目标序号]。不填目标时用当前锁定目标
        const parts = String(arg || '').trim().split(/\s+/)
        const idx = Number(parts[0]) - 1
        const targetIdx = parts.length > 1 && parts[1] !== '' ? Number(parts[1]) - 1 : null
        ret = Engine.playCard(run, idx, targetIdx)
        break
      }
      case '目标': {
        ret = Engine.setTarget(run, Number(arg) - 1)
        break
      }
      case '结束回合':
        ret = Engine.endTurn(run)
        break
      case '药水': {
        // 语法：药水 <药水序号> [目标序号]。不填目标用当前锁定目标
        const parts = String(arg || '').trim().split(/\s+/)
        const idx = Number(parts[0]) - 1
        const targetIdx = parts.length > 1 && parts[1] !== '' ? Number(parts[1]) - 1 : null
        ret = Engine.usePotion(run, idx, targetIdx)
        break
      }
      case '节点': {
        ret = Engine.enterNode(run, arg)
        break
      }
      case '选牌':
        ret = Engine.pickReward(run, 'card', Number(arg) - 1)
        break
      case '拿遗物':
        ret = Engine.pickReward(run, 'relic')
        break
      case '跳过':
        ret = Engine.pickReward(run, 'skip')
        break
      case '事件':
        ret = Engine.chooseEvent(run, Number(arg) - 1)
        break
      case '休息':
        ret = Engine.restChoice(run, arg)
        break
      case '购买': {
        const [, category, idx] = arg.split(/\s+/)
        ret = Engine.shopBuy(run, category, Number(idx) - 1)
        break
      }
      case '离开':
        ret = Engine.leaveShop(run)
        break
      default:
        await e.reply('[尖塔] 未知命令，#尖塔帮助 查看')
        return
    }

    if (ret && ret.ok === false) {
      await e.reply(`[尖塔] ${ret.msg}`)
      return
    }
    await Session.save(gid, run)
    await showCurrent(e, run)
  } catch (err) {
    logger.error(`[${PLUGIN}] 尖塔命令出错：${err}`)
    await e.reply('[尖塔] 操作出错，请重试')
  } finally {
    await Session.unlock(gid)
  }
}

// 命令类
export class spire extends plugin {
  constructor () {
    super({
      name: '落落插件:杀戮尖塔',
      dsc: '群内单人爬塔卡牌游戏，完整三幕',
      event: 'message',
      priority: 500,
      rule: [
        { reg: '^#尖塔帮助$', fnc: 'help' },
        { reg: '^#尖塔(.*)$', fnc: 'handle' }
      ]
    })
  }

  async help (e) {
    if (!Platform.canPlay(e)) return rejectProtocol(e)
    await sendHelp(e)
    return true
  }

  async handle (e) {
    if (!Platform.canPlay(e)) return rejectProtocol(e)
    const rest = String(e.msg || '').replace(/^#尖塔/, '').trim()
    const known = ['结束回合', '单人', '选角', '状态', '数据', '结束', '出牌', '目标', '药水', '节点', '选牌', '拿遗物', '跳过', '事件', '休息', '购买', '离开']
    let cmd = '状态'
    let arg = ''
    for (const k of known) {
      if (rest === k) { cmd = k; break }
      if (rest.startsWith(k + ' ')) { cmd = k; arg = rest.slice(k.length + 1).trim(); break }
    }
    if (!known.includes(cmd) && rest) arg = rest
    await handleCommand(e, cmd, arg)
    return true
  }
}
