// 杀戮尖塔2 游戏引擎
// 纯逻辑层，不依赖 Yunzai API，方便测试
import heroes from './data/heroes.js'
import cards from './data/cards_generated.js'
import enemies from './data/enemies_generated.js'
import relics from './data/relics_generated.js'
import events from './data/events.js'
import potions, { POTION_SLOTS } from './data/potions_generated.js'
import lodash from 'lodash'

const ACTS = 3
const NODES_PER_ACT = 7
const MAX_HAND = 10

// 状态效果中文名
const POWER_NAMES = {
  strength: '力量',
  dexterity: '敏捷',
  weak: '虚弱',
  vulnerable: '易伤',
  poison: '中毒',
  focus: '集中',
  orbSlots: '充能球槽',
  noxiousFumes: '毒雾'
}

let Engine = {
  POWER_NAMES,
  potions,
  POTION_SLOTS,

  // 创建一局新游戏
  createRun (mode, ownerId, heroId, playerList = []) {
    const hero = heroes[heroId]
    if (!hero) throw new Error(`未知角色: ${heroId}`)

    const players = mode === 'solo'
      ? [Engine.createPlayer(ownerId, heroId)]
      : playerList.map(p => Engine.createPlayer(p.userId, p.heroId || heroId))

    return {
      mode,
      phase: 'map',
      act: 1,
      floor: 0,
      map: Engine.generateMap(1),
      players,
      currentPlayerIdx: 0,
      battle: null,
      reward: null,
      event: null,
      shop: null,
      rest: null,
      ownerId,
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
      relics: [...hero.startingRelics],
      potions: [],
      powers: {},
      drawPile: [],
      hand: [],
      discardPile: [],
      exhaustPile: [],
      orbs: [],
      orbSlots: heroId === 'Defect' ? 3 : 0,
      alive: true
    }
  },

  // 生成三幕地图（每幕 NODES_PER_ACT 层，每层随机节点）
  generateMap (act) {
    const nodes = []
    for (let floor = 1; floor <= NODES_PER_ACT; floor++) {
      const row = []
      const count = floor === NODES_PER_ACT ? 1 : (floor === 1 ? 2 : 3)
      for (let i = 0; i < count; i++) {
        let type
        if (floor === NODES_PER_ACT) type = 'boss'
        else if (floor === 1) type = 'battle'
        else {
          const pool = ['battle', 'battle', 'event', 'elite', 'shop', 'rest', 'treasure']
          type = pool[Math.floor(Math.random() * pool.length)]
        }
        row.push({ id: `${act}_${floor}_${i}`, floor, index: i, type, visited: false })
      }
      nodes.push(row)
    }
    return { act, nodes, currentFloor: 0, path: [] }
  },

  // 获取当前层可选节点
  getAvailableNodes (run) {
    const map = run.map
    if (map.currentFloor >= map.nodes.length) return []
    return map.nodes[map.currentFloor]
  },

  // 进入节点
  enterNode (run, nodeId) {
    const nodes = Engine.getAvailableNodes(run)
    const node = nodes.find(n => n.id === nodeId)
    if (!node) return { ok: false, msg: '无效的节点' }

    node.visited = true
    run.map.currentFloor++
    run.map.path.push(nodeId)
    run.floor++

    switch (node.type) {
      case 'battle':
      case 'elite':
      case 'boss':
        return Engine.startBattle(run, node.type)
      case 'event': {
        const eventIds = Object.keys(events)
        const eventId = eventIds[Math.floor(Math.random() * eventIds.length)]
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

  // 开始战斗
  startBattle (run, type) {
    const pool = Object.entries(enemies).filter(([id, e]) => e.act === run.act && e.type === type)
    let enemyIds
    if (type === 'boss') {
      enemyIds = [pool[Math.floor(Math.random() * pool.length)][0]]
    } else if (type === 'elite') {
      enemyIds = [pool[Math.floor(Math.random() * pool.length)][0]]
    } else {
      // 普通战斗 1-2 个敌人
      const normal = Object.entries(enemies).filter(([id, e]) => e.act === run.act && e.type === 'normal')
      enemyIds = [normal[Math.floor(Math.random() * normal.length)][0]]
      if (Math.random() < 0.4 && normal.length > 1) {
        enemyIds.push(normal[Math.floor(Math.random() * normal.length)][0])
      }
    }

    const battleEnemies = enemyIds.map((id, idx) => {
      const e = enemies[id]
      const hp = Array.isArray(e.hp) ? lodash.random(e.hp[0], e.hp[1]) : e.hp
      // 多人模式敌人血量按人数缩放（每多一人 +50%）
      const scale = run.mode === 'coop' ? 1 + (run.players.length - 1) * 0.5 : 1
      const maxHp = Math.round(hp * scale)
      return {
        id, idx, name: e.name, img: e.img,
        hp: maxHp, maxHp, block: 0,
        powers: {}, moveIdx: 0, intent: null, alive: true
      }
    })

    run.battle = {
      type,
      enemies: battleEnemies,
      round: 0,
      turn: 0,
      targetIdx: 0,
      log: [`战斗开始！${battleEnemies.map(e => e.name).join('、')} 出现了。`]
    }
    run.phase = 'battle'

    // 初始化每个玩家的牌堆和起手
    for (const p of run.players) {
      p.drawPile = lodash.shuffle([...p.deck])
      p.hand = []
      p.discardPile = []
      p.exhaustPile = []
      p.block = 0
      p.powers = {}
      p.energy = p.maxEnergy

      // 遗物效果：战斗开始
      for (const relicId of p.relics) {
        const rel = relics[relicId]
        if (!rel) continue
        const eff = rel.effect
        if (eff.type === 'startBlock') p.block += eff.amount
        if (eff.type === 'startPower') p.powers[eff.power] = (p.powers[eff.power] || 0) + eff.amount
        if (eff.type === 'startDraw') Engine.drawCards(p, eff.amount)
        if (eff.type === 'startOrb') p.orbs.push(eff.orb)
      }

      Engine.drawCards(p, 5)
    }

    // 生成敌人意图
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

  // 取当前有效目标。目标倒下时自动切到第一只存活敌人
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
    if (!e || e.moves.length === 0) return
    const move = e.moves[enemy.moveIdx % e.moves.length]
    enemy.moveIdx++
    enemy.intent = { ...move }
  },

  // 出牌
  playCard (run, playerIdx, cardIdx, targetIdx) {
    if (run.phase !== 'battle') return { ok: false, msg: '当前不在战斗中' }
    const p = run.players[playerIdx]
    if (!p || !p.alive) return { ok: false, msg: '玩家已倒下' }
    if (run.mode === 'coop' && run.currentPlayerIdx !== playerIdx) {
      return { ok: false, msg: '还没轮到你' }
    }

    const cardId = p.hand[cardIdx]
    if (!cardId) return { ok: false, msg: '没有这张牌' }
    const card = cards[cardId]
    if (!card) return { ok: false, msg: '未知卡牌' }
    if (card.cost > p.energy) return { ok: false, msg: '能量不足' }

    // 未指定目标时用当前锁定目标；目标已倒下则要求重新选，避免误打空
    if (targetIdx === undefined || targetIdx === null) targetIdx = run.battle.targetIdx
    const target = run.battle.enemies[targetIdx]
    if (!target || !target.alive) return { ok: false, msg: '目标已倒下，请先 #尖塔目标 <序号> 重新选择' }

    p.energy -= card.cost
    p.hand.splice(cardIdx, 1)
    const eff = card.effect

    // 处理效果
    if (eff.damage) Engine.dealDamage(run, p, targetIdx, eff)
    if (eff.block) p.block += eff.block + (p.powers.dexterity || 0)
    if (eff.draw) Engine.drawCards(p, eff.draw)
    if (eff.power) {
      p.powers[eff.power] = (p.powers[eff.power] || 0) + eff.amount
    }
    if (eff.weak) {
      const target = run.battle.enemies[targetIdx]
      if (target) target.powers.weak = (target.powers.weak || 0) + eff.weak
    }
    if (eff.vulnerable) {
      const target = run.battle.enemies[targetIdx]
      if (target) target.powers.vulnerable = (target.powers.vulnerable || 0) + eff.vulnerable
    }
    if (eff.poison) {
      const target = run.battle.enemies[targetIdx]
      if (target) target.powers.poison = (target.powers.poison || 0) + eff.poison
    }
    if (eff.debuffAll) {
      for (const e of run.battle.enemies) {
        if (e.alive) {
          e.powers.weak = (e.powers.weak || 0) + eff.weak
          e.powers.vulnerable = (e.powers.vulnerable || 0) + eff.vulnerable
        }
      }
    }
    if (eff.attackAll) {
      for (const e of run.battle.enemies) {
        if (e.alive) Engine.dealDamage(run, p, e.idx, eff)
      }
    }
    if (eff.channel) p.orbs.push(eff.orb)
    if (eff.dualcast) {
      if (p.orbs.length > 0) {
        const orb = p.orbs[0]
        const target = run.battle.enemies[targetIdx]
        if (target) {
          const dmg = orb === 'Lightning' ? 8 + (p.powers.focus || 0) : 0
          if (dmg > 0) Engine.applyDamage(target, dmg)
        }
      }
    }
    if (eff.gather) {
      const count = p.orbs.length
      p.orbs = []
      Engine.drawCards(p, count)
    }
    if (eff.addCard) {
      for (let i = 0; i < eff.count; i++) p.hand.push(eff.card)
    }
    if (eff.doublePoison) {
      const target = run.battle.enemies[targetIdx]
      if (target) target.powers.poison = (target.powers.poison || 0) * 2
    }
    if (eff.selfDamage) {
      p.hp = Math.max(1, p.hp - eff.selfDamage)
    }

    // 消耗牌
    if (eff.exhaust) p.exhaustPile.push(cardId)
    else p.discardPile.push(cardId)

    Engine.appendLog(run, `${p.name} 打出 ${card.name}`)

    // 目标倒下后自动锁定下一只存活敌人
    Engine.currentTarget(run)

    // 检查战斗是否结束
    Engine.checkBattleEnd(run)
    run.step++
    run.updatedAt = Date.now()
    return { ok: true, msg: `打出 ${card.name}` }
  },

  // 造成伤害
  dealDamage (run, player, targetIdx, eff) {
    const target = run.battle.enemies[targetIdx]
    if (!target || !target.alive) return
    let dmg = eff.damage
    // 力量加成
    if (eff.scaleStrength) dmg += (player.powers.strength || 0) * 2
    else dmg += (player.powers.strength || 0)
    // 虚弱减伤
    if (player.powers.weak) dmg = Math.floor(dmg * 0.75)
    // 易伤加伤
    if (target.powers.vulnerable) dmg = Math.floor(dmg * 1.5)
    const hits = eff.hits || 1
    let total = 0
    for (let i = 0; i < hits; i++) total += Engine.applyDamage(target, dmg)
    if (eff.lifesteal) {
      for (const p of run.players) p.hp = Math.min(p.maxHp, p.hp + total)
    }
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
    const owned = run.players.flatMap(pl => pl.potions)
    const pool = Object.keys(potions).filter(id => !owned.includes(id))
    if (!pool.length) return null
    return lodash.sample(pool)
  },

  grantPotion (run, potionId) {
    const p = run.players[0]
    if (!potionId || !potions[potionId]) return { ok: false, msg: '未知药水' }
    if (p.potions.length >= POTION_SLOTS) return { ok: false, msg: '药水栏已满（最多 3 瓶）' }
    p.potions.push(potionId)
    Engine.appendLog(run, `${p.name} 获得药水：${potions[potionId].name}`)
    return { ok: true }
  },

  // 使用药水（战斗中或地图阶段均可；不消耗能量）
  usePotion (run, playerIdx, potionIdx, targetIdx) {
    if (!['battle', 'map', 'reward', 'rest', 'shop', 'event'].includes(run.phase)) {
      return { ok: false, msg: '当前不能使用药水' }
    }
    const p = run.players[playerIdx]
    if (!p || !p.alive) return { ok: false, msg: '玩家已倒下' }
    if (run.mode === 'coop' && run.currentPlayerIdx !== playerIdx) {
      return { ok: false, msg: '还没轮到你' }
    }
    const potionId = p.potions[potionIdx]
    if (!potionId) return { ok: false, msg: '没有这瓶药水，用 #尖塔状态 查看药水栏' }
    const potion = potions[potionId]
    if (!potion) return { ok: false, msg: '未知药水' }
    const eff = potion.effect || {}

    // 战斗目标类效果必须在战斗中
    const needTarget = eff.damage || eff.weak || eff.vulnerable || eff.poison
    let target = null
    if (needTarget) {
      if (run.phase !== 'battle' || !run.battle) return { ok: false, msg: '这瓶药水只能在战斗中使用' }
      if (targetIdx === undefined || targetIdx === null) targetIdx = run.battle.targetIdx
      target = run.battle.enemies[targetIdx]
      if (!target || !target.alive) return { ok: false, msg: '目标已倒下，请先 #尖塔目标 <序号>' }
    }

    // 消耗药水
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
  endTurn (run, playerIdx) {
    if (run.phase !== 'battle') return { ok: false, msg: '当前不在战斗中' }
    const p = run.players[playerIdx]
    if (!p || !p.alive) return { ok: false, msg: '玩家已倒下' }

    // 弃牌
    p.discardPile.push(...p.hand)
    p.hand = []

    // 遗物：回合结束格挡
    for (const relicId of p.relics) {
      const rel = relics[relicId]
      if (rel && rel.effect.type === 'endBlock' && p.block === 0) {
        p.block += rel.effect.amount
      }
    }

    if (run.mode === 'solo') {
      return Engine.enemyPhase(run)
    }

    // 多人：轮到下一个存活玩家
    let next = run.currentPlayerIdx + 1
    while (next < run.players.length && !run.players[next].alive) next++
    if (next < run.players.length) {
      run.currentPlayerIdx = next
      run.step++
      return { ok: true, msg: `轮到 ${run.players[next].name}` }
    }

    // 所有玩家结束，进入敌人回合
    return Engine.enemyPhase(run)
  },

  // 敌人回合
  enemyPhase (run) {
    const log = []
    for (const enemy of run.battle.enemies) {
      if (!enemy.alive) continue
      const move = enemy.intent
      if (!move) continue

      // 中毒伤害
      if (enemy.powers.poison > 0) {
        enemy.hp -= enemy.powers.poison
        enemy.powers.poison--
        log.push(`${enemy.name} 受到 ${enemy.powers.poison + 1} 点中毒伤害`)
      }

      if (move.block) enemy.block += move.block
      if (move.strength) enemy.powers.strength = (enemy.powers.strength || 0) + move.strength

      if (move.damage) {
        // 随机选一个存活玩家
        const alivePlayers = run.players.filter(p => p.alive)
        if (alivePlayers.length > 0) {
          const target = alivePlayers[Math.floor(Math.random() * alivePlayers.length)]
          let dmg = move.damage + (enemy.powers.strength || 0)
          if (enemy.powers.weak) dmg = Math.floor(dmg * 0.75)
          const times = move.times || 1
          for (let i = 0; i < times; i++) {
            if (target.block > 0) {
              const absorbed = Math.min(target.block, dmg)
              target.block -= absorbed
              dmg -= absorbed
            }
            target.hp -= dmg
          }
          log.push(`${enemy.name} 使用 ${move.name}，造成 ${dmg * times} 点伤害`)
          if (target.hp <= 0) {
            target.hp = 0
            target.alive = false
            log.push(`${target.name} 倒下了`)
          }
        }
      }

      if (move.weak) {
        for (const p of run.players) if (p.alive) p.powers.weak = (p.powers.weak || 0) + move.weak
      }
      if (move.vulnerable) {
        for (const p of run.players) if (p.alive) p.powers.vulnerable = (p.powers.vulnerable || 0) + move.vulnerable
      }

      Engine.rollIntent(enemy)
    }

    run.battle.round++
    run.battle.log.push(...log)

    // 新回合：所有玩家恢复能量、抽牌、清格挡
    for (const p of run.players) {
      if (!p.alive) continue
      p.block = 0
      p.energy = p.maxEnergy
      for (const relicId of p.relics) {
        const rel = relics[relicId]
        if (rel && rel.effect.type === 'extraEnergy') p.energy += rel.effect.amount
      }
      Engine.drawCards(p, 5)
    }

    // 重置当前玩家
    run.currentPlayerIdx = run.players.findIndex(p => p.alive)
    if (run.currentPlayerIdx < 0) run.currentPlayerIdx = 0

    Engine.checkBattleEnd(run)
    run.step++
    return { ok: true, msg: `第 ${run.battle.round} 回合`, log }
  },

  // 检查战斗结束
  checkBattleEnd (run) {
    if (!run.battle) return
    const anyEnemyAlive = run.battle.enemies.some(e => e.alive)
    const anyPlayerAlive = run.players.some(p => p.alive)

    if (!anyEnemyAlive) {
      // 战斗胜利
      for (const p of run.players) {
        for (const relicId of p.relics) {
          const rel = relics[relicId]
          if (rel && rel.effect.type === 'battleHeal') {
            p.hp = Math.min(p.maxHp, p.hp + rel.effect.amount)
          }
        }
      }
      // 药水掉落：原作普通战斗约 40% 概率，精英/Boss 必掉
      let potionDrop = null
      const dropChance = run.battle.type === 'battle' ? 0.4 : 1
      if (Math.random() < dropChance) {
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
      if (potionDrop) Engine.appendLog(run, `获得药水：${potions[potionDrop].name}`)
    } else if (!anyPlayerAlive) {
      run.phase = 'over'
      run.result = 'defeat'
      Engine.appendLog(run, '全员倒下，冒险结束。')
    }
  },

  randomRewardCards (run) {
    const pool = Object.entries(cards)
      .filter(([id, c]) => c.rarity !== 'basic' && c.rarity !== 'special')
      .filter(([id, c]) => run.players.some(p => c.hero === p.heroId || c.hero === 'all'))
    const picked = lodash.sampleSize(pool, 3).map(([id, c]) => id)
    return picked
  },

  randomRelic (run) {
    const owned = run.players.flatMap(p => p.relics)
    const pool = Object.keys(relics).filter(id => !owned.includes(id))
    return pool.length > 0 ? lodash.sample(pool) : null
  },

  generateShop (run) {
    const potionPool = lodash.sampleSize(Object.keys(potions), 2)
    return {
      cards: Engine.randomRewardCards(run).map(id => ({ id, price: lodash.random(50, 120) })),
      relics: [Engine.randomRelic(run)].filter(Boolean).map(id => ({ id, price: lodash.random(120, 200) })),
      potions: potionPool.map(id => ({ id, price: lodash.random(40, 90) })),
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
    // 检查是否通关当前幕
    if (run.map.currentFloor >= run.map.nodes.length) {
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
    const result = choice.result
    const p = run.players[0]

    switch (result.type) {
      case 'heal':
        p.hp = Math.min(p.maxHp, p.hp + result.amount)
        break
      case 'gold':
        p.gold += result.amount
        break
      case 'maxHp':
        p.maxHp += result.amount
        p.hp += result.amount
        break
      case 'damage':
        p.hp = Math.max(1, p.hp - result.amount)
        break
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
      case 'randomGold':
        p.gold += lodash.random(20, 100)
        break
      case 'fight':
        run.event = null
        return Engine.startBattle(run, 'battle')
      case 'nothing':
      default:
        break
    }

    Engine.appendLog(run, `事件 ${run.event.name}：${choice.label}`)
    run.event = null
    Engine.afterReward(run)
    return { ok: true }
  },

  // 商店购买
  shopBuy (run, category, index) {
    if (run.phase !== 'shop' || !run.shop) return { ok: false, msg: '不在商店' }
    const item = run.shop[category][index]
    if (!item || run.shop.purchased.includes(`${category}_${index}`)) {
      return { ok: false, msg: '商品已售罄' }
    }
    const p = run.players[0]
    if (p.gold < item.price) return { ok: false, msg: '金币不足' }
    p.gold -= item.price
    if (category === 'cards') p.deck.push(item.id)
    if (category === 'relics') p.relics.push(item.id)
    if (category === 'potions') {
      const g = Engine.grantPotion(run, item.id)
      if (!g.ok) return g
    }
    run.shop.purchased.push(`${category}_${index}`)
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
    if (choice === 'rest') {
      p.hp = Math.min(p.maxHp, p.hp + Math.floor(p.maxHp * 0.3))
    } else if (choice === 'upgrade') {
      // 简化：升级一张随机牌
      if (p.deck.length > 0) {
        const idx = Math.floor(Math.random() * p.deck.length)
        p.deck[idx] = p.deck[idx] + '+'
      }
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
