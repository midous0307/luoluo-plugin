// 统一配置对外入口：定义与持久化见 components/cfg/CfgData.js
import lodash from 'lodash'
import CfgData from './cfg/CfgData.js'

let Cfg = {
  get (rote, def = '') {
    const ret = lodash.get(CfgData.getCfg(), rote)
    return lodash.isUndefined(ret) ? def : ret
  },

  // 取 schema 里的默认值，避免每个 app 再抄一份 def
  def (key) {
    return CfgData.def(key)
  },

  set (rote, val) {
    CfgData.setCfg(rote, val)
  },

  del (rote) {
    CfgData.delCfg(rote)
  },

  getCfg () {
    return CfgData.getCfg()
  },

  getCfgSchema () {
    return CfgData.getCfgSchema()
  },

  getCfgSchemaMap () {
    return CfgData.getCfgSchemaMap()
  },

  scale (pct = 1) {
    let scale = Number(Cfg.get('renderScale'))
    if (!Number.isFinite(scale)) scale = Cfg.def('renderScale')
    scale = Math.min(2, Math.max(0.5, scale / 100))
    return `style=transform:scale(${pct * scale})`
  },

  isDisable (e, rote) {
    if (Cfg.get(rote, true)) return false
    return !/^#*落落/.test(e.msg || '')
  }
}

export default Cfg
