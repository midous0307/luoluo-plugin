import plugin from '../../../lib/plugins/plugin.js'
import { segment } from 'oicq'

const PLUGIN = '落落插件'

// 对局只放内存里，机器人重启就清空
const games = {}

const SUITS = ['♠️', '♣️', '♥️', '♦️']
const RANKS = ['A', 2, 3, 4, 5, 6, 7, 8, 9, 10, 'J', 'Q', 'K']
const TIMEOUT = 3 * 60 * 1000

function makeDeck () {
  const deck = []
  for (const suit of SUITS) {
    for (const rank of RANKS) deck.push([suit, rank])
  }
  // 洗牌，免得每局发牌顺序都一样
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const t = deck[i]
    deck[i] = deck[j]
    deck[j] = t
  }
  return deck
}

// A 按 1 点算，J/Q/K 都是 10 点
function rankNum (rank) {
  if (rank === 'A') return 1
  if (rank === 'J' || rank === 'Q' || rank === 'K') return 10
  return Number(rank)
}

function handPoint (hand) {
  return (hand || []).reduce((sum, c) => sum + rankNum(c[1]), 0)
}

function handText (hand) {
  if (!hand || !hand.length) return '还没叫牌'
  return `${hand.map(c => `${c[0]}${c[1]}`).join(' + ')} = ${handPoint(hand)}点`
}

function at (player, fallback) {
  if (!player) return fallback || '对方'
  return segment.at(player.user_id, player.nick || player.user_id)
}

function endGame (gid) {
  const game = games[gid]
  if (game?.timer) clearTimeout(game.timer)
  delete games[gid]
}

function resetTimer (e, gid) {
  const game = games[gid]
  if (game?.timer) clearTimeout(game.timer)
  game.timer = setTimeout(() => {
    if (!games[gid]) return
    endGame(gid)
    try {
      e.reply('对战超时，本局21点已结束')
    } catch (err) {
      logger.error(`${PLUGIN}:21点超时提示发送失败：${err}`)
    }
  }, TIMEOUT)
}

export class blackjack extends plugin {
  constructor () {
    super({
      name: '落落插件:21点',
      dsc: '21点小游戏',
      event: 'message.group',
      priority: 800,
      rule: [
        { reg: '^#*21(点)?$', fnc: 'startBlackjack' },
        { reg: '^(#)?叫牌$', fnc: 'deal' },
        { reg: '^(#)?停牌$', fnc: 'stop' }
      ]
    })
  }

  // 群号按用户记一份，以后要放开私聊也能接上
  get grpKey () {
    return `luoluo:21point:group:${this.e.user_id}`
  }

  async getGroupId () {
    if (this.e.isGroup) {
      this.group_id = this.e.group_id
      if (globalThis.redis?.setEx) {
        await globalThis.redis.setEx(this.grpKey, 3600 * 24 * 30, String(this.group_id)).catch(() => {})
      }
      return this.group_id
    }
    if (globalThis.redis?.get) {
      const gid = await globalThis.redis.get(this.grpKey).catch(() => null)
      if (gid) {
        this.group_id = gid
        return gid
      }
    }
  }

  roleOf (game, uid) {
    if (game.self.user_id === uid) return 'self'
    if (game.enemy?.user_id === uid) return 'enemy'
    return ''
  }

  // 入场以及回合检查，通过返回 null
  enter (game, uid, nick, action) {
    if (this.roleOf(game, uid)) return null
    // 没人入局时，第一个叫牌的人成为对手，并轮到他
    if (action === 'deal' && !game.enemy) {
      game.enemy = { user_id: uid, nick, stood: false }
      game.hands[uid] = []
      game.turn = 'enemy'
      return null
    }
    return '本局没有你的位置，等下一局吧'
  }

  notYourTurn (e, game) {
    if (!game.enemy) {
      e.reply(['等其他人发"叫牌"入局，3 分钟没人就自动结束'])
      return
    }
    e.reply(['这轮该 ', at(game[game.turn], '对方'), ' 出手了'])
  }

  // 自己的牌 + 对方的牌
  cardsText (game, uid) {
    const role = this.roleOf(game, uid)
    const other = role === 'self' ? 'enemy' : 'self'
    return [
      at(game[role], '你'),
      ` 的手牌：${handText(game.hands[uid])}\n`,
      '对方手牌：',
      handText(game.hands[game[other]?.user_id])
    ]
  }

  finish (e, gid, text) {
    endGame(gid)
    e.reply(text)
  }

  /** #21点 开局 */
  async startBlackjack () {
    await this.getGroupId()
    const gid = this.group_id
    if (!gid) return
    if (games[gid]) {
      await this.e.reply('21点正在游戏中，打完这局再开')
      return
    }

    const uid = String(this.e.sender.user_id)
    const self = { user_id: uid, nick: this.e.sender.card || uid, stood: false }
    games[gid] = {
      self,
      enemy: null,
      turn: 'self',
      hands: { [uid]: [] },
      deck: makeDeck(),
      timer: null
    }
    resetTimer(this.e, gid)

    await this.e.reply([
      `${self.nick} 发起了21点！`,
      '\n发"叫牌"要牌，"停牌"收手；先到 21 点赢，超过就爆牌'
    ])
  }

  /** 叫牌 */
  async deal () {
    await this.getGroupId()
    const gid = this.group_id
    if (!gid) return
    const game = games[gid]
    if (!game) {
      await this.e.reply('当前没有进行中的21点，发 #21点 开一局吧')
      return
    }

    const uid = String(this.e.sender.user_id)
    const err = this.enter(game, uid, this.e.sender.card || uid, 'deal')
    if (err) {
      await this.e.reply(err)
      return
    }
    if (this.roleOf(game, uid) !== game.turn) {
      this.notYourTurn(this.e, game)
      return
    }
    if (game[this.roleOf(game, uid)].stood) {
      await this.e.reply('你已经停牌了，等对方出手吧')
      return
    }
    if (!game.deck.length) {
      await this.e.reply('牌发完了，这局就到这儿吧')
      endGame(gid)
      return
    }

    const card = game.deck.pop()
    game.hands[uid].push(card)
    const point = handPoint(game.hands[uid])
    const detail = this.cardsText(game, uid)

    if (point > 21) {
      // 爆牌对方赢；单人时没有对手，直接结束
      const winner = game.enemy ? game[this.roleOf(game, uid) === 'self' ? 'enemy' : 'self'] : null
      if (!winner) {
        this.finish(this.e, gid, [...detail, '\n爆牌了，本局结束'])
      } else {
        this.finish(this.e, gid, ['爆牌了！\n', ...detail, '\n', at(winner), ' 赢了'])
      }
      return
    }
    if (point === 21) {
      this.finish(this.e, gid, ['21点！\n', ...detail, '\n', at(game[this.roleOf(game, uid)]), ' 赢了'])
      return
    }

    resetTimer(this.e, gid)
    await this.e.reply([...detail, '\n\n继续叫牌发"叫牌"，收手发"停牌"'])
  }

  /** 停牌 */
  async stop () {
    await this.getGroupId()
    const gid = this.group_id
    if (!gid) return
    const game = games[gid]
    if (!game) {
      await this.e.reply('当前没有进行中的21点，发 #21点 开一局吧')
      return
    }

    const uid = String(this.e.sender.user_id)
    const err = this.enter(game, uid, this.e.sender.card || uid, 'stop')
    if (err) {
      await this.e.reply(err)
      return
    }
    if (this.roleOf(game, uid) !== game.turn) {
      this.notYourTurn(this.e, game)
      return
    }
    if (!game.hands[uid]?.length) {
      await this.e.reply('至少叫一次牌再停牌吧')
      return
    }

    const role = this.roleOf(game, uid)
    game[role].stood = true
    const otherRole = role === 'self' ? 'enemy' : 'self'
    const other = game[otherRole]

    // 对方还没入局，就等他来
    if (!other) {
      game.turn = otherRole
      resetTimer(this.e, gid)
      await this.e.reply(['你已停牌，等其他人发"叫牌"入局再来比牌'])
      return
    }
    // 对方还没停牌，换他出手
    if (!other.stood) {
      game.turn = otherRole
      resetTimer(this.e, gid)
      await this.e.reply([at(game[role], '你'), ' 停牌，该 ', at(other), ' 出手了'])
      return
    }

    // 双方都停牌，亮牌结算
    const selfPoint = handPoint(game.hands[game.self.user_id])
    const enemyPoint = handPoint(game.hands[game.enemy.user_id])
    const winner = selfPoint === enemyPoint
      ? 'draw'
      : selfPoint > enemyPoint ? game.self : game.enemy
    const detail = [
      `${game.self.nick}：${handText(game.hands[game.self.user_id])}\n`,
      `${game.enemy.nick}：${handText(game.hands[game.enemy.user_id])}`
    ]
    const head = winner === 'draw' ? '平局\n' : `${at(winner)} 赢了，恭喜！\n`
    this.finish(this.e, gid, [head, ...detail])
  }
}
