import fs from 'node:fs'
import path from 'node:path'
import { HttpClient, Paths } from '#luoluo'

const CACHE_DIR = Paths.tempPath('doroEnding')
const CACHE_TTL = 30 * 24 * 3600 * 1000
const CACHE_MAX = 200
const FETCH_TIMEOUT = 12000

// 图源：Gitee 国内直链（47 张，稳定）优先，GitHub 100 张图库补充新结局
const GITEE_ASSETS = 'https://gitee.com/seewhy_ran/doroending_pic_assets/raw/main/DoroEndingPic/'
const GH_ASSETS = 'https://cdn.jsdelivr.net/gh/SeeWhyRan/doroending_pic_assets@main/DoroEndingPic/'
const GH_COMMUNITY = 'https://cdn.jsdelivr.net/gh/Futureppo/astrbot_plugin_doro_today@master/doro/'
const GH_COMMUNITY_RAW = 'https://raw.githubusercontent.com/Futureppo/astrbot_plugin_doro_today/master/doro/'
const GH_OPPEN = 'https://raw.githubusercontent.com/OppenHaix/doro-today/master/images/ending/'

// [中文名, 一句话梗概, Gitee 英文文件名（47 库）, GitHub 中文文件名（100 图库）, OppenHaix 英文名]
const RAW = [
  ['欧润几结局', '舞台落幕时，清甜果香替代了雷鸣般的掌声。', '00000001_OrangeEnd.jpg', '哦润几结局.jpg', 'orange_ending.png'],
  ['内卷结局', '在无尽奔跑中醒悟，滚轮里从不存在哦润吉奖励。', '00000002_RaceEnd.jpg', '内卷结局.jpg', 'race_ending.png'],
  ['蝴蝶结局', '化作五彩蝴蝶随风起舞，与喔润吉共度诗意短暂人生。', '00000003_ButterFlyEnd.jpg', '蝴蝶结局.jpg', 'butterfly_ending.png'],
  ['石头结局', '河岸万年孤寂中，连喔润吉都成奢侈幻想。', '00000004_StoneEnd.jpg', '石头结局.jpg', 'stone_ending.png'],
  ['登记结局', '与穿婚纱的doro缔结契约，共享哦润吉味的日常。', '00000005_MarryEnd.jpg', '登记结局.jpg', 'marry_ending.png'],
  ['灵感菇结局', '中毒幻觉里与歌舞小人狂欢，醒来后更珍惜哦润吉。', '00000006_GingGangGoolieEnd.jpg', '灵感菇结局.jpg', 'gingganggoolie_ending.png'],
  ['摸鱼结局', '凭借摸鱼绝技登上年十佳领奖台，收获后辈崇拜。', '00000007_LazeEnd.jpg', '摸鱼结局.jpg', 'laze_ending.png'],
  ['坏结局', 'doro与你穿越到1941年的苏联，在刺骨风雪中坚持等待黎明。', '00000008_BadEnd.jpg', '坏结局.jpg', 'bad_ending.jpg'],
  ['好结局', '与伴侣平静相守，世界仿佛被哦润吉的甜蜜填满。', '00000009_GoodEnd.jpg', '好结局.jpg', 'good_ending.png'],
  ['考研结局', '从落榜噩梦中惊醒，最终啃着哦润吉成功上岸。', '00000010_PostgraduateEnd.jpg', '考研结局.jpg', 'postgraduate_ending.png'],
  ['躺平结局', '作为鱼缸吉祥物，用泡泡回应投喂的哦润吉残渣。', '00000011_IndolentEnd.jpg', '躺平结局.jpg', 'indolent_ending.png'],
  ['影子结局', '作为沉默见证者，用轮廓勾勒他人生命的立体感。', '00000012_ShadowEnd.jpg', '影子结局.jpg', 'shadow_ending.png'],
  ['社畜觉醒结局', '梦中摔门追寻理想，醒来继续面对闪烁的Excel。', '00000013_StaffAwakeningEnd.jpg', '社畜觉醒结局.jpg', 'staffawakening_ending.png'],
  ['社恐结局', '缩进蜗牛壳逃避人群，雨中怀念哦润吉的香甜。', '00000014_SnailEnd.jpg', '社恐结局.jpg', 'shekong_ending.jpg'],
  ['打工人结局', '作为工蚁搬运哦润吉，享受无需周报的简单劳作。', '00000015_LabororEnd.jpg', '打工人结局.jpg', 'laborer_ending.png'],
  ['好梦结局', '在小笨床的温柔拥抱中，获得短暂逃避现实的喘息。', '00000016_DreamEnd.jpg', '好梦结局.jpg', 'dream_ending.png'],
  ['火影结局', '结印的那一步踩空了，查克拉最终变成了橘子汽水。', '00000017_NarutoEnd.jpg', '火影结局.jpg'],
  ['拖延症结局', '化身概念神明，总在deadline最后一秒创造奇迹。', '00000018_ProcrastinationEnd.jpg', '拖延症结局.jpg', 'procrastination_ending.png'],
  ['Doro结局', '成为静止的粉色小狗，用不动哲学抵御世间纷扰。', '00000019_DoroEnd.jpg', 'Doro结局.jpg', 'doro_ending.png'],
  ['高考结局', '在焦虑与哦润吉的陪伴下，最终跨越高考的独木桥。', '00000020_GaoKaoEnd.jpg', '高考结局.jpg', 'gaokao_ending.jpg'],
  ['旅游结局', 'doro们与你畅游哦润几市，用快门定格童年般的郊游时光。', '00000021_TourismEnd.jpg', '旅游结局.jpg', 'tourism_ending.jpg'],
  ['火车结局', '列车驶过站台，你终于分清了去程与归途。', '00000022_TrainEnd.jpg', '火车结局.jpg'],
  ['愚人节结局', '被整蛊了一整天，最后发现最真的玩笑是那句「我在」。', '00000023_FoolsDayEnd.jpg'],
  ['小精灵结局', '角落里窸窸窣窣，你与蟑螂达成了互不打扰的协议。', '00000024_CockroachEnd.jpg', '小精灵结局.jpg'],
  ['摆烂结局', '作为树懒领悟真理：静止本身就是种强大力量。', '00000025_SlothEnd.jpg', '摆烂结局.jpg', 'sloth_ending.jpg'],
  ['精神混乱结局', '古书的低语让你眼中万物皆化作哦润吉形态。', '00000026_WindBrokenEnd.jpg', '精神混乱结局.jpg', 'jingshenhunluan_ending.jpg'],
  ['救赎结局', '伸出的那只手把你拉回光亮，从此不再独自过夜。', '00000027_SalvationEnd.jpg', '救赎结局.jpg'],
  ['侠客结局', '一袭披风掠过屋檐，江湖只留下哦润吉味的传说。', '00000028_ChivalrousEnd.jpg'],
  ['网红结局', '流量涌来又退去，只有那只粉色小狗一直陪着你。', '00000029_InternetCelebrityEnd.jpg'],
  ['新结局', '故事翻到空白页，下一笔由你自己写下。', '00000030_NewEnd.jpg'],
  ['疯狂星期四结局', 'V我50的暗号响彻群聊，你终究没能逃过那桶炸鸡。', '00000031_KFCEnd.jpg', '疯狂星期四结局.jpg'],
  ['钓鱼佬结局', '空军一整天，却钓到了一整条街的闲话与温柔。', '00000032_FIsherEnd.jpg'],
  ['Doro教派结局', '你成了哦润吉教团的荣誉信徒，日常礼拜是发呆。', '00000033_DoroCultEnd.jpg'],
  ['云结局', '自由变幻形态漂浮天际，领悟变化即是新生的真谛。', '00000034_CloudsEnd.jpg', '云结局.jpg', 'clouds_ending.jpg'],
  ['众包结局', '把难题丢给所有人，最后收到了一百份温柔的参考答案。', '00000035_TakeOutEnd.jpg', '众包结局.jpg'],
  ['欧润几开局', '一切从种下第一棵果树开始，结局还没写好。', '00000036_OrangeEnd_1.jpg'],
  ['摆摊结局', '支起小摊卖完最后一份哦润吉，收摊时月亮刚好升起。', '00000037_StreetVendingEnd.jpg', '摆摊结局.jpg'],
  ['下海结局', '潮水退去后，只剩一串脚印和没来得及说出口的话。', '00000038_ProstitutionEnd.jpg', '下海结局.jpg'],
  ['另一个坏结局', '以为躲开了所有坑，却在转角遇见了忘记保存的文档。', '00000039_BadEnd_1.jpg'],
  ['下水道结局', '毕业即失业，化作下水道老鼠等待腐烂的哦润吉救济。', '00000040_DrainEnd.jpg', '下水道结局.jpg', 'drain_ending.jpg'],
  ['永生结局', '与哦润吉树一起，化作永恒的星辰，守护着彼此。', '00000041_ImmortalEnd.jpg', '永生结局.jpg', 'immortal_ending.jpg'],
  ['降维结局', '在二向箔的绚烂中，与哦润吉共同成为永恒表情包。', '00000042_JiangweiEnd.jpg', '降维结局.jpg', 'jiangwei_ending.jpg'],
  ['网管结局', '给了小学生doro们一些哦润吉，让他们回去好好学习。', '00000043_NetsafeClerEnd.jpg', '', 'netcafe_clerk_ending.jpg'],
  ['现实结局', '在红色哦润吉与蓝色哦润吉之间，选择了前者。', '00000044_RealisticEnd.jpg', '', 'realistic_ending.png'],
  ['觉醒续章结局', '梦里摔的那扇门，这次终于真的推开了。', '00000045_StaffAwakeningEnd_1.jpg', '社畜觉醒结局？.jpg'],
  ['迫降结局', '生日惊喜中断航班，在友情喧闹中延误人生。', '00000046_TakeofffailedEnd.jpg', '迫降结局.jpg', 'takeofffailed_ending.jpg'],
  ['躺赢结局', '作为熊猫天赋觉醒，翻滚即获海量哦润吉投喂。', '00000047_WinDogEnd.jpg', '躺赢结局.jpg', 'tangao_ending.jpg'],

  // 社区 100 张图库里的新增结局（需 GitHub 图源，失败自动降级纯文字）
  ['DORO A梦结局', '从四次元口袋里掏出哦润吉，时间与铜锣烧一起停住。', '', 'DORO A梦结局.jpg'],
  ['mango结局', '芒果的甜度刚好，像那个没说出口的下午。', '', 'mango结局.jpg'],
  ['spidoro结局', '吐丝荡过城市天际，把加班的网一并粘在了身后。', '', 'spidoro结局.jpg'],
  ['万物起源结局', '追到最后才发现，一切始于一只粉色小狗的歪头。', '', '万物起源结局.jpg'],
  ['内阁结局', '开会三小时，最终决议是：今天吃哦润吉。', '', '内阁结局.jpg'],
  ['国潮外卖结局', '红包雨落下的那一刻，外卖小哥成了真正的骑士。', '', '国潮外卖结局.jpg'],
  ['地瓜结局', '烤炉边飘来甜香，冬天忽然有了具体的形状。', '', '地瓜结局.jpg'],
  ['小面包结局', '松软的香气把烦恼都烘成了金黄色的碎屑。', '', '小面包结局.jpg'],
  ['幻想结局', '把现实调成柔焦，doro在画卷里住了一整个夏天。', '', '幻想结局.jpg'],
  ['康复结局', '慢慢来也没关系，今天能起身已经是很大的胜利。', '', '康复结局.jpg'],
  ['怪猎结局', '磨好刀出门，归来时背包里装满了烤熟的哦润吉。', '', '怪猎结局.jpg'],
  ['恩情结局', '有人替你留了一盏灯，这份恩情够暖很久很久。', '', '恩情结局.jpg'],
  ['打灰结局', '搬了一天砖，晚上却觉得自己把日子垒高了一点。', '', '打灰结局.jpg'],
  ['日落结局', '橘色漫过天台，所有没赶上的事都被温柔地放过。', '', '日落结局.jpg'],
  ['曼巴结局', '把「再加一小时」练成肌肉记忆，直到最后一刻才停。', '', '曼巴结局.jpg'],
  ['生日结局', '蜡烛吹灭前许的愿，是明天还能这样聚在一起。', '', '生日结局.jpg'],
  ['相遇结局', '人群里那一眼，让原本随机的今日结局有了名字。', '', '相遇结局.jpg'],
  ['砂糖桔结局', '一瓣接一瓣，甜到把一整年的疲惫都剥开了。', '', '砂糖桔结局.jpg'],
  ['糖梦果结局', '咬下梦境的果实，醒来时嘴角还留着一点糖霜。', '', '糖梦果结局.jpg'],
  ['终结者结局', '「我会回来」——回来时手里拎的却是热乎的哦润吉。', '', '终结者结局.jpg'],
  ['逃离结局', '把工牌扔进风里，第一次听见自己脚步的声音。', '', '逃离结局.jpg'],
  ['重逢结局', '走散很久的那只doro，在熟悉的街角又坐回了长椅。', '', '重逢结局.jpg'],
  ['键盘结局', '你变成承载愤怒与争吵的键盘，最终在过度使用后报废。', '', '键盘结局.jpg', 'bad_ending.png'],
  ['火车难题最优解结局', '不追这班也不等那班，改道去看了沿途的海。', '', '火车难题最优解结局.png'],
  ['上班结局', '打卡机响过之后，今天也属于格子间和哦润吉。', '', '上班结局.jpg'],
  ['几把结局', '荒诞的岔路口，连doro都歪着头不知道该往哪走。', '', '几把结局.jpg'],
  ['删除结局', '按下回车的那一刻，聊天记录连同回忆一起清空。', '', '删除结局.jpg'],
  ['单推结局', '只把偏爱留给一只doro，其他热闹都成了背景。', '', '单推结局.jpg'],
  ['吃白饭结局', '蹭完最后一顿哦润吉，拍拍肚子心安理得地告辞。', '', '吃白饭结局.jpg'],
  ['垃圾结局', '被丢进桶里的结局，却捡到了别人不要的温柔。', '', '垃圾结局.jpg'],
  ['大运结局', '转运的瞬间来得太突然，连哦润吉都滚了一地。', '', '大运结局.jpg'],
  ['打胶结局', '手工课翻车，粘住的不是零件而是整个下午。', '', '打胶结局.jpg'],
  ['火车结局（上）', '月台广播响起，故事从这一站正式分岔。', '', '火车结局（上）.jpg'],
  ['火车结局（中）', '车窗外的风景倒退，车厢里的人却越坐越近。', '', '火车结局（中）.jpg'],
  ['火车结局（下）', '终于到站，手里多了几张皱巴巴的车票和一颗哦润吉。', '', '火车结局（下）.jpg'],
  ['视奸结局', '屏幕那头的目光久久没移开，你假装什么都没发现。', '', '视奸结局.jpg']
]

export const DORO_ENDINGS = RAW.map(([name, desc, gitee, gh, opp]) => ({
  name, desc, gitee: gitee || '', gh: gh || '', opp: opp || ''
}))

/** 按群号 + 日期确定性抽取：同一群同一天固定同一结局 */
export function pickDailyEnding (gid, date = new Date()) {
  const day = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
  const seed = `${gid}:${day}`
  let h = 2166136261
  for (const ch of seed) {
    h ^= ch.codePointAt(0)
    h = Math.imul(h, 16777619)
  }
  return DORO_ENDINGS[(h >>> 0) % DORO_ENDINGS.length]
}

/** 手动重抽：随机取一个 */
export function pickRandomEnding () {
  return DORO_ENDINGS[Math.floor(Math.random() * DORO_ENDINGS.length)]
}

function cachePath (key) {
  return path.join(CACHE_DIR, `${key}.img`)
}

function isImage (buf) {
  if (!buf || buf.length < 1024) return false
  const jpg = buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff
  const png = buf.slice(0, 8).toString('hex') === '89504e470d0a1a0a'
  return jpg || png
}

function readCache (key) {
  try {
    const f = cachePath(key)
    const st = fs.statSync(f)
    if (Date.now() - st.mtimeMs > CACHE_TTL) return null
    const buf = fs.readFileSync(f)
    return isImage(buf) ? buf : null
  } catch { return null }
}

function writeCache (key, buf) {
  try {
    if (!fs.existsSync(CACHE_DIR)) fs.mkdirSync(CACHE_DIR, { recursive: true })
    fs.writeFileSync(cachePath(key), buf)
    const files = fs.readdirSync(CACHE_DIR).filter(n => n.endsWith('.img'))
    if (files.length > CACHE_MAX) {
      const old = files
        .map(n => ({ n, t: fs.statSync(path.join(CACHE_DIR, n)).mtimeMs }))
        .sort((a, b) => a.t - b.t)
        .slice(0, files.length - CACHE_MAX)
      for (const o of old) { try { fs.unlinkSync(path.join(CACHE_DIR, o.n)) } catch {} }
    }
  } catch {}
}

function imageSources (ending) {
  const sources = []
  // 本地 resources/doro/ 可放同名图片覆盖外链
  const local = ending.gitee || ending.gh
  if (local) sources.push({ label: '本地资源', local: true })
  if (ending.gitee) {
    sources.push({ label: 'doroending_pic_assets（Gitee）', url: GITEE_ASSETS + ending.gitee })
    sources.push({ label: 'doroending_pic_assets（jsDelivr）', url: GH_ASSETS + ending.gitee })
  }
  if (ending.gh) {
    sources.push({ label: 'astrbot_plugin_doro_today 图库（jsDelivr）', url: GH_COMMUNITY + encodeURIComponent(ending.gh) })
    sources.push({ label: 'astrbot_plugin_doro_today 图库（GitHub）', url: GH_COMMUNITY_RAW + encodeURIComponent(ending.gh) })
  }
  if (ending.opp) {
    sources.push({ label: 'doro-today（OppenHaix）', url: GH_OPPEN + ending.opp })
  }
  return sources
}

/**
 * 获取结局图片 Buffer 与来源备注，全部失败返回 null（由上层降级纯文字）
 * @returns {Promise<{buf: Buffer, source: string}|null>}
 */
export async function fetchDoroImage (ending) {
  const key = ending.gitee || ending.gh || ending.opp
  if (!key) return null
  const cached = readCache(key)
  if (cached) return { buf: cached, source: 'doro 结局图库 / 原作者' }

  const sources = imageSources(ending)
  // 本地资源优先（同步、零延迟）
  const local = sources.find(s => s.local)
  if (local) {
    try {
      const buf = fs.readFileSync(Paths.resPath('doro', key))
      if (isImage(buf)) return { buf, source: '本地资源 / 原作者' }
    } catch {}
  }

  // 外链多源并发竞速：谁先返回可用图片就用谁，单源失败不会拖慢整条回复
  const tasks = sources.filter(s => !s.local).map(async s => {
    const buf = await HttpClient.fetchImage(s.url, { timeout: FETCH_TIMEOUT })
    if (!isImage(buf)) throw new Error('invalid image')
    return { buf, source: `${s.label} / 原作者` }
  })
  try {
    const hit = await Promise.any(tasks)
    writeCache(key, hit.buf)
    return hit
  } catch { return null }
}

export default {
  DORO_ENDINGS, pickDailyEnding, pickRandomEnding, fetchDoroImage
}
