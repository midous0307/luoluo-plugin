// 平台适配层：统一处理 OneBot / TRSS 官方机器人差异
// 官方机器人：Markdown + inline keyboard 按钮
// OneBot：图片 + 文字命令
import Cfg from './Cfg.js'

let Platform = {
  // 判断是否官方机器人适配器
  isOfficial (e) {
    if (/^qqbot$/i.test(String(e.adapter_id || ''))) return true
    if (/^(appid:|qg_|qqbot:)/i.test(String(e.user_id || ''))) return true
    const bot = e.bot || e.botInfo || {}
    if (/qqbot/i.test(String(bot.adapter || bot.adapter_id || bot.platform || ''))) return true
    return false
  },

  // 当前协议名，用于提示
  protocolName (e) {
    if (Platform.isOfficial(e)) return 'QQ 官方机器人'
    const bot = e.bot || e.botInfo || {}
    return String(e.adapter_id || bot.adapter || bot.adapter_id || 'OneBot/ICQQ')
  },

  // 是否允许进行尖塔游戏。开关只从 cfg 读，默认由 cfg_system.js 定义
  canPlay (e) {
    if (Cfg.get('spireOfficialOnly') === false) return true
    return Platform.isOfficial(e)
  },

  // 统一取用户 ID（官方 openid 当字符串用）
  getUserId (e) {
    return String(e.user_id || '')
  },

  // 统一取群 ID
  getGroupId (e) {
    return String(e.group_id || 'private')
  },

  // 获取运行模式
  getMode () {
    return Cfg.get('spireOfficialMode', 'auto')
  },

  // 生成通用 HTML 渲染参数
  renderParams (e, html, title) {
    return {
      html,
      e,
      scale: 1,
      title
    }
  },

  // 构造官方 inline keyboard
  // rows: [[{ label, data, style, permission }]]
  buildKeyboard (rows) {
    const kbRows = rows.map(row => ({
      buttons: row.map(btn => ({
        id: btn.id || `btn_${Math.random().toString(36).slice(2, 8)}`,
        render_data: {
          label: String(btn.label).slice(0, 20),
          visited_label: btn.visitedLabel || String(btn.label).slice(0, 20),
          style: btn.style === undefined ? 1 : btn.style
        },
        action: {
          type: 1, // 回调按钮
          data: String(btn.data).slice(0, 100),
          permission: {
            type: btn.permission === undefined ? 2 : btn.permission,
            specify_user_ids: btn.userIds || [],
            specify_role_ids: []
          },
          click_limit: btn.clickLimit || 1,
          enter: true,
          reply: false
        }
      }))
    }))
    return { content: { rows: kbRows } }
  },

  // 生成按钮 data：带 runId + step 防旧按钮
  cmdData (run, cmd) {
    return `#尖塔@${run.runId}@${run.step} ${cmd}`
  },

  // 解析按钮回调命令，校验 runId/step
  parseCallback (msg, run) {
    const m = String(msg).match(/^#尖塔@([^@]+)@(\d+)\s+(.*)$/)
    if (!m) return null
    const [, runId, step, cmd] = m
    if (!run || run.runId !== runId) return null
    if (Number(step) < run.step) return null
    return cmd
  },

  // 格式化 Markdown 正文（官方机器人用）
  formatMarkdown (title, lines) {
    return `### ${title}\n\n${lines.join('\n')}`
  },

  // 转成 TRSS 适配器认识的 segment.button 二维数组。
  // 适配器会把它翻译成官方 keyboard，并把图片和按钮合进同一条 Markdown 消息。
  buildButtons (rows) {
    return rows.map(row => row.map(btn => {
      const item = {
        text: String(btn.label).slice(0, 20),
        callback: String(btn.data).slice(0, 100)
      }
      // 指定人可点的按钮，在 TRSS 里 permission 直接传用户 id
      if (btn.permission === 0 && Array.isArray(btn.userIds) && btn.userIds.length) {
        item.permission = btn.userIds[0]
      }
      return item
    }))
  },

  // 从回复结果里取消息 id，用于撤回旧画面
  extractIds (ret, e) {
    const ids = []
    if (ret && Array.isArray(ret.message_id)) ids.push(...ret.message_id)
    else if (ret && ret.message_id) ids.push(ret.message_id)
    else if (Array.isArray(ret)) {
      for (const item of ret) {
        if (item && item.message_id) ids.push(item.message_id)
      }
    }
    // 适配器的 callback 按钮会把本次发送的消息 id 记在 e._ret_id 上
    if (!ids.length && e && Array.isArray(e._ret_id)) ids.push(...e._ret_id)
    return [...new Set(ids.filter(Boolean))].map(String)
  },

  // 撤回上一张游戏画面。官方限制 2 分钟，过期就自然留在群里
  async recall (e, ids) {
    if (!Platform.isOfficial(e)) return false
    if (Cfg.get('spireRecallOld') === false) return false
    if (!Array.isArray(ids) || !ids.length) return false
    try {
      const group = Bot.pickGroup(e.group_id)
      if (!group || typeof group.recallMsg !== 'function') return false
      // 一次只可能发一条合并消息，但保险起见全撤
      for (const id of ids) {
        try { await group.recallMsg(id) } catch (err) { /* 过期或无权限就忽略 */ }
      }
      return true
    } catch (err) {
      logger.warn(`[落落插件] 尖塔撤回旧画面失败：${err}`)
      return false
    }
  }
}

export default Platform
