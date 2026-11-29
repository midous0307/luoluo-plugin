import { Version } from '../index.js'
import Cfg from '../Cfg.js'

export default async function (path, params, cfg) {
  let { e } = cfg
  if (!e.runtime) {
    console.log('未找到e.runtime，请升级至最新版Yunzai')
  }
  return e.runtime.render('luoluo-plugin', path, params, {
    retType: cfg.retBase64 ? 'base64' : (cfg.retMsgId ? 'msgId' : 'default'),
    beforeRender ({ data }) {
      let resPath = data.pluResPath
      const layoutPath = process.cwd() + '/plugins/luoluo-plugin/resources/common/layout/'
      // 尖塔画面把 HTML 作为 {{@html}} 原文注入，art-template 不会对注入内容里的
      // {{_res_path}} 做二次解析，导致游戏内图片路径原样输出而全部破图。
      // 这里在渲染前把占位符换成真实相对路径。
      const html = typeof data.html === 'string'
        ? data.html.replaceAll('{{_res_path}}', resPath)
        : data.html
      return {
        ...data,
        html,
        _res_path: resPath,
        _layout_path: layoutPath,
        _tpl_path: process.cwd() + '/plugins/luoluo-plugin/resources/common/tpl/',
        defaultLayout: layoutPath + 'default.html',
        elemLayout: layoutPath + 'elem.html',
        sys: {
          scale: Cfg.scale(cfg.scale || 1),
          copyright: `Created By Yunzai-Bot<span class="version">${Version.yunzai}</span> & luoluo-plugin<span class="version">${Version.version}</span>`
        }
      }
    }
  })
}