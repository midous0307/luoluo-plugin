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
    icon: 73,
    title: '#落落帮助',
    desc: '查看帮助面板'
  },{
    icon: 65,
    title: '#疯狂星期四',
    desc: '随机来一条疯狂星期四文案'
  }, {
    icon: 66,
    title: '#开启 / #关闭疯四推送',
    desc: '群主或管理员设置本群定时推送，默认关闭'
  }, {
    icon: 67,
    title: '#疯四推送状态',
    desc: '查看总开关、白名单和本群推送状态，仅管理员可用'
  }, {
    icon: 68,
    title: '#历史上的今天',
    desc: '看看今天发生过什么事'
  }, {
    icon: 69,
    title: '#今日新闻',
    desc: '每天 60 秒读懂世界'
  }, {
    icon: 70,
    title: '#讲个笑话',
    desc: '随机来一条笑话，@你一起笑'
  }, {
    icon: 71,
    title: '#21点 / #叫牌 / #停牌',
    desc: '开一局21点，轮流叫牌比大小'
  }, {
    icon: 79,
    title: '#猜歌 / #我猜 歌名',
    desc: '听歌猜歌名抢答，#结束猜歌 可结束当前题'
  }, {
    icon: 80,
    title: '#今日doro结局 / #doro结局',
    desc: '今日固定结局，#doro结局 每人每天限抽一次'
  }]
},{
  group: '价格查询',
  list: [{
    icon: 76,
    title: '#今日油价 省份',
    desc: '需带省份，查92/95/98号汽油和0号柴油，例：#今日油价 浙江'
  }, {
    icon: 77,
    title: '#今日气价',
    desc: '查各省车用LNG加注价格'
  }, {
    icon: 78,
    title: '#今日金价',
    desc: '查24K金每克与每盎司的人民币报价'
  }]
},{
  group: 'Coser 图片',
  list: [{
    icon: 81,
    title: '#原神cos',
    desc: '支持热门/最新/日榜/周榜/月榜与 xN 数量'
  }, {
    icon: 82,
    title: '#星铁cos',
    desc: '支持热门/最新/日榜/周榜/月榜与 xN 数量'
  }, {
    icon: 82,
    title: '#鸣潮cos',
    desc: '支持热门/最新/日榜/周榜/月榜与 xN 数量'
  }]
},{
  group: '早安晚安',
  list: [{
    icon: 61,
    title: '早安 / 早上好',
    desc: '早安问候'
  }, {
    icon: 62,
    title: '晚安 / 睡觉了',
    desc: '晚安问候'
  }, {
    icon: 63,
    title: '我是第几个睡觉的？',
    desc: '查询今天的睡觉排名'
  }, {
    icon: 64,
    title: '我是第几个起床的？',
    desc: '查询今天的起床排名'
  }]
},{
  group: '管理命令，仅管理员可用',
  auth: 'master',
  list: [{
    icon: 72,
    title: '#落落更新 / #落落更新日志',
    desc: '管理员专用，拉取更新并查看更新记录'
  }, {
    icon: 73,
    title: '#落落版本',
    desc: '查看版本更新记录'
  }]
}]

export const isSys = true
