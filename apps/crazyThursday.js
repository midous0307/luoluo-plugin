import plugin from '../../../lib/plugins/plugin.js'
import schedule from 'node-schedule'
import { Cfg, bootInfo, bootError } from '#luoluo'
import { getCrazyText } from '#luoluo.models'

const PLUGIN = '落落插件'

// 总开关和时间是主人启动时定的，改完要重启；群名单由群主、管理员在群里随时改
const pushEnabled = !!Cfg.get('crazyPush')
const pushCron = String(Cfg.get('crazyCron') || '')

// 白名单就是开关本身：开了推送，群号就写进 data/config.json
// 群号统一按字符串比，主人手填数字或字符串都能对上
const getPushGroups = () => {
  const groups = Cfg.get('crazyGroups')
  return Array.isArray(groups) ? groups.map(String) : []
}

const savePushGroups = (groups) => {
  Cfg.set('crazyGroups', [ ...new Set(groups.map(String)) ])
}

// 到点后给名单里的群各现拉一条文案发过去
async function pushCrazy () {
  if (!pushEnabled) return

  const groups = getPushGroups()
  if (!groups.length) return

  const bot = globalThis.Bot
  if (!bot || !bot.pickGroup) {
    logger.error(`${PLUGIN}:定时推送找不到 Bot，跳过`)
    return
  }

  for (const gid of groups) {
    try {
      const text = await getCrazyText()
      const group = await bot.pickGroup(gid)
      if (!group || !group.sendMsg) continue
      await group.sendMsg(text)
      logger.info(`${PLUGIN}:已向群${gid}推送疯四文案`)
    } catch (e) {
      logger.error(`${PLUGIN}:群${gid}推送失败：${e}`)
    }
  }
}

// 配置启动时读一次；提示统一交给启动日志，由 index.js 集中打印
try {
  if (pushCron) {
    const job = schedule.scheduleJob(pushCron, pushCrazy)
    if (job) {
      bootInfo(`疯四定时推送已加载：${pushCron}（总开关：${pushEnabled ? '开' : '关'}，推送群：${getPushGroups().length} 个）`)
    } else {
      bootError(`疯四推送时间 ${pushCron} 不是合法的 cron，定时任务错误`)
    }
  }
} catch (e) {
  bootError(`疯四推送时间 ${pushCron} 解析失败：${e}`)
}

export class crazyThursday extends plugin {
  constructor () {
    super({
      name: '落落插件:疯狂星期四',
      dsc: '疯狂星期四',
      event: 'message',
      priority: 800,
      rule: [
        { reg: '^#*(疯狂)*星期四$', fnc: 'crazyThursday' },
        { reg: '^#?(开启|关闭)疯四推送$', fnc: 'setCrazyPush' },
        { reg: '^#?疯四推送状态$', fnc: 'crazyPushStatus' }
      ]
    })
  }

  async crazyThursday (e) {
    const text = await getCrazyText()
    await e.reply(text, true)
    return true
  }

  // 主人没开总开关时，这群命令就当没看见：不判断、不改名单、不回话
  // 开了总开关后，群主或管理员才能改本群状态，配置即刻生效
  async setCrazyPush (e) {
    if (!pushEnabled) return false
    if (!e.isGroup) return false
    if (!e.isAdmin && !e.isOwner) {
      await e.reply('只有群主或管理员才能设置疯四推送哦', true)
      return true
    }

    const gid = String(e.group_id)
    const groups = getPushGroups()
    const on = /开启/.test(e.msg)
    const has = groups.includes(gid)

    if (on && has) {
      await e.reply('疯四定时推送已经开启', true)
      return true
    }
    if (!on && !has) {
      await e.reply('疯四定时推送已经关闭', true)
      return true
    }

    savePushGroups(on ? [ ...groups, gid ] : groups.filter(g => g !== gid))
    await e.reply(on ? '疯四定时推送已开启' : '疯四定时推送已关闭', true)
    return true
  }

  async crazyPushStatus (e) {
    if (!e.isGroup) return false
    const groups = getPushGroups()
    const on = groups.includes(String(e.group_id))
    await e.reply([
      `定时推送总开关：${pushEnabled ? '开' : '关'}`,
      `推送时间：${pushCron}`,
      `本群推送：${on ? '开' : '关'}`,
      `当前推送群数：${groups.length}`
    ].join('\n'), true)
    return true
  }
}
