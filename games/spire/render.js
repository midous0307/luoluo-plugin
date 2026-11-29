// 杀戮尖塔2 渲染辅助：把游戏状态转换成 HTML
import cards from './data/cards_generated.js'
import heroes from './data/heroes.js'
import relics from './data/relics_generated.js'
import potions from './data/potions_generated.js'
import Engine from './engine.js'

// 图片路径必须用 {{_res_path}} 让 art-template 在渲染时替换为正确的相对路径。
// 渲染器把 HTML 存到 temp/html/luoluo-plugin/spire/battle/ 再打开，
// 若用裸相对路径 img/ 会指向 temp 目录导致全部破图。
const img = path => `{{_res_path}}/spire/img/${path}`
// StS2 真实 UI 素材（resources/spire/img/ui/）
const ui = name => `{{_res_path}}/spire/img/ui/${name}`

let SpireRender = {
  // 战斗画面（横屏，贴近原作布局）
  battle (run) {
    const p = run.players[run.currentPlayerIdx] || run.players[0]
    const hero = heroes[p.heroId]

    // 状态图标：StS2 真实素材
    const powerIcons = {
      strength: 'status_strength.png', dexterity: 'status_dexterity.png',
      weak: 'status_weak.png', vulnerable: 'status_vulnerable.png',
      poison: 'status_poison.png', focus: 'status_focus.png',
      frail: 'status_frail.png', regen: 'status_regen.png',
      thorns: 'status_thorns.png', artifact: 'status_artifact.png',
      ritual: 'status_ritual.png'
    }
    const powerHtml = (powers = {}) => Object.entries(powers)
      .filter(([, v]) => v > 0)
      .map(([k, v]) => {
        const icon = powerIcons[k]
        return `<span class="pw" title="${Engine.POWER_NAMES[k] || k}">${icon ? `<img src="${ui(icon)}" alt="${k}">` : '✦'}${v}</span>`
      })
      .join('')
    const playerPowers = powerHtml(p.powers)

    // 顶部遗物条
    const relicHtml = p.relics.map(r => {
      const rel = relics[r]
      return rel ? `<span class="top-relic" title="${rel.name}：${rel.desc}"><img src="${img(rel.img)}" alt="${rel.name}"></span>` : ''
    }).join('')

    // 敌人：立绘 + 头顶意图 + 血条 + 状态
    const enemiesHtml = run.battle.enemies.map(e => {
      const intent = e.intent || {}
      let intentIcon = ui('intent_unknown.png'), intentVal = '', intentLabel = intent.name || ''
      if (intent.damage) {
        intentIcon = ui('intent_attack.png')
        intentVal = intent.damage + (intent.times > 1 ? `×${intent.times}` : '')
      } else if (intent.block) {
        intentIcon = ui('intent_defend.png'); intentVal = intent.block; intentLabel = '防御'
      } else if (intent.strength) {
        intentIcon = ui('intent_buff.png'); intentVal = intent.strength; intentLabel = '强化'
      }
      const ePowers = powerHtml(e.powers)
      const isTarget = e.alive && e.idx === run.battle.targetIdx
      return `
        <div class="enemy ${isTarget ? 'target' : ''} ${e.alive ? '' : 'dead'}" data-idx="${e.idx}">
          <img class="enemy-sprite" src="${img(e.img)}" alt="${e.name}">
          <div class="enemy-name">${e.name}${isTarget ? ' 🎯' : ''} <small>[${e.idx + 1}]</small></div>
          <div class="enemy-hp">
            <div class="hp-track"><div class="hp-fill" style="width:${Math.max(0, (e.hp / e.maxHp) * 100)}%"></div></div>
            <div class="hp-num">${e.hp}/${e.maxHp}</div>
            ${e.block > 0 ? `<span class="block-badge">🛡${e.block}</span>` : ''}
          </div>
          <div class="intent ${intent.damage ? 'attack' : 'buff'}">
            <img class="intent-icon" src="${intentIcon}" alt="意图">
            <span class="intent-val">${intentVal}</span>
            <span class="intent-label">${intentLabel}</span>
          </div>
          <div class="enemy-powers">${ePowers}</div>
        </div>`
    }).join('')

    // 手牌：扇形排布，费用圆点 + 插画 + 名称，序号角标用于出牌
    const handCount = p.hand.length
    const fan = Math.min(9, Math.max(0, handCount - 1))
    const handHtml = p.hand.map((cardId, idx) => {
      const c = cards[cardId]
      if (!c) return ''
      const mid = (handCount - 1) / 2
      const offset = idx - mid
      const rot = offset * Math.min(6, 30 / Math.max(1, fan))
      const lift = Math.abs(offset) * 4
      const playable = c.cost <= p.energy
      return `
        <div class="card ${c.type} ${playable ? '' : 'unplayable'}" style="--rot:${rot}deg;--lift:${lift}px;z-index:${idx + 1};">
          <div class="card-cost">${c.cost}</div>
          <img class="card-art" src="${img(c.img)}" alt="${c.name}">
          <div class="card-name">${c.name}</div>
          <div class="card-desc">${c.desc}</div>
          <div class="card-idx">${idx + 1}</div>
        </div>`
    }).join('')

    // 左下角药水栏（最多 3 格，模仿原作）
    const potionHtml = Array.from({ length: Engine.POTION_SLOTS }, (_, i) => {
      const id = p.potions[i]
      if (!id) return `<div class="potion-slot empty"><span class="potion-idx">${i + 1}</span></div>`
      const pot = potions[id]
      if (!pot) return `<div class="potion-slot empty"><span class="potion-idx">${i + 1}</span></div>`
      return `<div class="potion-slot" title="${pot.name}：${pot.desc}">
        <img src="${img(pot.img)}" alt="${pot.name}">
        <span class="potion-idx">${i + 1}</span>
      </div>`
    }).join('')

    const logTail = (run.battle.log || []).slice(-2).join('　·　')

    return `
      <div class="battle-root">
        <!-- 顶部状态栏 -->
        <div class="topbar">
          <div class="top-left">
            <span class="hp-heart">❤</span>
            <span class="hp-num">${p.hp}/${p.maxHp}</span>
            ${p.block > 0 ? `<span class="top-block">🛡${p.block}</span>` : ''}
            ${playerPowers ? `<span class="top-powers">${playerPowers}</span>` : ''}
          </div>
          <div class="top-center">
            <span class="floor">第${run.act}幕 · ${run.floor}层 · 回合${run.battle.round + 1}</span>
          </div>
          <div class="top-right">
            <span class="gold"><img src="${ui('gold_icon.png')}" alt="金币"> ${p.gold}</span>
            <span class="deck-count"><img src="${ui('draw_pile.png')}" alt="牌堆"> ${p.drawPile.length}</span>
            <span class="relics">${relicHtml}</span>
          </div>
        </div>

        <!-- 中部战斗场景（真实 StS2 背景素材） -->
        <div class="arena">
          <div class="arena-bg" style="background-image:url('${ui('main_menu_bg.png')}')"></div>
          <div class="arena-floor" style="background-image:url('${ui('battle_bg.png')}')"></div>

          <div class="player-side">
            <img class="player-sprite" src="${img(hero.img)}" alt="${p.name}">
            <div class="unit-hp">
              <div class="hp-track"><div class="hp-fill" style="width:${Math.max(0, (p.hp / p.maxHp) * 100)}%"></div></div>
              <div class="hp-num">${p.hp}/${p.maxHp}</div>
            </div>
            <div class="unit-name">${p.name}</div>
            <div class="potion-bar">${potionHtml}</div>
          </div>

          <div class="enemy-side">${enemiesHtml}</div>
        </div>

        <!-- 底部手牌区 -->
        <div class="bottom">
          <div class="energy-orb" style="background-image:url('${ui(p.heroId === 'Silent' ? 'energy_orb_silent.png' : p.heroId === 'Defect' ? 'energy_orb_defect.png' : 'energy_orb_ironclad_layer1.png')}')"><span>${p.energy}</span><small>/${p.maxEnergy}</small></div>
          <div class="hand-fan">${handHtml || '<div class="empty-hand">手牌已空</div>'}</div>
          <div class="end-turn"><span>结束第 ${run.battle.round + 1} 回合</span><small>#尖塔结束回合</small></div>
        </div>

        <div class="battle-log">${logTail}</div>
      </div>`
  },

  // 收益画面
  reward (run) {
    const p = run.players[0]
    const cardHtml = (run.reward.cards || []).map((id, idx) => {
      const c = cards[id]
      if (!c) return ''
      return `
        <div class="card ${c.type}">
          <div class="card-cost">${c.cost}</div>
          <img class="card-img" src="${img(c.img)}" alt="${c.name}">
          <div class="card-name">${c.name}</div>
          <div class="card-desc">${c.desc}</div>
          <div class="card-idx">[${idx + 1}]</div>
        </div>`
    }).join('')
    const relic = run.reward.relic ? relics[run.reward.relic] : null
    return `
      <div class="header">
        <div class="title">战斗胜利</div>
        <div class="act-info">💰 +${run.reward.gold}</div>
      </div>
      <div class="main" style="display:block;">
        ${relic ? `<div style="text-align:center;margin-bottom:16px;"><img src="${img(relic.img)}" style="width:64px;height:64px;object-fit:contain;"><div>${relic.name}：${relic.desc}</div></div>` : ''}
        <div class="hand">${cardHtml}</div>
      </div>
      <div class="footer"><div>选择一张卡牌加入牌组，或跳过</div><div>${p.name}</div></div>`
  },

  // 地图画面
  map (run) {
    const rows = run.map.nodes.map((row, floorIdx) => {
      const cells = row.map(node => {
        const icons = { battle: '⚔️', elite: '💀', boss: '👑', event: '❓', shop: '🛒', rest: '🔥', treasure: '💎' }
        const names = { battle: '战斗', elite: '精英', boss: 'Boss', event: '事件', shop: '商店', rest: '休息', treasure: '宝箱' }
        const isCurrent = floorIdx === run.map.currentFloor
        const cls = node.visited ? 'visited' : (isCurrent ? 'current' : '')
        return `<div class="map-node ${cls}" title="${names[node.type]}">${icons[node.type]}<div class="node-label">${names[node.type]}</div></div>`
      }).join('')
      return `<div class="map-row">${cells}</div>`
    }).join('')
    const p = run.players[0]
    return `
      <div class="header">
        <div class="title">第 ${run.act} 幕 · 地图</div>
        <div class="act-info">${p.name} ${p.hp}/${p.maxHp} · 💰${p.gold}</div>
      </div>
      <div class="map-container">${rows}</div>
      <div class="footer"><div>选择高亮的节点前进</div><div>牌组 ${p.deck.length} 张 · 遗物 ${p.relics.length}</div></div>`
  },

  // 事件画面
  event (run) {
    const ev = run.event
    const choices = ev.choices.map((c, i) => `<div class="choice">[${i + 1}] ${c.label}</div>`).join('')
    return `
      <div class="header"><div class="title">${ev.name}</div><div class="act-info">事件</div></div>
      <div class="event-body">
        <div class="event-desc">${ev.desc}</div>
        <div class="choices">${choices}</div>
      </div>`
  },

  // 休息画面
  rest (run) {
    return `
      <div class="header"><div class="title">篝火</div><div class="act-info">休息处</div></div>
      <div class="event-body">
        <div class="event-desc">你找到了一处温暖的篝火，可以休息或整理牌组。</div>
        <div class="choices">
          <div class="choice">[1] 休息 - 回复 30% 生命</div>
          <div class="choice">[2] 升级 - 随机升级一张牌</div>
        </div>
      </div>`
  },

  // 商店画面
  shop (run) {
    const p = run.players[0]
    const cardsHtml = run.shop.cards.map((item, i) => {
      const c = cards[item.id]
      if (!c) return ''
      const sold = run.shop.purchased.includes(`cards_${i}`)
      return `<div class="card ${c.type} ${sold ? 'sold' : ''}">
        <div class="card-cost">${c.cost}</div>
        <img class="card-img" src="${img(c.img)}">
        <div class="card-name">${c.name}</div>
        <div class="card-desc">${c.desc}</div>
        <div class="card-idx">${sold ? '已售' : `💰${item.price}`}</div>
      </div>`
    }).join('')
    const potionsHtml = (run.shop.potions || []).map((item, i) => {
      const pot = potions[item.id]
      if (!pot) return ''
      const sold = run.shop.purchased.includes(`potions_${i}`)
      return `<div class="shop-potion ${sold ? 'sold' : ''}" title="${pot.desc}">
        <img src="${img(pot.img)}" alt="${pot.name}">
        <div class="sp-name">${pot.name}</div>
        <div class="sp-price">${sold ? '已售' : `💰${item.price}`}</div>
      </div>`
    }).join('')
    return `
      <div class="header"><div class="title">商店</div><div class="act-info">💰 ${p.gold}</div></div>
      <div class="hand">${cardsHtml}</div>
      <div class="shop-potions"><span class="sp-label">药水：</span>${potionsHtml}</div>
      <div class="footer"><div>购买：#尖塔购买 卡牌/药水 序号</div><div>#尖塔离开 离开商店</div></div>`
  },

  // 结算画面
  result (run) {
    const p = run.players[0]
    const win = run.result === 'victory'
    return `
      <div class="header"><div class="title">${win ? '登顶成功！' : '冒险结束'}</div></div>
      <div class="event-body">
        <div class="event-desc" style="font-size:20px;text-align:center;">
          ${win ? '你击败了尖塔之主，带着战利品归来。' : '你倒在了尖塔之中，但勇气永存。'}
        </div>
        <div class="choices" style="text-align:center;">
          <div>角色：${p.name}</div>
          <div>到达：第 ${run.act} 幕 第 ${run.floor} 层</div>
          <div>牌组：${p.deck.length} 张 · 遗物：${p.relics.length} 件</div>
        </div>
      </div>`
  }
}

export default SpireRender
