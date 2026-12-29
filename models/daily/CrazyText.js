import { HttpClient } from '#luoluo'

const API_RANDOM = 'https://v1.apizero.cn/api/crazy-thursday?action=random'
const API_BACKUP = 'https://60s.viki.moe/v2/kfc'

// 两个接口都挂了才用得上
const FALLBACK = [
  '刚问了 ChatGPT：疯狂星期四怎么过？它说：V我50，我给你写首诗。我说不用，写诗哪有鸡腿香。',
  '警方提示：近期出现多名以「疯狂星期四」为由索要 50 元的嫌疑人。经查，他们真的只是想吃肯德基。',
  '我的精神状态：白天疯狂星期四，晚上疯狂想辞职，中间隔着一个没V我50的你。',
  '物理学不存在了，但疯狂星期四永远存在。V我50，一起对抗热力学第二定律。',
  '别人的周四：转发抽奖。我的周四：转发这个段子，然后等一个好心人V我50。'
]

export async function getCrazyText () {
  const main = await HttpClient.fetchJson(API_RANDOM)
  const text = main?.data?.text
  if (typeof text === 'string' && text.trim()) return text.trim()

  const backup = await HttpClient.fetchJson(API_BACKUP)
  const kfc = backup?.data?.kfc
  if (typeof kfc === 'string' && kfc.trim()) return kfc.trim()

  return FALLBACK[Math.floor(Math.random() * FALLBACK.length)]
}
