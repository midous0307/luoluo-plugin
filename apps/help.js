import lodash from 'lodash'
import { Version, Common, Data } from '../components/index.js'
import HelpTheme from './help/HelpTheme.js'

const _path = process.cwd()
const helpPath = `${_path}/plugins/luoluo-plugin/resources/help`

export class help extends plugin {
	constructor() {
		super({
			name: '落落插件:帮助',
			dsc: '落落帮助',
			event: 'message',
			priority: 100,
			rule: [
				{
					reg: "^#?(落落)?(帮助)$",
					fnc: 'help'
				},
        {
          reg: "^#?落落版本$",
					fnc: 'versionInfo'
        }
			]
		})
	}

async help (e) {
  let custom = {}
  let help = {}

  let { diyCfg, sysCfg } = await Data.importCfg('help')

  custom = help

  let helpConfig = lodash.defaults(diyCfg.helpCfg || {}, custom.helpCfg, sysCfg.helpCfg)
  let helpList = diyCfg.helpList || custom.helpList || sysCfg.helpList
  let helpGroup = []

  lodash.forEach(helpList, (group) => {
    if (group.auth && group.auth === 'master' && !e.isMaster) {
      return true
    }

    lodash.forEach(group.list, (help) => {
      let icon = help.icon * 1
      if (!icon) {
        help.css = 'display:none'
      } else {
        let x = (icon - 1) % 10
        let y = (icon - x - 1) / 10
        help.css = `background-position:-${x * 50}px -${y * 50}px`
      }
    })

    helpGroup.push(group)
  })
  let themeData = await HelpTheme.getThemeData(diyCfg.helpCfg || {}, sysCfg.helpCfg || {})
  return await Common.render('help/index', {
    helpCfg: helpConfig,
    helpGroup,
    ...themeData,
    element: 'default'
  }, { e, scale: 1.2 })
}

async versionInfo (e) {
  return await Common.render('help/version-info', {
    currentVersion: Version.version,
    changelogs: Version.changelogs,
    elem: 'anemo'
  }, { e, scale: 1.2 })
}
}
