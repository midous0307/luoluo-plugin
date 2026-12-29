import plugin from '../../../lib/plugins/plugin.js'
import { SONGS, makeSongClip } from '#luoluo.models'
import { Store } from '#luoluo'
import { segment } from 'oicq'

const PLUGIN = '落落插件:猜歌'
const quizzes = {}
const recentByGroup = {}

function pickSong (gid) {
  const recent = recentByGroup[gid] || []
  let pool = SONGS.filter(s => !recent.includes(s.id))
  if (!pool.length) { recentByGroup[gid] = []; pool = SONGS }
  const song = pool[Math.floor(Math.random() * pool.length)]
  recentByGroup[gid] = [song.id, ...recent].slice(0, 5)
  return song
}
// 计时窗口
const ANSWER_MS = 60 * 1000
// 每答对得分
const POINT = 1
// Redis key 前缀（按群隔离），静默记账，预留给后续经济系统
const scoreKey = gid => Store.key('guesssong:rank', gid)

// 归一化答案：去空白、去标点、去"歌名是"等前缀，转小写
function norm (s) {
  return String(s || '')
    .replace(/[\s，。！？、,,.!?"'"'"'《》〈〉\-—_()（）]/g, '')
    .replace(/^(答案是|歌名是|应该是|我猜|答案|歌是)/, '')
    .toLowerCase()
}

// 判断消息是否命中这首歌（歌名/别名，精确匹配为主）
function isAnswer (msg, song) {
  const m = norm(msg)
  if (!m) return false
  const keys = [song.name, ...(song.alias || [])]
  // 完整包含歌曲名即可，避免"我知道了啊"这类误判——要求歌名至少2字且是子串
  return keys.some(k => {
    const nk = norm(k)
    return nk.length >= 2 && m.includes(nk)
  })
}

function endQuiz (gid) {
  const q = quizzes[gid]
  if (q?.timer) clearTimeout(q.timer)
  delete quizzes[gid]
}

// 取本群进行中的题；超时兜底（timer 因重启丢失时）顺手清理
function activeQuiz (gid) {
  const q = quizzes[gid]
  if (!q) return null
  if (Date.now() - q.time > ANSWER_MS) { endQuiz(gid); return null }
  return q
}

// 静默记账：只存 uid -> 分数，不展示昵称/榜单，供未来经济系统接入
async function addPoint (gid, uid) {
  const scores = await Store.getJSON(scoreKey(gid), {})
  scores[uid] = (Number(scores[uid]) || 0) + POINT
  await Store.setJSON(scoreKey(gid), scores)
  return scores[uid]
}

/** 命令类：#猜歌 / #结束猜歌 / #我猜 */
export class guessSong extends plugin {
  constructor () {
    super({
      name: `${PLUGIN}:命令`,
      dsc: '群内猜歌抢答',
      event: 'message.group',
      priority: 800,
      rule: [
        { reg: '^#猜歌$', fnc: 'start' },
        { reg: '^#结束猜歌$', fnc: 'skip' },
        { reg: /^[#＃]我猜[\s]*[\s\S]*$/, fnc: 'answer', log: false }
      ]
    })
  }

  async start () {
    const gid = String(this.e.group_id)
    if (activeQuiz(gid)) {
      await this.e.reply('本群猜歌正在进行中，请#结束猜歌后再发起')
      return true
    }
    // 抽一首
    const song = pickSong(gid)
    const starter = String(this.e.sender.user_id)
    const q = { song, starter, time: Date.now(), timer: null }
    quizzes[gid] = q

    const msg = [
      '【猜歌抢答】',
      `听歌曲猜歌名（${song.year}年）：`,
      '',
      song.lyric,
      '',
      '用 #我猜 歌名 抢答，60 秒后公布答案'
    ].join('\n')
    await this.e.reply(msg)

    const clip = await makeSongClip(song.neteaseId, song.clipStart ?? 30, song.clipDur ?? 15)
    if (clip) {
      try { await this.e.reply(segment.record(clip)) } catch (err) {
        if (globalThis.logger?.error) globalThis.logger.error(`${PLUGIN}: 音频发送失败 ${err.message}`)
      }
    }

    // 倒计时结束公布答案
    q.timer = setTimeout(async () => {
      if (quizzes[gid] !== q) return
      endQuiz(gid)
      try {
        await this.e.reply([
          '【时间到】',
          `答案是《${song.name}》 - ${song.singer}`,
          '发 #猜歌 继续下一题'
        ].join('\n'))
      } catch {}
    }, ANSWER_MS)

    return true
  }

  async skip () {
    const gid = String(this.e.group_id)
    const q = activeQuiz(gid)
    if (!q) { await this.e.reply('当前没有进行中的猜歌题目'); return true }
    const uid = String(this.e.sender.user_id)
    const manager = this.e.isMaster || this.e.isOwner || this.e.isAdmin
    if (uid !== q.starter && !manager) {
      await this.e.reply('只有发起人或管理员可以结束')
      return true
    }
    endQuiz(gid)
    await this.e.reply(`已跳过，答案是《${q.song.name}》 - ${q.song.singer}`)
    return true
  }

  // 本群有猜歌对局才消费 #我猜；否则返回 false 放行，不回复任何开局提示
  async answer (e) {
    const gid = String(e.group_id)
    const q = activeQuiz(gid)
    if (!q) return false

    const text = String(e.msg || '').replace(/^[#＃]我猜[\s]*/, '').trim()
    if (!text) {
      await e.reply('用法：#我猜 歌名，例如 #我猜晴天')
      return true
    }
    if (!isAnswer(text, q.song)) {
      await e.reply('不对不对，再想想～ 用 #我猜 歌名 抢答')
      return true
    }

    const uid = String(e.sender?.user_id || e.user_id)
    endQuiz(gid)
    await addPoint(gid, uid)
    await e.reply([
      '答对了！',
      `猜中《${q.song.name}》 - ${q.song.singer}`,
      '发 #猜歌 继续'
    ])
    return true
  }
}
