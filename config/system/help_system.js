/*
 * 帮助面板的系统配置，别直接改这里。
 * 想换标题、配色或者命令列表，复制一份 config/help_default.js 改成 config/help.js。
 */

export const helpCfg = {
  title: '【落落】帮助',
  subTitle: 'Yunzai-Bot & luoluo-plugin',
  columnCount: 3,
  colWidth: 265,
  theme: 'all',
  themeExclude: ['default'],
  style: {
    fontColor: '#ceb78b',
    descColor: '#eee',
    contBgColor: 'rgba(6, 21, 31, .5)',
    contBgBlur: 3,
    headerBgColor: 'rgba(6, 21, 31, .4)',
    rowBgColor1: 'rgba(6, 21, 31, .2)',
    rowBgColor2: 'rgba(6, 21, 31, .35)'
  }
}

export const helpList = [{
  group: '落落插件命令',
  list: [{
    icon: 61,
    title: '早安 / 早上好',
    desc: '6-10点问候并计算睡眠时长，其他时间有特别回复'
  }, {
    icon: 62,
    title: '晚安 / 睡觉了',
    desc: '18点至次日6点记录睡觉时间，每天限一次'
  }, {
    icon: 63,
    title: '我是第几个睡觉的？',
    desc: '查询今天的睡觉排名'
  }, {
    icon: 64,
    title: '我是第几个起床的？',
    desc: '查询今天的起床排名'
  }, {
    icon: 65,
    title: '#疯狂星期四',
    desc: '随机来一条又新又骚的疯四文案'
  }, {
    icon: 66,
    title: '#开启 / #关闭疯四推送',
    desc: '群主或管理员设置本群定时推送，默认关闭'
  }, {
    icon: 67,
    title: '#疯四推送状态',
    desc: '查看总开关、白名单和本群推送状态'
  }, {
    icon: 68,
    title: '#历史上的今天',
    desc: '看看今天发生过什么事'
  }, {
    icon: 69,
    title: '#今日新闻',
    desc: '每天 60 秒读懂世界，发一张新闻长图'
  }, {
    icon: 70,
    title: '#讲个笑话',
    desc: '随机来一条笑话，@你一起笑'
  }, {
    icon: 71,
    title: '#21点 / #叫牌 / #停牌',
    desc: '群里开一局21点，轮流叫牌比大小'
  }, {
    icon: 72,
    title: '#落落更新 / #落落更新日志',
    desc: '主人专用，从 GitHub 拉取更新并查看更新记录'
  }, {
    icon: 73,
    title: '#落落帮助 / #落落版本',
    desc: '查看帮助面板与版本更新记录'
  }, {
    icon: 74,
    title: '#尖塔单人 / #尖塔组队',
    desc: '杀戮尖塔爬塔游戏，支持单人和多人，官方机器人可点按钮'
  }, {
    icon: 75,
    title: '#尖塔帮助',
    desc: '查看杀戮尖塔的全部玩法命令'
  }]
}, {
  group: '管理命令，仅管理员可用',
  auth: 'master',
  list: []
}]

export const isSys = true
