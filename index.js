// 插件入口：导出 apps 给 Yunzai loader（对齐 miao-plugin / Guoba-Plugin 的约定）
import { flushBootLog } from '#luoluo'

export * from './apps/index.js'

// 等所有 app 加载完，把启动期登记的提示集中打印成一块
flushBootLog()
