import fs from 'node:fs'
import { exec, execSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import plugin from '../../../lib/plugins/plugin.js'
import makemsg from '../../../lib/common/common.js'

const PLUGIN = '落落插件'

// 更新期间挡住重复请求，免得两个 git pull 抢 index.lock
let updating = false

// 插件根目录，从 apps/update.js 往上退一级
const pluginPath = fileURLToPath(new URL('../', import.meta.url)).replace(/[\\/]$/, '')

// 仓库地址交给 package.json，等确认上传后改那一份就行
const repoUrl = () => {
  try {
    const pkg = JSON.parse(fs.readFileSync(`${pluginPath}/package.json`, 'utf8'))
    return pkg.repository?.url || ''
  } catch {
    return ''
  }
}

function checkAuth (e) {
  if (!e.isMaster) {
    e.reply('只有主人才能执行更新操作哦')
    return false
  }
  return true
}

function isGitRepo () {
  return fs.existsSync(`${pluginPath}/.git`)
}

function replyError (e, error, what) {
  logger.error(`${PLUGIN}:${what}失败：${error?.stack || error}`)
  e.reply(`${what}失败：${error?.message || error}\n详细原因请看控制台`)
}

// 更新完拉起新进程，优先用 TRSS 自带的 restart
async function restartBot () {
  if (globalThis.Bot?.restart) {
    await Bot.restart()
    return
  }
  const cmd = process.argv[1]?.includes('pm2') ? 'npm run restart' : 'npm run start'
  exec(cmd, (error, stdout) => {
    if (error) {
      logger.error(`${PLUGIN}:自动重启失败：${error.stack}`)
      return
    }
    if (stdout) process.exit()
  })
}

export class update extends plugin {
  constructor () {
    super({
      name: '落落插件:更新',
      dsc: '插件更新',
      event: 'message',
      priority: 800,
      rule: [
        { reg: '^#落落(强制)?更新$', fnc: 'updatePlugin' },
        { reg: '^#落落更新日志$', fnc: 'updateLog' }
      ]
    })
  }

  /** #落落更新 / #落落强制更新 */
  async updatePlugin (e) {
    if (!checkAuth(e)) return true
    if (updating) {
      e.reply('正在更新中，请等这轮结束再试')
      return true
    }

    if (!isGitRepo()) {
      e.reply([
        '当前插件目录不是 Git 仓库，没法用命令更新。',
        '\n请先把插件以 git clone 的方式装到 plugins/luoluo-plugin：',
        `\n${repoUrl() || '（仓库地址待填写）'}`,
        '\n注意：clone 前请把现有的 config/config.js 备份好。'
      ])
      return true
    }

    const force = e.msg.includes('强制')
    const command = force ? 'git checkout . && git pull' : 'git pull'
    updating = true
    e.reply(force ? '正在强制更新，会丢弃本地改动，请稍等...' : '正在更新，请稍等...')

    exec(command, { cwd: pluginPath, windowsHide: true }, (error, stdout) => {
      updating = false
      if (error) {
        replyError(e, error, '更新')
        return
      }
      if (/(Already up[ -]to[ -]date|已经是最新的)/.test(stdout)) {
        e.reply('已经是最新版本啦~')
        return
      }
      e.reply('更新成功，正在重启以应用新版本...')
      setTimeout(() => {
        restartBot().catch(err => {
          logger.error(`${PLUGIN}:自动重启失败：${err?.stack || err}`)
          e.reply('自动重启失败，请手动重启 Yunzai 以应用更新')
        })
      }, 1000)
    })
    return true
  }

  /** #落落更新日志 */
  async updateLog (e) {
    if (!checkAuth(e)) return true

    if (!isGitRepo()) {
      e.reply('当前插件目录不是 Git 仓库，没有更新日志可看')
      return true
    }

    let log
    try {
      log = execSync(
        'git log -20 --oneline --pretty=format:"%h||[%cd] %s" --date=format:"%F %T"',
        { cwd: pluginPath, encoding: 'utf-8', windowsHide: true }
      )
    } catch (err) {
      replyError(e, err, '读取更新日志')
      return true
    }
    if (!log || !log.trim()) {
      e.reply('暂时没有更新记录')
      return true
    }

    const lines = log.split('\n').map(l => l.split('||')[1]).filter(Boolean)
    const tail = `\n完整仓库：${repoUrl()}`
    const msg = await makemsg.makeForwardMsg(e, [...lines, tail], `${PLUGIN}更新日志`)
    e.reply(msg)
    return true
  }
}
