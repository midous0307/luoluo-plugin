import fs from 'node:fs'
import lodash from 'lodash'
import { pathToFileURL } from 'node:url'
import { cfgSchema } from '../../config/system/cfg_system.js'
import { dataPath, pluginPath } from '../Paths.js'

const USER_FILE = dataPath('config.json')
const LEGACY_FILE = pluginPath('config', 'config.js')

const fail = (msg) => {
  if (globalThis.logger?.error) globalThis.logger.error(msg)
  else console.error(msg)
}

// 读旧版 ESM 配置文件（仅迁移一次）
async function readLegacy () {
  try {
    if (!fs.existsSync(LEGACY_FILE)) return {}
    const mod = await import(`${pathToFileURL(LEGACY_FILE).href}?t=${Date.now()}`)
    return lodash.toPlainObject(mod)
  } catch (e) {
    fail(`[落落插件] 旧配置迁移失败：${e}`)
    return {}
  }
}

function readUser () {
  try {
    if (!fs.existsSync(USER_FILE)) return null
    const json = JSON.parse(fs.readFileSync(USER_FILE, 'utf8'))
    return json && typeof json === 'object' && !Array.isArray(json) ? json : null
  } catch (e) {
    fail(`[落落插件] 用户配置解析失败，将使用默认值：${e}`)
    return null
  }
}

function writeUser (cfg) {
  try {
    fs.mkdirSync(dataPath(), { recursive: true })
    const tmp = `${USER_FILE}.tmp`
    fs.writeFileSync(tmp, JSON.stringify(cfg, null, 2), 'utf8')
    fs.renameSync(tmp, USER_FILE)
  } catch (e) {
    fail(`[落落插件] 用户配置写入失败：${e}`)
  }
}

// 唯一校验/归一化入口：schema.input 负责把值钳到合法范围
function sanitize (raw) {
  const out = {}
  lodash.forEach(cfgSchema, (group) => {
    lodash.forEach(group.cfg, (item, key) => {
      const val = lodash.get(raw, key, item.def)
      out[key] = item.input ? item.input(val) : val
    })
  })
  return out
}

let cfg = readUser()
if (cfg === null) {
  cfg = sanitize(await readLegacy())
  writeUser(cfg)
} else {
  cfg = sanitize(cfg)
}

// 按英文 key 找 schema 项（getCfgSchemaMap 保留原来的中文 key 兼容）
function schemaItem (cfgKey) {
  let found
  lodash.forEach(cfgSchema, (group) => {
    if (group.cfg?.[cfgKey]) found = group.cfg[cfgKey]
  })
  return found
}

export default {
  getCfg () {
    return cfg
  },

  setCfg (rote, val) {
    const item = schemaItem(rote)
    const next = item?.input ? item.input(val) : val
    lodash.set(cfg, rote, next)
    writeUser(cfg)
  },

  delCfg (rote) {
    lodash.set(cfg, rote, undefined)
    cfg = sanitize(cfg)
    writeUser(cfg)
  },

  getCfgSchema () {
    return cfgSchema
  },

  getCfgSchemaMap () {
    const ret = {}
    lodash.forEach(cfgSchema, (group) => {
      lodash.forEach(group.cfg, (item, cfgKey) => {
        ret[cfgKey] = item
        item.cfgKey = cfgKey
      })
    })
    return ret
  },

  def (key) {
    return schemaItem(key)?.def
  }
}
