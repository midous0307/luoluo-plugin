/**
 * 根据当前文件路径计算 luoluo-plugin 与 Yunzai 根路径。
 * 规避在外部 import、非 Yunzai 根目录执行时 process.cwd() 查找文件出错的问题。
 */
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const luoluoPath = path.join(__dirname, '..')
const rootPath = path.join(luoluoPath, '..', '..')

export { luoluoPath, rootPath }
