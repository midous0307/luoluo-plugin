import chalk from 'chalk'

const items = []

export function bootInfo (text) {
  items.push({ level: 'info', text: String(text) })
}

export function bootError (text) {
  items.push({ level: 'error', text: String(text) })
}

export function flushBootLog (title = '落落插件载入成功~qwq') {
  const log = globalThis.logger || console
  const green = (s) => chalk.rgb(120, 255, 108)(s)

  log.info(green('---------------------'))
  log.info(green(title))
  for (const item of items) {
    const line = `  · ${item.text}`
    if (item.level === 'error') {
      if (typeof log.error === 'function') log.error(typeof log.red === 'function' ? log.red(line) : line)
      else log.error(line)
    } else {
      log.info(green(line))
    }
  }
  log.info(green('---------------------'))
  items.length = 0
}

export default { bootInfo, bootError, flushBootLog }
