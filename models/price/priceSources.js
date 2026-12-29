import { HttpClient } from '#luoluo'

const { fetchText } = HttpClient

// ---------- 油价 ----------

// 省份中文名 -> 拼音（youjia.abapi.cn 路径用）
const PROVINCE_PINYIN = {
  北京: 'beijing', 天津: 'tianjin', 上海: 'shanghai', 重庆: 'chongqing',
  河北: 'hebei', 山西: 'shanxi', 辽宁: 'liaoning', 吉林: 'jilin', 黑龙江: 'heilongjiang',
  江苏: 'jiangsu', 浙江: 'zhejiang', 安徽: 'anhui', 福建: 'fujian', 江西: 'jiangxi',
  山东: 'shandong', 河南: 'henan', 湖北: 'hubei', 湖南: 'hunan', 广东: 'guangdong',
  广西: 'guangxi', 海南: 'hainan', 四川: 'sichuan', 贵州: 'guizhou', 云南: 'yunnan',
  西藏: 'xizang', 陕西: 'shaanxi', 甘肃: 'gansu', 青海: 'qinghai', 宁夏: 'ningxia',
  新疆: 'xinjiang', 内蒙古: 'neimenggu', 香港: 'xianggang', 澳门: 'aomen', 台湾: 'taiwan'
}

// 口语别名归一化
const PROVINCE_ALIAS = {
  帝都: '北京', 魔都: '上海', 首都: '北京',  SH: '上海',
  鲁: '山东', 苏: '江苏', 浙: '浙江', 粤: '广东', 川: '四川', 蜀: '四川', 鄂: '湖北',
  湘: '湖南', 豫: '河南', 冀: '河北', 晋: '山西', 辽: '辽宁', 吉: '吉林', 黑: '黑龙江',
  皖: '安徽', 闽: '福建', 赣: '江西', 桂: '广西', 琼: '海南', 黔: '贵州', 滇: '云南',
  甘: '甘肃', 青: '青海', 宁: '宁夏', 新: '新疆', 藏: '西藏', 陕: '陕西', 秦: '陕西',
  内蒙: '内蒙古'
}

function normalizeProvince (input) {
  if (!input) return null
  // 去掉用户顺手带上的「油价」「多少钱」等词，例：浙江油价 / 查一下广东油价
  let s = String(input)
    .trim()
    .replace(/(油价|汽油|柴油|价格|多少钱|多少|查一下|查询|的)/g, '')
    .replace(/[省市自治区]/g, '')
    .trim()
  if (PROVINCE_ALIAS[s]) s = PROVINCE_ALIAS[s]
  if (PROVINCE_PINYIN[s]) return s
  return null
}

// 从 abapi 页面解析四种油价
function parseOilHtml (html) {
  if (!html) return null
  const grab = (label) => {
    const re = new RegExp(label + '<\/div>\\s*<div class="price-card-value">\\s*([\\d.]+)')
    const m = html.match(re)
    return m ? m[1] : null
  }
  const timeMatch = html.match(/更新时间：\s*([\d-]+\s[\d:]+)/)
  return {
    '92': grab('92号汽油'),
    '95': grab('95号汽油'),
    '98': grab('98号汽油'),
    '0': grab('0号柴油'),
    updated: timeMatch ? timeMatch[1] : null
  }
}

async function getOilPrice (province) {
  const prov = normalizeProvince(province)
  if (!prov) return { error: 'unsupported' }
  const py = PROVINCE_PINYIN[prov]
  const html = await fetchText('https://youjia.abapi.cn/p/' + py, { timeout: 10000 })
  const data = parseOilHtml(html)
  if (!data || !data['92']) return { error: 'fetch' }
  return { province: prov, ...data }
}

// ---------- 车用 LNG（上海石油天然气交易中心官方数据） ----------

const LNG_AREA_NAME = {
  '50': '华北', '45': '北京', '46': '天津', '47': '山东', '48': '山西', '49': '河北',
  '51': '临沂', '52': '济南', '53': '淄博', '54': '济宁', '55': '烟台', '56': '东营',
  '57': '滨州', '58': '潍坊', '59': '泰安', '60': '德州', '61': '聊城', '62': '威海',
  '63': '日照', '64': '菏泽', '65': '大同', '66': '朔州', '67': '忻州', '68': '太原',
  '69': '晋城', '70': '阳泉', '71': '临汾', '72': '运城', '73': '长治', '74': '吕梁',
  '75': '承德', '76': '衡水', '77': '石家庄', '78': '邢台', '79': '唐山', '80': '邯郸',
  '81': '廊坊', '82': '保定', '83': '张家口', '84': '沧州', '85': '秦皇岛', '87': '晋中'
}

async function getLngPrice () {
  const body = new URLSearchParams({
    area: '', zhishukind: '11', starttime: '', endtime: '',
    start: '0', length: '25', ts: String(Date.now())
  }).toString()
  const raw = await fetchText('https://www.shpgx.com/marketzhishu/zhishuList', {
    method: 'POST',
    timeout: 10000,
    headers: {
      'Referer': 'https://www.shpgx.com/html/sjg.html',
      'X-Requested-With': 'XMLHttpRequest',
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body
  })
  if (!raw) return { error: 'fetch' }
  let json
  try { json = JSON.parse(raw) } catch (e) { return { error: 'parse' } }
  const rows = Array.isArray(json.root) ? json.root : []
  if (!rows.length) return { error: 'empty' }
  const date = rows[0].strdate
  // 接口一次返回多日数据，只取最新日期；再过滤地级市，仅留省级与华北汇总
  const list = rows
    .filter(r => r.strdate === date)
    .filter(r => ['50', '45', '46', '47', '48', '49'].includes(String(r.area)))
    .map(r => ({
      area: LNG_AREA_NAME[String(r.area)] || String(r.area),
      price: r.retailprice,
      change: r.retailpricechange
    }))
  if (!list.length) return { error: 'empty' }
  return { date, list }
}

// ---------- 金价（gold-platform.com） ----------

async function getGoldPrice () {
  // 境外源偶发超时，重试一次
  let html = await fetchText('https://gold-platform.com/de/gold-price/cn', { timeout: 12000 })
  if (!html) html = await fetchText('https://gold-platform.com/de/gold-price/cn', { timeout: 12000 })
  if (!html) return { error: 'fetch' }
  // 页面用 data-price-current 标注当前价，卡片顺序为：盎司 / 24K(元/克) / 21K / 18K
  const prices = [...html.matchAll(/data-price-current>([\d,.]+)\s*CNY<\/p>/g)].map(m => m[1])
  const ounce = prices[0] || null
  const gram = prices[1] || null
  const updateMatch = html.match(/Zuletzt aktualisiert\s*:\s*([\d]{4}-[\d]{2}-[\d]{2}\s*-\s*[\d:]+)/i)
  if (!gram) return { error: 'parse' }
  return {
    gram24k: gram,
    ounce: ounce,
    updated: updateMatch ? updateMatch[1].trim() : null,
    source: 'gold-platform.com'
  }
}

export default { getOilPrice, getLngPrice, getGoldPrice, normalizeProvince, PROVINCE_PINYIN }
