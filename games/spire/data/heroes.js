// 杀戮尖塔2 五位可选角色（使用官方全称）
// 立绘为 spire-codex 提供的游戏真实素材：resources/spire/img/heroes/
const heroes = {
  Ironclad: {
    name: '铁甲战士',
    nameEn: 'Ironclad',
    hp: 80,
    maxEnergy: 3,
    img: 'heroes/ironclad.png',
    startingDeck: [
      'STRIKE_IRONCLAD', 'STRIKE_IRONCLAD', 'STRIKE_IRONCLAD', 'STRIKE_IRONCLAD', 'STRIKE_IRONCLAD',
      'DEFEND_IRONCLAD', 'DEFEND_IRONCLAD', 'DEFEND_IRONCLAD', 'DEFEND_IRONCLAD', 'BASH'
    ],
    startingRelics: ['BURNING_BLOOD'],
    desc: '力量与叠甲，攻防一体的经典战士。'
  },
  Silent: {
    name: '静默猎手',
    nameEn: 'Silent',
    hp: 70,
    maxEnergy: 3,
    img: 'heroes/silent.png',
    startingDeck: [
      'STRIKE_SILENT', 'STRIKE_SILENT', 'STRIKE_SILENT', 'STRIKE_SILENT',
      'DEFEND_SILENT', 'DEFEND_SILENT', 'DEFEND_SILENT', 'DEFEND_SILENT',
      'NEUTRALIZE', 'BACKFLIP'
    ],
    startingRelics: ['RING_OF_THE_SNAKE'],
    desc: '毒刃与奇巧，以柔克刚的猎手。'
  },
  Defect: {
    name: '故障机器人',
    nameEn: 'Defect',
    hp: 75,
    maxEnergy: 3,
    img: 'heroes/defect.png',
    startingDeck: [
      'STRIKE_DEFECT', 'STRIKE_DEFECT', 'STRIKE_DEFECT',
      'DEFEND_DEFECT', 'DEFEND_DEFECT', 'DEFEND_DEFECT',
      'ZAP', 'ZAP', 'DUALCAST', 'CLAW'
    ],
    startingRelics: ['CRACKED_CORE'],
    desc: '充能球与雷霜，机械之怒。'
  },
  Regent: {
    name: '储君',
    nameEn: 'Regent',
    hp: 75,
    maxEnergy: 3,
    img: 'heroes/regent.png',
    startingDeck: [
      'STRIKE_REGENT', 'STRIKE_REGENT', 'STRIKE_REGENT', 'STRIKE_REGENT', 'STRIKE_REGENT',
      'DEFEND_REGENT', 'DEFEND_REGENT', 'DEFEND_REGENT', 'DEFEND_REGENT', 'ALIGNMENT'
    ],
    startingRelics: ['DIVINE_RIGHT'],
    desc: '摄政王储君：星能跨回合留存，铸造圣剑冲击上限。'
  },
  Necrobinder: {
    name: '亡灵契约师',
    nameEn: 'Necrobinder',
    hp: 66,
    maxEnergy: 3,
    img: 'heroes/necrobinder.png',
    startingDeck: [
      'STRIKE_NECROBINDER', 'STRIKE_NECROBINDER', 'STRIKE_NECROBINDER', 'STRIKE_NECROBINDER', 'STRIKE_NECROBINDER',
      'DEFEND_NECROBINDER', 'DEFEND_NECROBINDER', 'DEFEND_NECROBINDER', 'DEFEND_NECROBINDER', 'BODYGUARD'
    ],
    startingRelics: ['BOUND_PHYLACTERY'],
    desc: '召唤亡魂奥斯提，以灾厄层层磨灭敌人。'
  }
}

// 中文简称/全称 → 角色 id，方便 #尖塔单人 铁甲战士 这种写法
export const HERO_ALIAS = {
  铁甲战士: 'Ironclad', 战士: 'Ironclad',
  静默猎手: 'Silent', 猎人: 'Silent',
  故障机器人: 'Defect', 机器人: 'Defect',
  储君: 'Regent', 摄政王: 'Regent',
  亡灵契约师: 'Necrobinder', 亡灵法师: 'Necrobinder'
}

export function resolveHero (input) {
  if (!input) return null
  const key = String(input).trim()
  if (heroes[key]) return key
  if (HERO_ALIAS[key]) return HERO_ALIAS[key]
  const n = Number(key)
  if (Number.isInteger(n) && n >= 1 && n <= Object.keys(heroes).length) return Object.keys(heroes)[n - 1]
  return null
}

export default heroes
