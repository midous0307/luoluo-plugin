import fs from 'node:fs'
import plugin from '../../../lib/plugins/plugin.js'
import moment from 'moment'
import schedule from 'node-schedule'
import yunzaiCfg from '../../../lib/config/config.js'
import { Cfg } from '../components/index.js'

const PLUGIN = '落落插件'
const _path = process.cwd()
const voicePath = `${_path}/plugins/luoluo-plugin/resources/goodnight.mp3`

// 配置启动时读一次，改完记得重启机器人。默认值只在 config/system/cfg_system.js 里写一份
const cfgSchema = Cfg.getCfgSchema()
const defVal = (group, key) => cfgSchema[group].cfg[key].def

const bothujiao = !!Cfg.get('bothujiao')
const voiceRateRaw = Number(Cfg.get('voiceRate'))
const voiceRate = Number.isFinite(voiceRateRaw) ? Math.min(1, Math.max(0, voiceRateRaw)) : defVal('basic', 'voiceRate')
const tzRaw = Number(Cfg.get('timezone'))
const tz = Number.isFinite(tzRaw) ? tzRaw : defVal('basic', 'timezone')

// 这些文案是按说话时间挑的，跟命令触发没关系，就放在代码里，改完重启即可
const words = {
  // 晚安开场：晚安回复的前半句，后半句程序会自己接上
  msgwa: ['晚安啦，祝你好梦，', '晚安伙伴，', '晚安，'],
  // 早起打招呼：从没说过晚安的人，6 到 10 点第一次说早安时用
  msgza: ['早安啦，今天又是元气满满的一天哟~', '早安，今天也要开心哟~'],
  // 太早了：0 到 6 点说早安时的回复
  taizaole: ['太早了，再睡会儿吧', '没到6点呢，起床也要卷？'],
  // 十点到十五点：这个点才说早安，就别装早起了吧
  shidaoshiwu: ['太阳都晒屁股啦，你才起床？你真懒!', '起床起得也太晚了吧！'],
  // 十五点到二十四点：这个点还说早安，多半是时差没倒过来
  shiwudaoershisi: ['这个时间点就别早安了吧', '就当我听错了吧，你过得不是中国时间吧？'],
  // 八点到十二点：这个点才说晚安，怕不是通宵了
  badaoshisan: ['你不会通宵了吧，注意身体呀！', '这时候才睡觉吗？昨天晚上干嘛去了？'],
  // 十二点到十四点：中午说晚安，当成午安处理
  shierdaoshisi: ['你是要睡午觉么，午安啦', '这时候是中午呀，你要睡觉吗，午安啦'],
  // 十四点到十八点：天还亮着呢，这就睡了？
  shisidaoshiba: ['这也睡得太早了，天色还早呢', '哎~睡觉也这么卷么？']
}

// key 前面挂个自己的前缀，免得跟别的插件串台
const KEY_ZA_NUM = 'luoluo:zaoan_num'
const KEY_WA_NUM = 'luoluo:wanan_num'
const KEY_ZAO = 'luoluo:zaodata_'
const KEY_WAN = 'luoluo:wandata_'

if (!(await redis.get(KEY_ZA_NUM))) {
  await redis.set(KEY_ZA_NUM, '0')
  logger.info(`${PLUGIN}:早安排行重置`)
}
if (!(await redis.get(KEY_WA_NUM))) {
  await redis.set(KEY_WA_NUM, '0')
  logger.info(`${PLUGIN}:晚安排行重置`)
}

// 清空排名的时间也交给配置，格式按「时:分」来；解析不了就用清单里的默认值
function parseClock (text, fallback) {
  const m = /^(\d{1,2}):(\d{1,2})$/.exec(String(text || ''))
  if (!m) return fallback || { h: 0, m: 0 }
  return {
    h: Math.min(23, Math.max(0, Number(m[1]))),
    m: Math.min(59, Math.max(0, Number(m[2])))
  }
}

const zaoReset = parseClock(Cfg.get('zaoRankReset'), parseClock(defVal('system', 'zaoRankReset')))
const wanReset = parseClock(Cfg.get('wanRankReset'), parseClock(defVal('system', 'wanRankReset')))

schedule.scheduleJob(`0 ${zaoReset.m} ${zaoReset.h} * * ?`, () => {
  redis.set(KEY_ZA_NUM, '0')
  logger.info(`${PLUGIN}:早安排名已清空`)
})
schedule.scheduleJob(`0 ${wanReset.m} ${wanReset.h} * * ?`, () => {
  redis.set(KEY_WA_NUM, '0')
  logger.info(`${PLUGIN}:晚安排名已清空`)
})

// 机器人名字从 Yunzai 自己的配置取
const getBotName = (e) => {
  const groupCfg = yunzaiCfg.getGroup(e?.self_id || '', e?.group_id || '')
  const alias = groupCfg?.botAlias
  const list = Array.isArray(alias) ? alias : alias ? [alias] : []
  return String(list.find(n => n) || '')
}

// 群里喊机器人的方式不止一种：@、带别名前缀、正文里提到别名都算
const hasAliasInMsg = (e) => {
  if (e?.hasAlias) return true
  const groupCfg = yunzaiCfg.getGroup(e?.self_id || '', e?.group_id || '')
  const alias = groupCfg?.botAlias
  const list = Array.isArray(alias) ? alias : alias ? [alias] : []
  const msg = String(e?.msg || '').replace(/\s/g, '')
  return list.some(name => !!name && msg.includes(String(name)))
}

// 别名前缀由 Yunzai 加载器统一剥掉，正则这边只管 @ 后面的正文
const cmdPrefix = `(\\[CQ:at,qq=\\d+\\])?\\s*`
const regZao = `^${cmdPrefix}(早安|早上好|早上好呀|早上好吖)$`
const regWan = `^${cmdPrefix}(晚安|晚安啦|睡觉了|睡觉去了)$`
const regWanRank = `^${cmdPrefix}我是?第几个?(睡觉|晚安)的?(？)?$`
const regZaoRank = `^${cmdPrefix}我是?第几个?(起床|早安)的?(？)?$`

// 文案雨露均沾，每条机会一样
const pick = (list) => (Array.isArray(list) && list.length ? list[Math.floor(Math.random() * list.length)] : '')

// redis 里没数据时 JSON.parse 会报错，这里兜一下
async function getJSON (key) {
  try {
    const text = await redis.get(key)
    return text ? JSON.parse(text) : null
  } catch (e) {
    return null
  }
}

// 把 08:05:00 收拾成 8点5分
const fmtTime = (ts) => moment(ts).utcOffset(tz).format('HH点mm分ss秒')
  .replace(/^0/, '')
  .replace(/点0/g, '点')
  .replace(/00秒$/, '')

// 时长直接按毫秒算，别再拿时区凑字符串了
function fmtDuration (ms) {
  const total = Math.max(0, Math.floor(ms / 1000))
  const h = Math.floor(total / 3600)
  const m = Math.floor((total % 3600) / 60)
  const s = total % 60
  let text = ''
  if (h) text += `${h}小时`
  if (m) text += `${m}分钟`
  if (s) text += `${s}秒`
  return text || '0秒'
}

// 开了「只理自己人」才走这里：私聊、@机器人、喊了别名，都算找得到我们
// 别名前缀 core 剥完后会在 e.hasAlias 上打标记，正文里提到别名也认
function canTrigger (e) {
  if (!bothujiao) return true
  if (!e.isGroup || e.isPrivate) return true
  if (e.atme || e.isAt || e.hasAlias) return true
  const botUin = e.bot?.uin ?? e.bot?.qq ?? ''
  if (botUin && e.at && String(e.at) === String(botUin)) return true
  return hasAliasInMsg(e)
}

// 语音文件不在、或者 Yunzai 版本没带 segment，就老老实实发文字
function canVoice () {
  return Math.random() < voiceRate && fs.existsSync(voicePath) && typeof segment !== 'undefined' && !!segment.record
}

// 缓存留到下一次 6 点 / 18 点就够了
function cacheTTL (hour, minute, targetHour) {
  const hours = hour >= targetHour ? 24 - hour + targetHour - 1 : targetHour - hour - 1
  const minutes = 60 - minute - 1
  return Math.max(60, Math.floor(hours * 3600 + minutes * 60))
}

export class zaowan extends plugin {
  constructor () {
    super({
      name: '落落插件:睡眠时间',
      dsc: '记录睡眠时间',
      event: 'message',
      priority: 10000,
      rule: [
        { reg: regZao, fnc: 'zaoan' },
        { reg: regWan, fnc: 'wanan' },
        { reg: regWanRank, fnc: 'shuijiao_ph' },
        { reg: regZaoRank, fnc: 'qichuang_ph' }
      ]
    })
  }

  async wanan (e) {
    if (!canTrigger(e)) return false

    const now = Date.now()
    const hour = moment(now).utcOffset(tz).hour()
    const minute = moment(now).utcOffset(tz).minute()

    // 大白天的晚安只当玩笑接一句，不记睡眠
    if (hour >= 8 && hour < 12) {
      e.reply(`都${hour}点了，${pick(words.badaoshisan)}`)
      return true
    }
    if (hour >= 12 && hour < 14) {
      e.reply(`现在是${hour}点，${pick(words.shierdaoshisi)}`)
      return true
    }
    if (hour >= 14 && hour < 18) {
      e.reply(`现在是${hour}点，${pick(words.shisidaoshiba)}`)
      return true
    }

    // 发过一次就不让再刷排名了
    const old = await getJSON(KEY_WAN + e.user_id)
    if (old && Number.isFinite(old.date)) {
      e.reply(`你${fmtTime(old.date)}的时候，都发过晚安了，竟然还不睡觉?`)
      return true
    }

    await redis.INCR(KEY_WA_NUM)
    const waNum = await redis.get(KEY_WA_NUM)

    e.reply(`${pick(words.msgwa)}现在是${fmtTime(now)}，起床的时候记得叫${getBotName(e)}哟~`
      + `\n你是第${waNum}个睡觉的٩(๑>◡<๑)۶ `, true)

    await redis.set(KEY_WAN + e.user_id, JSON.stringify({
      wa_num: waNum,
      date: now
    }), { EX: cacheTTL(hour, minute, 18) })

    return true
  }

  async zaoan (e) {
    if (!canTrigger(e)) return false

    const now = Date.now()
    const hour = moment(now).utcOffset(tz).hour()
    const minute = moment(now).utcOffset(tz).minute()

    // 太早或太晚的早安，先怼回去
    if (hour < 6) {
      e.reply(`现在是${hour}点，${pick(words.taizaole)}`)
      return true
    }
    if (hour >= 10 && hour < 15) {
      e.reply(`都${hour}点了，${pick(words.shidaoshiwu)}`)
      return true
    }
    if (hour >= 15) {
      e.reply(`现在是${hour}点，${pick(words.shiwudaoershisi)}`)
      return true
    }

    // 同一天说过早安就不重复计数
    const y1 = await getJSON(KEY_ZAO + e.user_id)
    if (y1 && Number.isFinite(y1.date)) {
      e.reply(`你已经${fmtTime(y1.date)}的时候，发过早安了哟~${getBotName(e)}可是记得很清楚的！多大的人了还赖床？`)
      return true
    }

    await redis.INCR(KEY_ZA_NUM)
    const zaNum = await redis.get(KEY_ZA_NUM)
    const rankText = `你今天是第${zaNum}个起床的(〃'▽'〃)`

    const wandata = await getJSON(KEY_WAN + e.user_id)

    if (!wandata || !Number.isFinite(wandata.date)) {
      // 新面孔：多半发问候语，偶尔丢一条语音
      if (canVoice()) {
        await e.reply(segment.record(`file:///${voicePath}`))
        await e.reply(rankText, true)
      } else {
        e.reply(`${pick(words.msgza)}\n${rankText}`, true)
      }
    } else {
      const diff = now - wandata.date
      const duration = fmtDuration(diff)

      // 睡眠长短各有一句话，超过一天的也不能漏掉
      if (diff <= 600000) {
        e.reply(`呵呵,你真的有在睡觉吗?你的睡眠时间可是只有${duration}哟~\n${rankText}`, true)
      } else if (diff <= 1800000) {
        e.reply(`啊这！就睡这么点时间吗？你的睡眠时间${duration}，${getBotName(e)}提醒你,你的睡眠时间严重不足，多睡一会儿吧！\n${rankText}`, true)
      } else if (diff <= 18000000) {
        e.reply(`早安，你的睡眠时间${duration}，${getBotName(e)}提醒你，学习或者工作固然很重要，但还是要爱护自己身体哟~\n${rankText}`, true)
      } else if (diff < 28800000) {
        e.reply(`早安，你的睡眠时间${duration}，${getBotName(e)}提醒你，你的睡眠时间没有达到8小时，要多注意休息哟~\n${rankText}`, true)
      } else if (diff < 86400000) {
        e.reply(`早安,你的睡眠时间${duration}哟~，${getBotName(e)}就知道你今天会睡得很好(*^▽^*)\n${rankText}`, true)
      } else {
        e.reply(`早安，你的睡眠时间是${duration}...${getBotName(e)}差点以为你失联了，下次记得早点起哟~\n${rankText}`, true)
      }
    }

    await redis.set(KEY_ZAO + e.user_id, JSON.stringify({
      za_num: zaNum,
      date: now
    }), { EX: cacheTTL(hour, minute, 6) })

    return true
  }

  async shuijiao_ph (e) {
    if (!canTrigger(e)) return false
    const sj = await getJSON(KEY_WAN + e.user_id)
    e.reply(sj
      ? `你是第${sj.wa_num}个睡觉的(*^▽^*) `
      : `你没有发过晚安，${getBotName(e)}这里没有你的数据`, true)
    return true
  }

  async qichuang_ph (e) {
    if (!canTrigger(e)) return false
    const qc = await getJSON(KEY_ZAO + e.user_id)
    e.reply(qc
      ? `你是第${qc.za_num}个起床的(≖ᴗ≖)✧`
      : `你没有发过早安，${getBotName(e)}这里没有你的数据`, true)
    return true
  }
}
