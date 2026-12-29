import fs from 'node:fs'
import lodash from 'lodash'
import { pluginPath, resPath } from './Paths.js'

function resolvePath (file, root = '') {
  if (root === 'res') return resPath(file)
  return pluginPath(file)
}

let Data = {
  createDir (dir = '', root = '') {
    const full = resolvePath(dir, root)
    if (!fs.existsSync(full)) fs.mkdirSync(full, { recursive: true })
  },

  readJSON (file = '', root = '') {
    try {
      const full = resolvePath(file, root)
      if (fs.existsSync(full)) return JSON.parse(fs.readFileSync(full, 'utf8'))
    } catch (e) {
      console.error(e)
    }
    return {}
  },

  writeJSON (file, data, space = 2, root = '') {
    const full = resolvePath(file, root)
    Data.createDir(full.replace(/[\\/][^\\/]+$/, ''))
    fs.writeFileSync(full, JSON.stringify(data, null, space), 'utf8')
  },

  async importModule (file, root = '') {
    const full = resolvePath(file, root)
    if (!/\.js$/.test(full)) return {}
    try {
      if (fs.existsSync(full)) {
        return (await import(`file://${full.replace(/\\/g, '/')}?t=${Date.now()}`)) || {}
      }
    } catch (e) {
      console.error(e)
    }
    return {}
  },

  // 取第一个不是 undefined 的值
  def () {
    for (const arg of arguments) {
      if (!lodash.isUndefined(arg)) return arg
    }
  },

  getVal (target, keyFrom, defaultValue) {
    return lodash.get(target || {}, keyFrom, defaultValue)
  },

  getData (target, keyList = '', cfg = {}) {
    target = target || {}
    const defaultData = cfg.defaultData || {}
    const ret = {}
    const list = typeof keyList === 'string' ? keyList.split(',') : keyList
    lodash.forEach(list, (keyCfg) => {
      const [keyTo, keyFrom = keyTo] = String(keyCfg).split(':').map(s => s.trim())
      let keyRet = cfg.lowerFirstKey ? lodash.lowerFirst(keyTo) : keyTo
      if (cfg.keyPrefix) keyRet = cfg.keyPrefix + keyRet
      ret[keyRet] = Data.getVal(target, keyFrom, defaultData[keyTo])
    })
    return ret
  },

  eachStr: (arr, fn) => {
    if (lodash.isString(arr)) arr = arr.replace(/\s*(;|；|、|，)\s*/, ',').split(',')
    else if (lodash.isNumber(arr)) arr = [arr.toString()]
    lodash.forEach(arr, (str, idx) => {
      if (!lodash.isUndefined(str)) fn(str.trim ? str.trim() : str, idx)
    })
  },

  async asyncPool (poolLimit, array, iteratorFn) {
    const ret = []
    const executing = []
    for (const item of array) {
      const p = Promise.resolve().then(() => iteratorFn(item, array))
      ret.push(p)
      if (poolLimit <= array.length) {
        const e = p.then(() => executing.splice(executing.indexOf(e), 1))
        executing.push(e)
        if (executing.length >= poolLimit) await Promise.race(executing)
      }
    }
    return Promise.all(ret)
  },

  sleep (ms) {
    return new Promise((resolve) => setTimeout(resolve, ms))
  },

  regRet (reg, txt, idx) {
    const ret = reg && txt ? reg.exec(txt) : null
    return ret && ret[idx] ? ret[idx] : false
  }
}

export default Data
