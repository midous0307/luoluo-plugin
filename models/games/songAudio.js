import fs from 'node:fs'
import path from 'node:path'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { Cfg, Paths, HttpClient } from '#luoluo'

const exec = promisify(execFile)
const H = { 'User-Agent': 'Mozilla/5.0', 'Referer': 'https://music.163.com' }

// 第三方 Meting 兼容音源（逐个尝试直到下载校验通过），可用配置关掉
const METING_SOURCES = [
  'https://api.qijieya.cn/meting/?server=netease&type=url&id=',
  'https://api.injahow.cn/meting/?server=netease&type=url&id=',
  'https://api.moeyao.cn/meting/?server=netease&type=url&id='
]
// 官方直链接口（免费歌走这条，最快也最稳）
const officialApis = id => [
  `https://music.163.com/api/song/enhance/player/url/v1?ids=[${id}]&level=standard&encodeType=mp3`,
  `https://music.163.com/api/song/enhance/player/url?ids=[${id}]&br=128000`,
  `https://music.163.com/api/song/enhance/player/url/v1?ids=[${id}]&level=exhigh&encodeType=mp3`
]

// 单次下载超时、整条音源链的总预算；避免公益接口挂掉时把出题卡住
const FETCH_TIMEOUT = 12000
const CHAIN_DEADLINE = 26000
// 片段缓存：同一个 (歌曲, 起点, 时长) 只下载/转码一次
const CACHE_DIR = Paths.tempPath('songclip')
const TMP_DIR = Paths.tempPath()
const CACHE_TTL = 30 * 24 * 3600 * 1000
const CACHE_MAX = 200

// ffmpeg 二进制：优先本地 npm 包，其次系统 PATH
function findFfmpeg () {
  const local = Paths.pluginPath('node_modules', '@ffmpeg-installer', 'win32-x64', 'ffmpeg.exe')
  return fs.existsSync(local) ? local : 'ffmpeg'
}

/** 校验下载内容确实是音频：网易云无版权外链会 302 到 HTML 页，不校验会把网页当 mp3 写盘 */
function isAudioBuffer (buf) {
  if (!buf || buf.length < 100 * 1024) return false
  return buf.slice(0, 3).toString() === 'ID3' ||
    (buf[0] === 0xFF && (buf[1] & 0xE0) === 0xE0) // MPEG 帧同步
}

async function downloadAudio (url, timeout = FETCH_TIMEOUT) {
  const buf = await HttpClient.fetchBuffer(url, { headers: H, timeout })
  return isAudioBuffer(buf) ? buf : null
}

/** 按音源链取完整音频 Buffer：官方直链优先，第三方源兜底 */
async function fetchAudio (neteaseId) {
  const deadline = Date.now() + CHAIN_DEADLINE
  for (const api of officialApis(neteaseId)) {
    if (Date.now() > deadline) return null
    try {
      const j = await HttpClient.fetchJson(api, { headers: H, timeout: 8000 })
      const url = j.data?.[0]?.url
      if (!url) continue
      const buf = await downloadAudio(url)
      if (buf) return buf
    } catch {}
  }
  // 第三方公益音源可解析会员/无版权歌；不放心可在配置里关掉
  if (Cfg.get('guessAudioFallback', true)) {
    for (const src of METING_SOURCES) {
      if (Date.now() > deadline) return null
      const buf = await downloadAudio(src + neteaseId)
      if (buf) return buf
    }
  }
  return null
}

function cachePath (key) {
  return path.join(CACHE_DIR, `${key}.silk`)
}

function readCache (key) {
  try {
    const f = cachePath(key)
    const st = fs.statSync(f)
    if (Date.now() - st.mtimeMs > CACHE_TTL || st.size < 1024) return null
    return fs.readFileSync(f)
  } catch { return null }
}

function writeCache (key, buf) {
  try {
    if (!fs.existsSync(CACHE_DIR)) fs.mkdirSync(CACHE_DIR, { recursive: true })
    fs.writeFileSync(cachePath(key), buf)
    // 简单容量控制：超出上限删最旧的
    const files = fs.readdirSync(CACHE_DIR).filter(n => n.endsWith('.silk'))
    if (files.length > CACHE_MAX) {
      const old = files
        .map(n => ({ n, t: fs.statSync(path.join(CACHE_DIR, n)).mtimeMs }))
        .sort((a, b) => a.t - b.t)
        .slice(0, files.length - CACHE_MAX)
      for (const o of old) { try { fs.unlinkSync(path.join(CACHE_DIR, o.n)) } catch {} }
    }
  } catch {}
}

/**
 * 生成可发送的 silk 音频片段（与题面歌词取自同一时间段）
 * @param {number} neteaseId 网易云歌曲 id
 * @param {number} startSec 截取起点秒数
 * @param {number} durSec 片段时长（默认 15 秒）
 * @returns {Promise<Buffer|null>} silk buffer，失败返回 null
 */
export async function makeSongClip (neteaseId, startSec = 30, durSec = 15) {
  const key = `${neteaseId}_${startSec}_${durSec}`
  const cached = readCache(key)
  if (cached) return cached

  if (!fs.existsSync(TMP_DIR)) fs.mkdirSync(TMP_DIR, { recursive: true })
  const tag = `${key}_${Date.now()}_${Math.floor(Math.random() * 1000)}`
  const mp3 = path.join(TMP_DIR, `${tag}.mp3`)
  const pcm = path.join(TMP_DIR, `${tag}.pcm`)
  try {
    const buf = await fetchAudio(neteaseId)
    if (!buf) return null
    fs.writeFileSync(mp3, buf)

    // 截副歌片段，转 24000Hz 单声道 s16le（silk 编码要求）
    const ffmpeg = findFfmpeg()
    await exec(ffmpeg, [
      '-y', '-ss', String(startSec), '-t', String(durSec),
      '-i', mp3, '-f', 's16le', '-ar', '24000', '-ac', '1', pcm
    ], { timeout: 20000, windowsHide: true })
    if (!fs.existsSync(pcm)) return null
    const pcmBuf = fs.readFileSync(pcm)
    if (pcmBuf.length < 24000 * 2) return null // 不足 1 秒

    const { encode } = await import('silk-wasm')
    const silk = await encode(pcmBuf, 24000)
    const out = Buffer.from(silk.data)
    writeCache(key, out)
    return out
  } catch (err) {
    // 静默降级：音频是增强项，失败不该影响游戏
    if (globalThis.logger?.error) globalThis.logger.error(`[落落插件] 猜歌音频生成失败(${neteaseId}): ${err.message}`)
    return null
  } finally {
    for (const f of [mp3, pcm]) { try { if (fs.existsSync(f)) fs.unlinkSync(f) } catch {} }
  }
}

export default { makeSongClip }
