import lodash from 'lodash'
import plugin from '../../../lib/plugins/plugin.js'
import { Version, Common } from '#luoluo'
import { helpCfg, helpList } from '../config/system/help_system.js'
import { HelpTheme } from '#luoluo.models'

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
  const helpGroup = []
  lodash.forEach(helpList, (group) => {
    if (group.auth === 'master' && !e.isMaster) return
    lodash.forEach(group.list, (item) => {
      const icon = Number(item.icon) || 0
      if (!icon) {
        item.css = 'display:none'
      } else {
        const x = (icon - 1) % 10
        const y = (icon - x - 1) / 10
        item.css = `background-position:-${x * 50}px -${y * 50}px`
      }
    })
    helpGroup.push(group)
  })
  const themeData = await HelpTheme.getThemeData(helpCfg)
  return await Common.render('help/index', {
    helpCfg,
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
