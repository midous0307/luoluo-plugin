import { HttpClient } from '#luoluo'

const PLUGIN = '落落插件:COS'

// 米游社板块：gids 游戏id，forum_id 板块id（都是 COS/同人图 板块）
const MIYO_GAMES = {
  原神: { gids: 2, forumId: 49 },
  崩坏3: { gids: 1, forumId: 4 },
  大别野: { gids: 5, forumId: 47 },
  星穹铁道: { gids: 6, forumId: 62 },
  绝区零: { gids: 8, forumId: 65 }
}
const MIYO_ALIAS = {
  原神: '原神', 原: '原神', op: '原神', '⭕': '原神',
  // 星铁：多种叫法全部归一到星穹铁道（长别名放前面，避免被「崩坏3」的前缀匹配截走）
  崩坏星穹铁道: '星穹铁道', 崩坏星穹: '星穹铁道', 星穹铁道: '星穹铁道',
  星铁: '星穹铁道', 崩铁: '星穹铁道', 铁道: '星穹铁道', 星穹: '星穹铁道', hsr: '星穹铁道',
  崩坏3: '崩坏3', 崩三: '崩坏3', 崩坏三: '崩坏3', 崩崩崩: '崩坏3', 崩3: '崩坏3',
  大别野: '大别野', dby: '大别野',
  绝区零: '绝区零', 绝零: '绝区零', 绝区: '绝区零', zzz: '绝区零'
}

// 榜单：日/周/月榜用 getImagePostList 的 type；热门/最新用 getForumPostList
const RANK_TYPE = { 日榜: 1, 周榜: 2, 月榜: 3 }

// 库街区 Cosplay 板块：只有鸣潮有独立 Cosplay 论坛（forumId 17）；战双没有独立块
const KURO_GAMES = {
  鸣潮: { gameId: 3, forumId: 17, label: '鸣潮' },
  战双: { gameId: 2, forumId: 5, label: '战双帕弥什' } // 战双无独立 cos 板块，取同人图
}
const KURO_ALIAS = {
  鸣潮: '鸣潮', mc: '鸣潮', 战双: '战双', 战双帕弥什: '战双', zs: '战双'
}

// 库街区公共请求头（token 不校验内容，带一个占位串即可；实测可匿名拉取列表）
const KURO_TOKEN = 'eyJhbGciOiJIUzI1NiJ9.eyJjcmVhdGVkIjoxNjg5NDk4MDkxMjQ1LCJ1c2VySWQiOjEwMDY1NjY5fQ.AAAA_AAAAAAAAAAAAAAAAAAAAAAAAAAA-AAAAAAAAAA'
const kuroHeaders = () => ({
  'content-type': 'application/x-www-form-urlencoded',
  'user-agent': 'okhttp/3.11.0',
  devCode: '073A9EFAC18FC50616DD15808DAE719DBCB904B7',
  source: 'android',
  version: '2.2.0',
  versionCode: '2200',
  osVersion: 'Android',
  distinct_id: '96b1567b-b5e6-422f-a1dd-7cb1e58c5db7',
  countryCode: 'CN',
  model: '23127PN0CC',
  lang: 'zh-Hans',
  token: KURO_TOKEN
})

async function getJson (url, options = {}, ms = 15000) {
  return HttpClient.fetchJson(url, { ...options, timeout: ms })
}

// 归一化游戏名，返回 { platform, name, label }；未识别返回 null
export function matchGame (raw) {
  const key = String(raw || '').trim().toLowerCase().replace(/\s+/g, '')
  if (!key) return null
  if (KURO_ALIAS[key]) {
    const name = KURO_ALIAS[key]
    return { platform: 'kuro', name, label: KURO_GAMES[name].label }
  }
  if (MIYO_ALIAS[key]) {
    const name = MIYO_ALIAS[key]
    return { platform: 'miyo', name, label: name }
  }
  // 支持「原神cos」「鸣潮cos」这类带后缀写法
  for (const alias of Object.keys(MIYO_ALIAS)) {
    if (key.startsWith(alias)) return { platform: 'miyo', name: MIYO_ALIAS[alias], label: MIYO_ALIAS[alias] }
  }
  for (const alias of Object.keys(KURO_ALIAS)) {
    if (key.startsWith(alias)) return { platform: 'kuro', name: KURO_ALIAS[alias], label: KURO_GAMES[KURO_ALIAS[alias]].label }
  }
  return null
}

export const gameListText = '原神 / 崩坏3 / 星穹铁道(崩铁) / 绝区零 / 大别野 / 鸣潮 / 战双'

// 米游社：kind = 热门 | 最新 | 日榜 | 周榜 | 月榜 | 搜索
async function fetchMiyo (game, kind, keyword, size) {
  const info = MIYO_GAMES[game]
  const base = 'https://bbs-api.mihoyo.com/post/wapi/'
  const headers = { 'User-Agent': 'Mozilla/5.0', Referer: 'https://bbs.mihoyo.com/' }
  let endpoint = 'getForumPostList'
  let params = { forum_id: info.forumId, page_size: size }
  let listKey = 'list'

  if (RANK_TYPE[kind]) {
    endpoint = 'getImagePostList'
    params = { forum_id: info.forumId, page_size: size, gids: info.gids, type: RANK_TYPE[kind] }
  } else if (kind === '搜索') {
    endpoint = 'searchPosts'
    listKey = 'posts'
    params = { gids: info.gids, forum_id: info.forumId, size, keyword }
  } else if (kind === '最新') {
    params.sort_type = 1
  } else {
    params.is_hot = true // 热门
  }

  const qs = new URLSearchParams()
  for (const [k, v] of Object.entries(params)) qs.append(k, String(v))
  const data = await getJson(base + endpoint + '?' + qs.toString(), { headers })
  if (Number(data.retcode) !== 0) throw new Error(data.message || '米游社接口返回错误')

  let rows = data?.data?.[listKey] || []
  // 榜单上游可能空（如星铁日榜），降级到热门，避免用户拿到空结果
  if (!rows.length && RANK_TYPE[kind]) {
    const hotQs = new URLSearchParams({ forum_id: String(info.forumId), page_size: String(size), is_hot: 'true' })
    const hotData = await getJson(base + 'getForumPostList?' + hotQs.toString(), { headers })
    if (Number(hotData.retcode) === 0) rows = hotData?.data?.list || []
  }
  return rows
    .map(row => {
      const post = row.post || row || {}
      const images = (post.images || []).filter(u => /^https?:\/\//.test(u))
      return {
        title: String(post.subject || '').trim(),
        images,
        author: String(post.user?.nickname || ''),
        source: '米游社'
      }
    })
    .filter(p => p.images.length)
}

// 库街区：论坛列表取 Cosplay 板块图片帖（战双取同人图兜底）
async function fetchKuro (game, size) {
  const info = KURO_GAMES[game]
  const body = new URLSearchParams()
  body.append('forumId', String(info.forumId))
  body.append('gameId', String(info.gameId))
  body.append('pageIndex', '1')
  body.append('pageSize', String(Math.max(size, 20)))
  body.append('searchType', '1')
  body.append('timeType', '0')
  body.append('topicId', '0')
  const data = await getJson('https://api.kurobbs.com/forum/list', {
    method: 'POST',
    headers: kuroHeaders(),
    body: body.toString()
  })
  if (Number(data.code) !== 200) throw new Error(data.msg || '库街区接口返回错误')

  const rows = data?.data?.postList || []
  return rows
    .map(row => {
      const images = (row.imgContent || [])
        .map(img => img && img.url)
        .filter(u => typeof u === 'string' && /^https?:\/\//.test(u))
      return {
        title: String(row.postTitle || '').trim(),
        images,
        author: String(row.userName || ''),
        source: '库街区'
      }
    })
    .filter(p => p.images.length)
}

/**
 * 拉取 cos 图片帖
 * @param {string} game 归一化游戏名
 * @param {string} platform miyo | kuro
 * @param {string} kind 热门/最新/日榜/周榜/月榜/搜索（库街区只支持热门）
 * @param {string} keyword 搜索词
 * @param {number} size 每页条数
 */
export async function fetchCosPosts (game, platform, kind = '热门', keyword = '', size = 20) {
  if (platform === 'kuro') return fetchKuro(game, size)
  return fetchMiyo(game, kind, keyword, size)
}

// 把帖子里的图片摊平成待发送列表，并做去重、限量
export function flattenImages (posts, limit = 5) {
  const seen = new Set()
  const out = []
  for (const post of posts) {
    for (const url of post.images) {
      if (seen.has(url)) continue
      seen.add(url)
      out.push({ url, title: post.title, source: post.source })
      if (out.length >= limit) return out
    }
  }
  return out
}
