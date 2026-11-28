/*
 * 疯狂星期四文案。
 * 主接口不通就退备用，都不通就用下面几条存货顶上。
 */

// 老版本 Yunzai 没有全局 fetch，就退回 node-fetch
const fetchFn = globalThis.fetch || (await import('node-fetch')).default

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

async function request (url, timeout = 8000) {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), timeout)
  try {
    const res = await fetchFn(url, {
      signal: ctrl.signal,
      headers: { 'User-Agent': 'luoluo-plugin' }
    })
    if (!res.ok) return null
    return await res.json()
  } catch (e) {
    return null
  } finally {
    clearTimeout(timer)
  }
}

export async function getCrazyText () {
  const main = await request(API_RANDOM)
  const text = main && main.data && main.data.text
  if (typeof text === 'string' && text.trim()) return text.trim()

  const backup = await request(API_BACKUP)
  const kfc = backup && backup.data && backup.data.kfc
  if (typeof kfc === 'string' && kfc.trim()) return kfc.trim()

  return FALLBACK[Math.floor(Math.random() * FALLBACK.length)]
}
