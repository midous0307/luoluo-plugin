/*
 * 落落插件的默认配置。
 * 第一次启动会自动把它复制到 config/config.js，以后改 config/config.js 就行。
 */

/** 基本设置 **/

// 打开后，群里只有提到机器人别名、@机器人或者私聊才会回复；别名取 Yunzai 的 botAlias
export const bothujiao = false

// 新用户第一次说早安时发语音的几率，填 0 就一律不发
export const voiceRate = 0.34

// 默认按北京时间算，服务器在国外也不用改
export const timezone = 8

/** 疯四推送设置 **/

// 主人开的总闸，关了以后任何群都收不到定时推送
export const crazyPush = false

// 推送时间，node-schedule 的 cron，0 0 10 * * 4 是每周四 10:00
export const crazyCron = '0 0 10 * * 4'

// 推送群名单：群主或管理员发命令开启时自动写入，关闭时自动移出，一般不用手动改
export const crazyGroups = []

/** 运行设置 **/

// 帮助图缩放，100 是原大小
export const renderScale = 100

// 每天清空起床排名的时间
export const zaoRankReset = '5:59'

// 每天清空睡觉排名的时间
export const wanRankReset = '17:59'
