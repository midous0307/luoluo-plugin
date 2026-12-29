import fs from 'node:fs'
import path from 'node:path'
import lodash from 'lodash'
import { Data, Paths } from '#luoluo'

const themeDir = Paths.resPath('help', 'theme')

let HelpTheme = {
  async getThemeCfg (theme, exclude) {
    const names = fs.readdirSync(themeDir).filter(dir =>
      fs.existsSync(path.join(themeDir, dir, 'main.png'))
    )
    let candidates = theme === 'all' ? names : lodash.intersection(theme || [], names)
    if (Array.isArray(exclude)) candidates = lodash.difference(candidates, exclude)
    if (!candidates.length) candidates = ['default']
    const name = lodash.sample(candidates)
    const resPath = '{{_res_path}}/help/theme/'
    return {
      main: `${resPath}${name}/main.png`,
      bg: fs.existsSync(path.join(themeDir, name, 'bg.jpg'))
        ? `${resPath}${name}/bg.jpg`
        : `${resPath}default/bg.jpg`,
      style: (await Data.importModule(`help/theme/${name}/config.js`, 'res')).style || {}
    }
  },

  async getThemeData (cfg) {
    const colCount = Math.min(5, Math.max(parseInt(cfg?.colCount) || 3, 2))
    const colWidth = Math.min(500, Math.max(100, parseInt(cfg?.colWidth) || 265))
    const width = Math.min(2500, Math.max(800, colCount * colWidth + 30))
    const theme = await HelpTheme.getThemeCfg(cfg.theme, cfg.themeExclude)
    const themeStyle = theme.style || {}
    const ret = [`
    body{background-image:url(${theme.bg});width:${width}px;}
    .container{background-image:url(${theme.main});width:${width}px;}
    .help-table .td,.help-table .th{width:${100 / colCount}%}
    `]
    const css = (sel, prop, key, def, fn) => {
      let val = Data.def(themeStyle[key], cfg[key], def)
      if (fn) val = fn(val)
      ret.push(`${sel}{${prop}:${val}}`)
    }
    css('.help-title,.help-group', 'color', 'fontColor', '#ceb78b')
    css('.help-title,.help-group', 'text-shadow', 'fontShadow', 'none')
    css('.help-desc', 'color', 'descColor', '#eee')
    css('.cont-box', 'background', 'contBgColor', 'rgba(43, 52, 61, 0.8)')
    css('.cont-box', 'backdrop-filter', 'contBgBlur', 3, (n) => cfg.bgBlur === false ? 'none' : `blur(${n}px)`)
    css('.help-group', 'background', 'headerBgColor', 'rgba(34, 41, 51, .4)')
    css('.help-table .tr:nth-child(odd)', 'background', 'rowBgColor1', 'rgba(34, 41, 51, .2)')
    css('.help-table .tr:nth-child(even)', 'background', 'rowBgColor2', 'rgba(34, 41, 51, .4)')
    return { style: `<style>${ret.join('\n')}</style>`, colCount }
  }
}
export default HelpTheme
