// 杀戮尖塔2 事件数据
// choices: { label, result: { type, value } }
const events = {
  'Big Fish': {
    name: '大鱼', nameEn: 'Big Fish',
    desc: '你看到一条大鱼，它似乎在等着你。',
    choices: [
      { label: '吃掉它', result: { type: 'heal', amount: 20 } },
      { label: '放生它', result: { type: 'gold', amount: 50 } }
    ]
  },
  'Shining Light': {
    name: '闪耀之光', nameEn: 'Shining Light',
    desc: '黑暗中有一道耀眼的光芒。',
    choices: [
      { label: '靠近光芒', result: { type: 'relic' } },
      { label: '保持距离', result: { type: 'heal', amount: 10 } }
    ]
  },
  'Living Wall': {
    name: '活墙', nameEn: 'Living Wall',
    desc: '一堵活的墙壁挡住了去路。',
    choices: [
      { label: '攻击它', result: { type: 'fight', enemy: 'Jaw Worm' } },
      { label: '绕过去', result: { type: 'gold', amount: 30 } }
    ]
  },
  'Golden Idol': {
    name: '黄金神像', nameEn: 'Golden Idol',
    desc: '一尊闪闪发光的神像立在房间中央。',
    choices: [
      { label: '拿走它', result: { type: 'relic', curse: true } },
      { label: '离开', result: { type: 'nothing' } }
    ]
  },
  'The Fountain': {
    name: '喷泉', nameEn: 'The Fountain',
    desc: '一口清澈的泉水，水面泛着微光。',
    choices: [
      { label: '饮用泉水', result: { type: 'maxHp', amount: 8 } },
      { label: '装满水壶', result: { type: 'potion' } }
    ]
  },
  'Wheel of Fate': {
    name: '命运之轮', nameEn: 'Wheel of Fate',
    desc: '一个巨大的轮盘，上面刻着奇怪的符号。',
    choices: [
      { label: '转动轮盘', result: { type: 'randomGold' } },
      { label: '离开', result: { type: 'nothing' } }
    ]
  },
  'Scrap Ooze': {
    name: '废料软泥', nameEn: 'Scrap Ooze',
    desc: '一团黏糊糊的软泥，里面似乎有金属闪光。',
    choices: [
      { label: '伸手去掏', result: { type: 'gold', amount: 40, damage: 8 } },
      { label: '踢它一脚', result: { type: 'damage', amount: 5 } }
    ]
  },
  'The Library': {
    name: '图书馆', nameEn: 'The Library',
    desc: '古老的书架上摆满了书籍。',
    choices: [
      { label: '读一本书', result: { type: 'card' } },
      { label: '拿走金币', result: { type: 'gold', amount: 25 } }
    ]
  }
}

export default events

export function getEvent (id) {
  return events[id] || null
}

export function getRandomEventId () {
  const ids = Object.keys(events)
  return ids[Math.floor(Math.random() * ids.length)]
}
