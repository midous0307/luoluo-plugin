import path from 'node:path'
import lodash from 'lodash'
import { fileURLToPath } from 'node:url'
import { Cfg } from '#luoluo'
import { cfgSchema } from './config/system/cfg_system.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

/** 按 cfgKey 覆盖默认生成的控件（不修改 config/system 下的系统文件） */
const componentOverrides = {
  voiceRate: { componentProps: { min: 0, max: 1, step: 0.01 } },
  timezone: { componentProps: { min: -12, max: 14, step: 1 } },
  renderScale: { componentProps: { min: 50, max: 200, step: 5 } },
  crazyGroups: {
    bottomHelpMessage: '每行一个群号，也可用逗号分隔；一般由 #开启疯四推送 / #关闭疯四推送 自动维护'
  }
}

function fieldOf (item, cfgKey) {
  const field = {
    field: cfgKey,
    label: item.title || item.key || cfgKey
  }
  if (item.desc) field.bottomHelpMessage = item.desc

  if (Array.isArray(item.def)) {
    field.component = 'TextArea'
    field.componentProps = {}
  } else if (typeof item.def === 'number') {
    field.component = 'InputNumber'
    field.componentProps = {}
  } else if (typeof item.def === 'string') {
    field.component = 'Input'
    field.componentProps = {}
  } else {
    field.component = 'Switch'
    field.componentProps = {}
  }

  lodash.merge(field, componentOverrides[cfgKey] || {})
  return field
}

function buildSchemas () {
  const schemas = []
  lodash.forEach(cfgSchema, (group) => {
    schemas.push({ component: 'SOFT_GROUP_BEGIN', label: group.title })
    lodash.forEach(group.cfg, (item, cfgKey) => schemas.push(fieldOf(item, cfgKey)))
  })
  return schemas
}

export function supportGuoba () {
  return {
    pluginInfo: {
      name: 'luoluo-plugin',
      title: '落落插件',
      author: '@midous0307',
      authorLink: 'https://github.com/midous0307',
      link: 'https://github.com/midous0307/luoluo-plugin',
      isV3: true,
      isV2: false,
      description: '落落插件：早晚安、疯狂星期四、猜歌、21点、油价/气价/金价、Coser 图片获取等轻游戏与趣味工具',
      icon: 'mdi:flower',
      iconColor: '#f5a3c7',
      iconPath: path.join(__dirname, 'resources/help/icon.png')
    },
    configInfo: {
      schemas: buildSchemas(),
      async getConfigData () {
        const cfg = Cfg.getCfg() || {}
        const ret = {}
        lodash.forEach(cfgSchema, (group) => {
          lodash.forEach(group.cfg, (item, key) => {
            const val = cfg[key] ?? item.def
            ret[key] = Array.isArray(val) ? val.join('\n') : val
          })
        })
        return ret
      },
      async setConfigData (data, { Result }) {
        let count = 0
        lodash.forEach(data || {}, (val, cfgKey) => {
          const item = Cfg.getCfgSchemaMap()[cfgKey]
          if (!item) return
          if (Array.isArray(item.def)) {
            val = lodash.isString(val)
              ? val.split(/[\n,，]/).map(s => s.trim()).filter(Boolean)
              : (Array.isArray(val) ? val.map(String) : item.def)
          }
          Cfg.set(cfgKey, val)
          count++
        })
        return Result.ok({}, `保存成功，配置已实时生效（更新${count}项）`)
      }
    }
  }
}
