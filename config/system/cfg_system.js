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
      guessAudioFallback: {
        title: '猜歌第三方音源兜底',
        key: '猜歌第三方音源',
        desc: '网易云官方直链无版权时，是否允许用第三方 Meting 兼容音源解析完整音频；关掉则只用官方直链',
        def: true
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
    title: '疯狂星期四推送设置',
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
        desc: '群主或管理员发 #开启疯狂星期四推送 会自动把群号写到这里，发 #关闭疯狂星期四推送 自动移出；一般不用手动改',
        def: []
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
