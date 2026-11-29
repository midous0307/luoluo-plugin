// 杀戮尖塔2 游戏引擎（单人完整三幕）
// 纯逻辑层，不依赖 Yunzai API，方便测试
import heroes from './data/heroes.js'
import cards from './data/cards_generated.js'
import enemies from './data/enemies_generated.js'
import relics from './data/relics_generated.js'
import events from './data/events.js'
import potions, { POTION_SLOTS } from './data/potions_generated.js'
import { ACT_LAYOUT } from './data/layout.js'
import lodash from 'lodash'

const ACTS = 3
export const FLOORS_PER_ACT = 15
const MAX_HAND = 10

// 状态效果中文名
const POWER_NAMES = {
  strength: '力量',
  dexterity: '敏捷',
  weak: '虚弱',
  vulnerable: '易伤',
  poison: '中毒',
  focus: '集中',
  thorns: '荆棘',
  star: '星能',
  doom: '灾厄',
  forge: '铸造',
  noxiousFumes: '毒雾'
}

const pick = arr => arr[Math.floor(Math.random() * arr.length)]

let Engine = {
  POWER_NAMES,
  potions,
  POTION_SLOTS,

  // 创建一局新游戏（仅单人）
  createRun (ownerId, heroId) {
    if (!heroes[heroId]) throw new Error(`未知角色: ${heroId}`)
    return {
      ownerId,
      phase: 'map',
      act: 1,
      floor: 0,
      map: Engine.generateMap(1),
      players: [Engine.createPlayer(ownerId, heroId)],
      battle: null,
      reward: null,
      event: null,
      shop: null,
      rest: null,
      runId: `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      step: 0,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      log: []
    }
  },

  createPlayer (userId, heroId) {
    const hero = heroes[heroId]
    return {
      userId,
      heroId,
      name: hero.name,
      hp: hero.hp,
      maxHp: hero.hp,
      maxEnergy: hero.maxEnergy,
      energy: hero.maxEnergy,
      block: 0,
      gold: 99,
      deck: [...hero.startingDeck],
      upgraded: [],
      relics: [...hero.startingRelics],
      potions: [],
      powers: {},
      drawPile: [],
      hand: [],
      discardPile: [],
      exhaustPile: [],
      orbs: [],
      orbSlots: heroId === 'Defect' ? 3 : 0,
      stars: 0,
      osty: 0,
      alive: true
    }
  },

  // 生成一幕的完整地图（15 层，多列分支，与原作一致）
  generateMap (act) {
    const rows = []
    for (let floor = 1; floor <= FLOORS_PER_ACT; floor++) {
      let cols
      if (floor === 1) cols = [1, 3, 5]
      else if (floor === FLOORS_PER_ACT) cols = [3]
      else if (floor === 14) cols = [1, 3, 5]
      else cols = lodash.sampleSize([0, 1, 2, 3, 4, 5, 6], lodash.random(2, 4)).sort((a, b) => a - b)
      rows.push(cols.map((col, index) => ({
        id: `${act}_${floor}_${col}`,
        floor,
        index,
        col,
        type: Engine.nodeType(floor),
        visited: false,
        next: []
      })))
    }

    // 连接相邻层：只能走到左右相邻或同列的节点
    for (let i = 0; i < rows.length - 1; i++) {
      const from = rows[i]
      const to = rows[i + 1]
      const incoming = new Set()
      for (const node of from) {
        const near = to.filter(n => Math.abs(n.col - node.col) <= 1)
        let targets
        if (near.length) targets = lodash.sampleSize(near, Math.min(2, near.length))
        else targets = [to.reduce((a, b) => Math.abs(a.col - node.col) <= Math.abs(b.col - node.col) ? a : b)]
        node.next = targets.map(n => n.id)
        targets.forEach(n => incoming.add(n.id))
      }
      // 保证下一层每个节点都有入口，不会生成死路
      for (const node of to) {
        if (incoming.has(node.id)) continue
        const src = from.reduce((a, b) => Math.abs(a.col - node.col) <= Math.abs(b.col - node.col) ? a : b)
        src.next.push(node.id)
      }
    }
    return { act, nodes: rows, currentFloor: 0, currentNodeId: null, path: [] }
  },

  // 原作节点分布：底层普通战、6 层宝箱、9/14 层篝火、13 层精英、顶层 Boss
  nodeType (floor) {
    if (floor === FLOORS_PER_ACT) return 'boss'
    if (floor === 14 || floor === 9) return 'rest'
    if (floor === 13) return 'elite'
    if (floor === 6) return 'treasure'
    if (floor === 1) return 'battle'
    if (floor === 5) return pick(['elite', 'rest', 'treasure'])
    if (floor <= 4) return pick(['battle', 'battle', 'event'])
    return pick(['battle', 'battle', 'elite', 'event', 'shop'])
  },

  // 当前可选的下一批节点
  getAvailableNodes (run) {
    const map = run.map
    // 新局从第 1 层开始；旧存档没有 currentNodeId 时按 currentFloor 兼容
    if (!map.currentNodeId) {
      const row = map.nodes[map.currentFloor] || map.nodes[0] || []
      return row.filter(n => !n.visited)
    }
    const cur = map.nodes.flat().find(n => n.id === map.currentNodeId)
    if (!cur) return []
    return cur.next.map(id => map.nodes.flat().find(n => n.id === id)).filter(Boolean)
  },

  // 进入节点
  enterNode (run, nodeId) {
    const node = Engine.getAvailableNodes(run).find(n => n.id === nodeId)
    if (!node) return { ok: false, msg: '无效的节点，请从高亮路线中选择' }
    node.visited = true
    run.map.currentNodeId = node.id
    run.map.currentFloor = node.floor
    run.map.path.push(node.id)
    run.floor = node.floor

    switch (node.type) {
      case 'battle':
      case 'elite':
      case 'boss':
        return Engine.startBattle(run, node.type)
      case 'event': {
        const eventId = pick(Object.keys(events))
        run.event = { id: eventId, ...events[eventId] }
        run.phase = 'event'
        return { ok: true, msg: `触发事件：${run.event.name}` }
      }
      case 'shop':
        run.shop = Engine.generateShop(run)
        run.phase = 'shop'
        return { ok: true, msg: '进入商店' }
      case 'rest':
        run.rest = { used: false }
        run.phase = 'rest'
        return { ok: true, msg: '篝火休息处' }
      case 'treasure':
        run.reward = Engine.generateTreasure(run)
        run.phase = 'reward'
        return { ok: true, msg: '发现宝箱' }
      default:
        return { ok: false, msg: '未知节点类型' }
    }
  },

  // 按幕与层数从原作敌人池选一场遭遇
  startBattle (run, type) {
    const layout = ACT_LAYOUT[run.act] || ACT_LAYOUT[1]
    let enemyIds
    if (type === 'boss') enemyIds = [pick(layout.boss)]
    else if (type === 'elite') enemyIds = pick(layout.elite)
    else if (run.floor <= 5) enemyIds = pick(layout.early)
    else if (run.floor <= 10) enemyIds = pick(layout.mid)
    else enemyIds = pick(layout.late)

    const battleEnemies = enemyIds.map((id, idx) => {
      const e = enemies[id]
      if (!e) return null
      const rawHp = Array.isArray(e.hp) ? lodash.random(e.hp[0], e.hp[1]) : e.hp
      // 群内是简化牌组（无附魔/联动卡），首领/精英按可玩性适度缩放，敌人种类与关卡不变
      const hpScale = type === 'boss' ? 0.55 : (type === 'elite' ? 0.8 : 1)
      const hp = Math.max(1, Math.round(rawHp * hpScale))
      return {
        id, idx, name: e.name, img: e.img,
        hp, maxHp: hp, block: 0, doom: 0,
        powers: {}, moveIdx: 0, intent: null, alive: true
      }
    }).filter(Boolean)

    run.battle = {
      type,
      enemies: battleEnemies,
      round: 0,
      targetIdx: 0,
      log: [`战斗开始！${battleEnemies.map(e => e.name).join('、')} 出现了。`]
    }
    run.phase = 'battle'

    const p = run.players[0]
    p.drawPile = lodash.shuffle([...p.deck])
    p.hand = []
    p.discardPile = []
    p.exhaustPile = []
    p.block = 0
    p.powers = {}
    p.energy = p.maxEnergy
    p.orbs = []

    // 初始遗物效果
    if (p.heroId === 'Regent') p.stars = 3 // 天赋君权
    if (p.heroId === 'Necrobinder') p.osty = 0
    for (const relicId of p.relics) {
      const rel = relics[relicId]
      if (!rel) continue
      const eff = rel.effect || {}
      if (eff.type === 'startBlock') p.block += eff.amount
      if (eff.type === 'startPower') p.powers[eff.power || 'strength'] = (p.powers[eff.power || 'strength'] || 0) + eff.amount
      if (eff.type === 'startDraw') Engine.drawCards(p, eff.amount)
      if (eff.type === 'startOrb') p.orbs.push(eff.orb)
    }
    if (p.heroId === 'Silent') Engine.drawCards(p, 2) // 蛇之戒指
    if (p.heroId === 'Defect') p.orbs.push('Lightning') // 破损核心
    Engine.drawCards(p, 5)
    for (const e of run.battle.enemies) Engine.rollIntent(e)
    return { ok: true, msg: '战斗开始' }
  },

  // 抽牌
  drawCards (player, count) {
    let drawn = 0
    for (let i = 0; i < count; i++) {
      if (player.hand.length >= MAX_HAND) break
      if (player.drawPile.length === 0) {
        if (player.discardPile.length === 0) break
        player.drawPile = lodash.shuffle([...player.discardPile])
        player.discardPile = []
      }
      player.hand.push(player.drawPile.pop())
      drawn++
    }
    return drawn
  },

  // 切换当前锁定目标
  setTarget (run, idx) {
    if (!run.battle) return { ok: false, msg: '当前不在战斗中' }
    const target = run.battle.enemies[idx]
    if (!target || !target.alive) return { ok: false, msg: '该目标不存在或已倒下' }
    run.battle.targetIdx = idx
    run.step++
    run.updatedAt = Date.now()
    return { ok: true, msg: `当前目标：${target.name}` }
  },

  // 目标倒下时自动切到第一只存活敌人
  currentTarget (run) {
    if (!run.battle) return null
    let target = run.battle.enemies[run.battle.targetIdx]
    if (!target || !target.alive) {
      const idx = run.battle.enemies.findIndex(e => e.alive)
      if (idx < 0) return null
      run.battle.targetIdx = idx
      target = run.battle.enemies[idx]
    }
    return target
  },

  // 生成敌人意图
  rollIntent (enemy) {
    const e = enemies[enemy.id]
    if (!e || !e.moves.length) return
    const move = e.moves[enemy.moveIdx % e.moves.length]
    enemy.moveIdx++
    enemy.intent = { ...move }
  },

  // 出牌
  playCard (run, cardIdx, targetIdx) {
    if (run.phase !== 'battle') return { ok: false, msg: '当前不在战斗中' }
    const p = run.players[0]
    const cardId = p.hand[cardIdx]
    if (!cardId) return { ok: false, msg: '没有这张牌' }
    const card = cards[cardId]
    if (!card) return { ok: false, msg: '未知卡牌' }
    if (card.cost > p.energy) return { ok: false, msg: '能量不足' }
    if (targetIdx === undefined || targetIdx === null) targetIdx = run.battle.targetIdx
    const target = run.battle.enemies[targetIdx]
    if (!target || !target.alive) return { ok: false, msg: '目标已倒下，请先 #尖塔目标 <序号> 重新选择' }

    p.energy -= card.cost
    p.hand.splice(cardIdx, 1)
    // 升级牌保留原 id（否则牌组里会出现引擎不认识的 xxx+），只增强数值
    const upgraded = (p.upgraded || []).includes(cardId)
    const eff = { ...(card.effect || {}) }
    if (upgraded) {
      if (eff.damage) eff.damage += 3
      if (eff.block) eff.block += 3
      if (eff.draw) eff.draw += 1
    }

    if (eff.damage || eff.attackAll) Engine.dealDamage(run, p, targetIdx, eff)
    if (eff.block) p.block += eff.block + (p.powers.dexterity || 0)
    if (eff.draw) Engine.drawCards(p, eff.draw)
    if (eff.energy) p.energy += eff.energy
    if (eff.power) p.powers[eff.power] = (p.powers[eff.power] || 0) + eff.amount
    for (const key of ['strength', 'dexterity', 'thorns', 'focus']) {
      if (eff[key]) p.powers[key] = (p.powers[key] || 0) + eff[key]
    }
    if (eff.star) p.stars = (p.stars || 0) + eff.star
    if (eff.forge) p.powers.strength = (p.powers.strength || 0) + eff.forge
    if (eff.summon) p.osty = Math.max(p.osty || 0, eff.summon)
    if (eff.weak) target.powers.weak = (target.powers.weak || 0) + eff.weak
    if (eff.vulnerable) target.powers.vulnerable = (target.powers.vulnerable || 0) + eff.vulnerable
    if (eff.poison) target.powers.poison = (target.powers.poison || 0) + eff.poison
    if (eff.doom) target.doom = (target.doom || 0) + eff.doom
    if (eff.debuffAll) {
      for (const e of run.battle.enemies) {
        if (e.alive) {
          e.powers.weak = (e.powers.weak || 0) + eff.weak
          e.powers.vulnerable = (e.powers.vulnerable || 0) + eff.vulnerable
        }
      }
    }
    if (eff.channel) p.orbs.push(eff.orb)
    if (eff.dualcast && p.orbs.length) {
      const orb = p.orbs[0]
      const dmg = orb === 'Lightning' ? 8 + (p.powers.focus || 0) : 0
      if (dmg > 0) Engine.applyDamage(target, dmg)
    }
    if (eff.gather) {
      const count = p.orbs.length
      p.orbs = []
      Engine.drawCards(p, count)
    }
    if (eff.addCard) {
      for (let i = 0; i < eff.count; i++) p.hand.push(eff.card)
    }
    if (eff.doublePoison) target.powers.poison = (target.powers.poison || 0) * 2
    if (eff.selfDamage) p.hp = Math.max(1, p.hp - eff.selfDamage)

    if (eff.exhaust) p.exhaustPile.push(cardId)
    else p.discardPile.push(cardId)

    Engine.appendLog(run, `${p.name} 打出 ${card.name}${upgraded ? '+' : ''}`)
    Engine.currentTarget(run)
    Engine.checkBattleEnd(run)
    run.step++
    run.updatedAt = Date.now()
    return { ok: true, msg: `打出 ${card.name}` }
  },

  // 造成伤害
  dealDamage (run, player, targetIdx, eff) {
    const list = eff.attackAll ? run.battle.enemies.filter(e => e.alive) : [run.battle.enemies[targetIdx]]
    let total = 0
    for (const target of list) {
      if (!target || !target.alive) continue
      let dmg = eff.damage || 0
      if (eff.scaleStrength) dmg += (player.powers.strength || 0) * 2
      else dmg += (player.powers.strength || 0)
      if (player.powers.weak) dmg = Math.floor(dmg * 0.75)
      if (target.powers.vulnerable) dmg = Math.floor(dmg * 1.5)
      const hits = eff.hits || 1
      for (let i = 0; i < hits; i++) total += Engine.applyDamage(target, dmg)
    }
    if (eff.lifesteal) player.hp = Math.min(player.maxHp, player.hp + total)
  },

  // 对敌人应用伤害
  applyDamage (target, damage) {
    let dmg = damage
    if (target.block > 0) {
      const absorbed = Math.min(target.block, dmg)
      target.block -= absorbed
      dmg -= absorbed
    }
    target.hp -= dmg
    if (target.hp <= 0) {
      target.hp = 0
      target.alive = false
    }
    return dmg
  },

  // 随机获得一瓶药水（槽位满时返回 null）
  randomPotion (run) {
    const p = run.players[0]
    if (p.potions.length >= POTION_SLOTS) return null
    const pool = Object.keys(potions).filter(id => !p.potions.includes(id))
    return pool.length ? pick(pool) : null
  },

  grantPotion (run, potionId) {
    const p = run.players[0]
    if (!potionId || !potions[potionId]) return { ok: false, msg: '未知药水' }
    if (p.potions.length >= POTION_SLOTS) return { ok: false, msg: '药水栏已满（最多 3 瓶）' }
    p.potions.push(potionId)
    Engine.appendLog(run, `${p.name} 获得药水：${potions[potionId].name}`)
    return { ok: true }
  },

  // 使用药水（不消耗能量）
  usePotion (run, potionIdx, targetIdx) {
    if (!['battle', 'map', 'reward', 'rest', 'shop', 'event'].includes(run.phase)) {
      return { ok: false, msg: '当前不能使用药水' }
    }
    const p = run.players[0]
    const potionId = p.potions[potionIdx]
    if (!potionId) return { ok: false, msg: '没有这瓶药水，用 #尖塔状态 查看药水栏' }
    const potion = potions[potionId]
    if (!potion) return { ok: false, msg: '未知药水' }
    const eff = potion.effect || {}

    const needTarget = eff.damage || eff.weak || eff.vulnerable || eff.poison
    let target = null
    if (needTarget) {
      if (run.phase !== 'battle' || !run.battle) return { ok: false, msg: '这瓶药水只能在战斗中使用' }
      if (targetIdx === undefined || targetIdx === null) targetIdx = run.battle.targetIdx
      target = run.battle.enemies[targetIdx]
      if (!target || !target.alive) return { ok: false, msg: '目标已倒下，请先 #尖塔目标 <序号>' }
    }

    p.potions.splice(potionIdx, 1)
    if (eff.damage) Engine.dealDamage(run, p, target.idx, { damage: eff.damage })
    if (eff.heal) {
      const amount = eff.healPct ? Math.ceil(p.maxHp * eff.heal / 100) : eff.heal
      p.hp = Math.min(p.maxHp, p.hp + amount)
    }
    if (eff.block) p.block += eff.block
    if (eff.energy) p.energy += eff.energy
    if (eff.draw && run.battle) Engine.drawCards(p, eff.draw)
    if (eff.power) p.powers[eff.power] = (p.powers[eff.power] || 0) + eff.amount
    if (eff.weak && target) target.powers.weak = (target.powers.weak || 0) + eff.weak
    if (eff.vulnerable && target) target.powers.vulnerable = (target.powers.vulnerable || 0) + eff.vulnerable
    if (eff.poison && target) target.powers.poison = (target.powers.poison || 0) + eff.poison

    Engine.appendLog(run, `${p.name} 使用 ${potion.name}`)
    if (run.phase === 'battle' && run.battle) {
      Engine.currentTarget(run)
      Engine.checkBattleEnd(run)
    }
    run.step++
    run.updatedAt = Date.now()
    return { ok: true, msg: `使用 ${potion.name}` }
  },

  // 结束回合
  endTurn (run) {
    if (run.phase !== 'battle') return { ok: false, msg: '当前不在战斗中' }
    const p = run.players[0]
    p.discardPile.push(...p.hand)
    p.hand = []
    for (const relicId of p.relics) {
      const rel = relics[relicId]
      if (rel && rel.effect.type === 'endBlock' && p.block === 0) p.block += rel.effect.amount
    }
    return Engine.enemyPhase(run)
  },

  // 敌人回合
  enemyPhase (run) {
    const log = []
    const p = run.players[0]

    for (const enemy of run.battle.enemies) {
      if (!enemy.alive) continue
      // 灾厄：层数达到敌人当前生命时直接处决
      if (enemy.doom > 0) {
        enemy.hp -= enemy.doom
        enemy.doom = 0
        log.push(`${enemy.name} 受到灾厄侵蚀`)
        if (enemy.hp <= 0) {
          enemy.hp = 0
          enemy.alive = false
          log.push(`${enemy.name} 被灾厄处决`)
          continue
        }
      }
      if (enemy.powers.poison > 0) {
        const dmg = enemy.powers.poison
        enemy.hp -= dmg
        enemy.powers.poison--
        log.push(`${enemy.name} 受到 ${dmg} 点中毒伤害`)
        if (enemy.hp <= 0) {
          enemy.hp = 0
          enemy.alive = false
          continue
        }
      }

      const move = enemy.intent
      if (move) {
        if (move.block) enemy.block += move.block
        // 图鉴把部分非攻击动作粗略解析成 +2 力量；限制叠加以免长战斗无限膨胀
        if (move.strength) enemy.powers.strength = Math.min(6, (enemy.powers.strength || 0) + Math.min(move.strength, 2))
        if (move.damage) {
          // 普通战/精英略降伤，保持 15 层长流程的可玩性
          const scale = run.battle.type === 'battle' ? 0.75 : (run.battle.type === 'elite' ? 0.8 : 0.7)
          let dmg = Math.ceil(move.damage * scale) + (enemy.powers.strength || 0)
          if (enemy.powers.weak) dmg = Math.floor(dmg * 0.75)
          if (p.powers.vulnerable) dmg = Math.floor(dmg * 1.5)
          let total = 0
          for (let i = 0; i < (move.times || 1); i++) {
            if (p.block > 0) {
              const absorbed = Math.min(p.block, dmg)
              p.block -= absorbed
              dmg -= absorbed
            }
            p.hp -= dmg
            total += dmg
          }
          log.push(`${enemy.name} 使用 ${move.name}，造成 ${total} 点伤害`)
          if (p.hp <= 0) {
            p.hp = 0
            p.alive = false
          }
        }
        if (move.weak) p.powers.weak = (p.powers.weak || 0) + move.weak
        if (move.vulnerable) p.powers.vulnerable = (p.powers.vulnerable || 0) + move.vulnerable
        Engine.rollIntent(enemy)
      }
    }

    // 新回合：奥斯提先攻击，然后玩家恢复能量、抽牌、清格挡
    if (p.osty > 0 && p.alive) {
      const live = run.battle.enemies.filter(e => e.alive)
      if (live.length) {
        const target = live[0]
        const dmg = 5 + Math.min(p.osty, 8)
        Engine.applyDamage(target, dmg)
        log.push(`奥斯提攻击 ${target.name}，造成 ${dmg} 点伤害`)
      }
    }
    run.battle.round++
    run.battle.log.push(...log)

    if (p.alive) {
      p.block = 0
      p.energy = p.maxEnergy
      for (const relicId of p.relics) {
        const rel = relics[relicId]
        if (rel && rel.effect.type === 'extraEnergy') p.energy += rel.effect.amount
      }
      Engine.drawCards(p, 5)
    }

    Engine.checkBattleEnd(run)
    run.step++
    return { ok: true, msg: `第 ${run.battle ? run.battle.round : 0} 回合`, log }
  },

  // 检查战斗结束
  checkBattleEnd (run) {
    if (!run.battle) return
    const p = run.players[0]
    if (!run.battle.enemies.some(e => e.alive)) {
      for (const relicId of p.relics) {
        const rel = relics[relicId]
        if (rel && rel.effect.type === 'battleHeal') p.hp = Math.min(p.maxHp, p.hp + rel.effect.amount)
      }
      let potionDrop = null
      if (Math.random() < (run.battle.type === 'battle' ? 0.4 : 1)) {
        potionDrop = Engine.randomPotion(run)
        if (potionDrop) Engine.grantPotion(run, potionDrop)
      }
      run.reward = {
        type: run.battle.type,
        gold: run.battle.type === 'boss' ? 100 : (run.battle.type === 'elite' ? 40 : 20),
        cards: Engine.randomRewardCards(run),
        relic: run.battle.type !== 'battle' ? Engine.randomRelic(run) : null,
        potion: potionDrop,
        picked: false
      }
      run.phase = 'reward'
      run.battle = null
      Engine.appendLog(run, '战斗胜利！')
    } else if (!p.alive) {
      run.phase = 'over'
      run.result = 'defeat'
      Engine.appendLog(run, '你倒下了，冒险结束。')
    }
  },

  // 只给当前角色的卡，无色牌/白牌/其他角色卡牌绝不进入奖励与商店
  randomRewardCards (run) {
    const heroId = run.players[0].heroId
    const pool = Object.entries(cards)
      .filter(([, c]) => c.hero === heroId)
      .filter(([, c]) => !['basic', 'special', 'curse', 'status', 'task'].includes(c.rarity))
    const common = pool.filter(([, c]) => c.rarity === 'common')
    const uncommon = pool.filter(([, c]) => c.rarity === 'uncommon')
    const rare = pool.filter(([, c]) => c.rarity === 'rare')
    const roll = Math.random()
    const main = roll < 0.65 ? common : (roll < 0.9 ? uncommon : rare)
    const fallback = [...common, ...uncommon, ...rare]
    const picked = lodash.sampleSize(main.length ? main : fallback, 1)
    while (picked.length < 3) {
      const extra = pick(fallback)
      if (!picked.some(([id]) => id === extra[0])) picked.push(extra)
    }
    return picked.map(([id]) => id)
  },

  randomRelic (run) {
    const owned = run.players[0].relics
    const pool = Object.keys(relics).filter(id => !owned.includes(id))
    return pool.length ? pick(pool) : null
  },

  generateShop (run) {
    return {
      cards: Engine.randomRewardCards(run).map(id => ({ id, price: lodash.random(50, 120) })),
      relics: [Engine.randomRelic(run)].filter(Boolean).map(id => ({ id, price: lodash.random(120, 200) })),
      potions: lodash.sampleSize(Object.keys(potions), 2).map(id => ({ id, price: lodash.random(40, 90) })),
      purchased: []
    }
  },

  generateTreasure (run) {
    return {
      type: 'treasure',
      gold: lodash.random(30, 80),
      cards: Engine.randomRewardCards(run),
      relic: Engine.randomRelic(run),
      picked: false
    }
  },

  // 选择奖励
  pickReward (run, choice, value) {
    if (run.phase !== 'reward' || !run.reward) return { ok: false, msg: '当前没有奖励' }
    const p = run.players[0]
    if (choice === 'card' && run.reward.cards[value]) {
      p.deck.push(run.reward.cards[value])
      run.reward.picked = true
    } else if (choice === 'relic' && run.reward.relic) {
      p.relics.push(run.reward.relic)
      run.reward.picked = true
    } else if (choice === 'gold') {
      p.gold += run.reward.gold
      run.reward.picked = true
    } else if (choice === 'skip') {
      run.reward.picked = true
    }
    Engine.afterReward(run)
    return { ok: true }
  },

  afterReward (run) {
    if (run.map.currentFloor >= FLOORS_PER_ACT) {
      if (run.act >= ACTS) {
        run.phase = 'victory'
        run.result = 'victory'
        return
      }
      run.act++
      run.map = Engine.generateMap(run.act)
      run.floor = 0
      Engine.appendLog(run, `进入第 ${run.act} 幕`)
    }
    run.phase = 'map'
    run.reward = null
  },

  // 处理事件选择
  chooseEvent (run, choiceIdx) {
    if (run.phase !== 'event' || !run.event) return { ok: false, msg: '当前没有事件' }
    const choice = run.event.choices[choiceIdx]
    if (!choice) return { ok: false, msg: '无效选项' }
    const result = choice.result || {}
    const p = run.players[0]

    switch (result.type) {
      case 'heal': p.hp = Math.min(p.maxHp, p.hp + result.amount); break
      case 'gold': p.gold += result.amount; break
      case 'maxHp': p.maxHp += result.amount; p.hp += result.amount; break
      case 'damage': p.hp = Math.max(1, p.hp - result.amount); break
      case 'relic': {
        const r = Engine.randomRelic(run)
        if (r) p.relics.push(r)
        break
      }
      case 'card': {
        const c = Engine.randomRewardCards(run)[0]
        if (c) p.deck.push(c)
        break
      }
      case 'potion': {
        const got = Engine.randomPotion(run)
        if (got) Engine.grantPotion(run, got)
        break
      }
      case 'randomGold': p.gold += lodash.random(20, 100); break
      case 'fight':
        run.event = null
        return Engine.startBattle(run, 'battle')
      default: break
    }

    Engine.appendLog(run, `事件 ${run.event.name}：${choice.label}`)
    run.event = null
    Engine.afterReward(run)
    return { ok: true }
  },

  // 商店购买
  shopBuy (run, category, index) {
    if (run.phase !== 'shop' || !run.shop) return { ok: false, msg: '不在商店' }
    const items = run.shop[category] || []
    const item = items[index]
    const mark = `${category}_${index}`
    if (!item || run.shop.purchased.includes(mark)) return { ok: false, msg: '商品已售罄' }
    const p = run.players[0]
    if (p.gold < item.price) return { ok: false, msg: '金币不足' }
    if (category === 'potions') {
      const g = Engine.grantPotion(run, item.id)
      if (!g.ok) return g
    }
    p.gold -= item.price
    if (category === 'cards') p.deck.push(item.id)
    if (category === 'relics') p.relics.push(item.id)
    run.shop.purchased.push(mark)
    return { ok: true }
  },

  leaveShop (run) {
    run.shop = null
    Engine.afterReward(run)
    return { ok: true }
  },

  // 休息
  restChoice (run, choice) {
    if (run.phase !== 'rest') return { ok: false, msg: '不在休息处' }
    const p = run.players[0]
    if (choice === 'rest' || choice === '1') {
      p.hp = Math.min(p.maxHp, p.hp + Math.floor(p.maxHp * 0.3))
    } else if (choice === 'upgrade' || choice === '2') {
      p.upgraded = p.upgraded || []
      const candidates = p.deck.filter(id => !p.upgraded.includes(id))
      if (candidates.length) p.upgraded.push(pick(candidates))
    }
    run.rest = null
    Engine.afterReward(run)
    return { ok: true }
  },

  appendLog (run, msg) {
    run.log.push(msg)
    if (run.log.length > 50) run.log.shift()
  }
}

export default Engine
