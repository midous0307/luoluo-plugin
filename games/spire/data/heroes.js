// 杀戮尖塔2 角色数据（真实 StS2 角色与起始牌组）
// 素材路径指向 resources/spire/img/
const heroes = {
  Ironclad: {
    name: '铁甲战士',
    nameEn: 'Ironclad',
    hp: 80,
    maxEnergy: 3,
    img: 'heroes/ironclad.png',
    startingDeck: ['STRIKE_IRONCLAD', 'STRIKE_IRONCLAD', 'STRIKE_IRONCLAD', 'STRIKE_IRONCLAD', 'STRIKE_IRONCLAD', 'DEFEND_IRONCLAD', 'DEFEND_IRONCLAD', 'DEFEND_IRONCLAD', 'DEFEND_IRONCLAD', 'BASH'],
    startingRelics: ['BURNING_BLOOD'],
    desc: '铁甲怒刃，越战越勇。'
  },
  Silent: {
    name: '静默猎手',
    nameEn: 'Silent',
    hp: 70,
    maxEnergy: 3,
    img: 'heroes/silent.png',
    startingDeck: ['STRIKE_SILENT', 'STRIKE_SILENT', 'STRIKE_SILENT', 'STRIKE_SILENT', 'DEFEND_SILENT', 'DEFEND_SILENT', 'DEFEND_SILENT', 'DEFEND_SILENT', 'NEUTRALIZE', 'BACKFLIP'],
    startingRelics: ['RING_OF_THE_SNAKE'],
    desc: '毒刃与敏捷，以柔克刚。'
  },
  Defect: {
    name: '故障机器人',
    nameEn: 'Defect',
    hp: 75,
    maxEnergy: 3,
    img: 'heroes/defect.png',
    startingDeck: ['STRIKE_DEFECT', 'STRIKE_DEFECT', 'STRIKE_DEFECT', 'DEFEND_DEFECT', 'DEFEND_DEFECT', 'DEFEND_DEFECT', 'ZAP', 'ZAP', 'DUALCAST', 'CLAW'],
    startingRelics: ['CRACKED_CORE'],
    desc: '充能球与雷霜，机械之怒。'
  }
}

export default heroes
