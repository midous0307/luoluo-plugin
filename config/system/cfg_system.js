/*
 * 配置清单。config/config.js 里的每一项都从这里来。
 * 生成器会照着这份清单写文件，改配置请改 config/config.js。
 */

const toNum = (n, def, min, max) => {
  const v = Number(n)
  return Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : def
}

const clock = (s, def) => (/^(\d{1,2}):(\d{1,2})$/.test(String(s)) ? s : def)

// cron 写成 5 段或 6 段都行，段数不对就回退默认
const cronText = (s, def) => {
  const v = String(s || '').trim()
  const parts = v.split(/\s+/)
  return parts.length === 5 || parts.length === 6 ? v : def
}

export const cfgSchema = {
  basic: {
    title: '基本设置',
    cfg: {
      bothujiao: {
        title: '只理自己人',
        key: '只理自己人',
        desc: '打开后，群里只有提到机器人别名、@机器人或者私聊才会回复；别名取 Yunzai 的 botAlias',
        def: false
      },
      voiceRate: {
        title: '发语音的概率',
        key: '语音概率',
        desc: '新用户第一次说早安时发语音的几率，0 到 1 之间；填 0 就一律不发',
        def: 0.34,
        input: (n) => toNum(n, 0.34, 0, 1)
      },
      timezone: {
        title: '时区',
        key: '时区',
        desc: '默认 8 也就是北京时间，服务器在国外也不影响判断时间',
        def: 8,
        input: (n) => toNum(n, 8, -12, 14)
      }
    }
  },
  crazy: {
    title: '疯四推送设置',
    cfg: {
      crazyPush: {
        title: '定时推送总开关',
        key: '定时推送',
        desc: '主人开的总闸，关了以后任何群都收不到定时推送',
        def: false
      },
      crazyCron: {
        title: '推送时间',
        key: '推送时间',
        desc: 'node-schedule 的 cron 表达式，5 段或 6 段。比如 0 0 10 * * 4 是每周四 10:00',
        def: '0 0 10 * * 4',
        type: 'str',
        input: (s) => cronText(s, '0 0 10 * * 4')
      },
      crazyGroups: {
        title: '推送群名单',
        key: '推送群',
        desc: '群主或管理员发 #开启疯四推送 会自动把群号写到这里，发 #关闭疯四推送 自动移出；一般不用手动改',
        def: []
      }
    }
  },
  spire: {
    title: '杀戮尖塔设置',
    cfg: {
      spireOfficialOnly: {
        title: '仅限官方机器人',
        key: '尖塔仅限官方机器人',
        desc: '打开后 OneBot/ICQQ 等协议端无法进行尖塔游戏，只有带按钮的 QQ 官方机器人能玩；本地测试可临时关掉',
        def: true
      },
      spireRecallOld: {
        title: '撤回上一张画面',
        key: '尖塔撤回旧画面',
        desc: '每次操作后撤回上一条游戏画面，减少刷屏。官方只允许撤回 2 分钟内的消息，过期就留着',
        def: true
      },
      spireOfficialMode: {
        title: '官方机器人模式',
        key: '尖塔官方模式',
        desc: 'raw=图片+按钮，legacy=图片+文字，auto=自动判断。默认 auto',
        def: 'auto',
        type: 'str',
        input: (s) => ['raw', 'legacy', 'auto'].includes(String(s)) ? String(s) : 'auto'
      }
    }
  },
  system: {
    title: '运行设置',
    cfg: {
      renderScale: {
        title: '帮助图缩放',
        key: '帮助图缩放',
        desc: '100 是原大小，调大调小看自己习惯',
        def: 100,
        input: (n) => toNum(n, 100, 50, 200)
      },
      zaoRankReset: {
        title: '早安排名清空时间',
        key: '早安排名清空',
        desc: '每天几点清空起床排名，写成「时:分」',
        def: '5:59',
        type: 'str',
        input: (s) => clock(s, '5:59')
      },
      wanRankReset: {
        title: '晚安排名清空时间',
        key: '晚安排名清空',
        desc: '每天几点清空睡觉排名，写成「时:分」',
        def: '17:59',
        type: 'str',
        input: (s) => clock(s, '17:59')
      }
    }
  }
}
