import { cfgSchema } from '../../config/system/cfg_system.js'
import lodash from 'lodash'
import Data from '../Data.js'
import fs from 'node:fs'

const pluginPath = `${process.cwd()}/plugins/luoluo-plugin/`

let cfgData = {
  saveCfg (cfg) {
    let ret = []
    lodash.forEach(cfgSchema, (cfgGroup) => {
      ret.push(`/** ************ 【${cfgGroup.title}】 ************* */`)
      lodash.forEach(cfgGroup.cfg, (cfgItem, cfgKey) => {
        ret.push(`// ${cfgItem.desc || cfgItem.title}`)
        let val = Data.def(cfg[cfgKey], cfgItem.def)
        if (cfgItem.input) {
          val = cfgItem.input(val)
        }
        if (cfgItem.type === 'str') {
          ret.push(`export const ${cfgKey} = '${val.toString()}'`, '')
        } else if (Array.isArray(val)) {
          ret.push(`export const ${cfgKey} = ${JSON.stringify(val)}`, '')
        } else {
          ret.push(`export const ${cfgKey} = ${val.toString()}`, '')
        }
      })
    })
    fs.writeFileSync(`${pluginPath}config/config.js`, ret.join('\n'), 'utf8')
  },

  async getCfg () {
    let ret = lodash.toPlainObject(await Data.importModule('config/config.js'))
    // 第一次启动时还没有 config.js，先拿 defSet 里的初始值顶上
    if (!lodash.keys(ret).length) {
      ret = lodash.toPlainObject(await Data.importModule('defSet/config.js'))
    }
    lodash.forEach(cfgSchema, (cfgGroup) => {
      lodash.forEach(cfgGroup.cfg, (cfgItem, cfgKey) => {
        ret[cfgKey] = Data.def(ret[cfgKey], cfgItem.def)
      })
    })
    return ret
  },

  getCfgSchemaMap () {
    let ret = {}
    lodash.forEach(cfgSchema, (cfgGroup) => {
      lodash.forEach(cfgGroup.cfg, (cfgItem, cfgKey) => {
        ret[cfgItem.key] = cfgItem
        cfgItem.cfgKey = cfgKey
      })
    })
    return ret
  },

  getCfgSchema () {
    return cfgSchema
  }
}

export default cfgData
