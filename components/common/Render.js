import Cfg from '../Cfg.js'
import Version from '../Version.js'
import { layoutUrl, tplUrl } from '../Paths.js'

export default async function (path, params, cfg) {
  let { e } = cfg
  if (!e.runtime) {
    console.log('未找到e.runtime，请升级至最新版Yunzai')
  }
  return e.runtime.render('luoluo-plugin', path, params, {
    retType: cfg.retBase64 ? 'base64' : (cfg.retMsgId ? 'msgId' : 'default'),
    beforeRender ({ data }) {
      let resPath = data.pluResPath
      const layoutPath = layoutUrl()
      // HTML 以原文注入时，art-template 不会二次解析里面的 {{_res_path}}，
      // 导致图片路径原样输出而破图。这里在渲染前替换为真实相对路径。
      const html = typeof data.html === 'string'
        ? data.html.replaceAll('{{_res_path}}', resPath)
        : data.html
      return {
        ...data,
        html,
        _res_path: resPath,
        _layout_path: layoutPath,
        _tpl_path: tplUrl(),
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
