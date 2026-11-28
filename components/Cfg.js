import lodash from 'lodash'
import cfgData from './cfg/CfgData.js'

let cfg = {}
try {
  cfg = await cfgData.getCfg()
  cfgData.saveCfg(cfg)
} catch (e) {
  logger.error(`[落落插件] 配置加载失败：${e}`)
}

let Cfg = {
  get (rote, def = '') {
    let ret = lodash.get(cfg, rote)
    return lodash.isUndefined(ret) ? def : ret
  },

  set (rote, val) {
    cfg[rote] = val
    cfgData.saveCfg(cfg)
  },

  del (rote) {
    lodash.set(cfg, rote, undefined)
    cfgData.saveCfg(cfg)
  },

  getCfg () {
    return cfg
  },

  getCfgSchema () {
    return cfgData.getCfgSchema()
  },

  getCfgSchemaMap () {
    return cfgData.getCfgSchemaMap()
  },

  scale (pct = 1) {
    let scale = Number(Cfg.get('renderScale'))
    if (!Number.isFinite(scale)) scale = cfgData.getCfgSchema().system.cfg.renderScale.def
    scale = Math.min(2, Math.max(0.5, scale / 100))
    return `style=transform:scale(${pct * scale})`
  },

  isDisable (e, rote) {
    if (Cfg.get(rote, true)) return false
    return !/^#*落落/.test(e.msg || '')
  }
}

export default Cfg
