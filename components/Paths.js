import path from 'node:path'
import { luoluoPath, rootPath } from '#luoluo.path'

export const ROOT = luoluoPath
export const YUNZAI_ROOT = rootPath

const toUrl = p => p.replace(/\\/g, '/')

export const pluginPath = (...parts) => path.join(ROOT, ...parts)
export const yunzaiPath = (...parts) => path.join(YUNZAI_ROOT, ...parts)
export const resPath = (...parts) => pluginPath('resources', ...parts)
export const dataPath = (...parts) => pluginPath('data', ...parts)
export const tempPath = (...parts) => pluginPath('temp', ...parts)

// 给 art-template / e.runtime.render 用的 URL 风格路径
export const resUrl = (...parts) => toUrl(resPath(...parts))
export const layoutUrl = () => `${resUrl('common', 'layout')}/`
export const tplUrl = () => `${resUrl('common', 'tpl')}/`
export const pluginUrl = () => toUrl(ROOT)

export default {
  ROOT, YUNZAI_ROOT, pluginPath, yunzaiPath, resPath, dataPath, tempPath,
  resUrl, layoutUrl, tplUrl, pluginUrl
}
