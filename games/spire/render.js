// 杀戮尖塔2 渲染辅助：把游戏状态转换成 HTML
import cards from './data/cards_generated.js'
import heroes from './data/heroes.js'
import relics from './data/relics_generated.js'
import Engine from './engine.js'

// 渲染时的资源根路径。模板在 resources/spire/battle.html，
// 图片在 resources/spire/img/，所以用相对路径 img/ 即可。
let resRoot = 'img/'
export function setResRoot (root) {
  if (root) resRoot = String(root).replace(/\/$/, '') + '/'
}
const img = path => `${resRoot}${path}`

let SpireRender = {
  // 战斗画面
  battle (run) {
    const p = run.players[run.currentPlayerIdx] || run.players[0]
    const hero = heroes[p.heroId]
    const enemiesHtml = run.battle.enemies.map(e => {
      const intent = e.intent || {}
      const intentText = intent.damage
        ? `⚔️ ${intent.damage}${intent.times > 1 ? `×${intent.times}` : ''}`
        : (intent.block ? '🛡️ 防御' : (intent.strength ? '💪 强化' : '❓ 未知'))
      const intentClass = intent.damage ? 'attack' : 'buff'
      const powers = Object.entries(e.powers || {})
        .filter(([k, v]) => v > 0)
        .map(([k, v]) => `${Engine.POWER_NAMES[k] || k}${v}`)
        .join(' ')
      const isTarget = e.alive && e.idx === run.battle.targetIdx
      return `
        <div class="enemy ${isTarget ? 'target' : ''} ${e.alive ? '' : 'dead'}">
          <div class="enemy-order">[${e.idx + 1}]${isTarget ? ' 🎯目标' : ''}</div>
          <img class="enemy-img ${e.alive ? '' : 'dead'}" src="${img(e.img)}" alt="${e.name}">
          <div class="enemy-name">${e.name}${e.block > 0 ? `<span class="block-badge">🛡️${e.block}</span>` : ''}</div>
          <div class="hp-bar"><div class="hp-fill" style="width:${(e.hp / e.maxHp) * 100}%"></div><div class="hp-text">${e.hp} / ${e.maxHp}</div></div>
          <div class="intent ${intentClass}">${intentText} ${intent.name || ''}</div>
          <div class="powers">${powers}</div>
        </div>`
    }).join('')

    const powers = Object.entries(p.powers || {})
      .filter(([k, v]) => v > 0)
      .map(([k, v]) => `${Engine.POWER_NAMES[k] || k} ${v}`)
      .join(' · ')

    const handHtml = p.hand.map((cardId, idx) => {
      const c = cards[cardId]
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

    const relicHtml = p.relics.map(r => {
      const rel = relics[r]
      return rel ? `<img src="${img(rel.img)}" title="${rel.name}" style="width:26px;height:26px;object-fit:contain;">` : ''
    }).join('')

    const logHtml = run.battle.log.slice(-4).map(l => `<div class="log-line">· ${l}</div>`).join('')

    return `
      <div class="header">
        <div class="title">杀戮尖塔 <small>Slay the Spire</small></div>
        <div class="act-info">第 ${run.act} 幕 · 第 ${run.floor} 层 · 第 ${run.battle.round} 回合${run.mode === 'coop' ? ' · 多人合作' : ''}</div>
      </div>
      <div class="main">
        <div class="enemies">${enemiesHtml}</div>
        <div class="player-panel">
          <div class="player-name">${p.name}</div>
          <img class="player-portrait" src="${img(hero.img)}" alt="${p.name}">
          <div class="hp-bar"><div class="hp-fill" style="width:${(p.hp / p.maxHp) * 100}%"></div><div class="hp-text">${p.hp} / ${p.maxHp}</div></div>
          <div class="stat-row"><span class="energy-orb">${p.energy}</span> 能量</div>
          <div class="stat-row">🛡️ 格挡 ${p.block}</div>
          <div class="stat-row gold">💰 ${p.gold}</div>
          <div class="stat-row" style="font-size:11px;">${relicHtml}</div>
          ${powers ? `<div class="stat-row" style="font-size:11px;color:#c9a878;">${powers}</div>` : ''}
        </div>
      </div>
      <div class="hand">${handHtml || '<div style="color:#8a7858;">手牌已空</div>'}</div>
      <div class="footer"><div>${logHtml}</div><div>牌堆 ${p.drawPile.length} · 弃牌 ${p.discardPile.length}</div></div>`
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
    return `
      <div class="header"><div class="title">商店</div><div class="act-info">💰 ${p.gold}</div></div>
      <div class="hand">${cardsHtml}</div>
      <div class="footer"><div>购买：#尖塔购买 卡牌 序号</div><div>#尖塔离开 离开商店</div></div>`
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
