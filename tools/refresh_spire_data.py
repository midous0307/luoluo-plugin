#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
杀戮尖塔2 数据刷新工具。

官方调整卡牌/敌人数值后，跑一次这个脚本即可把插件里的数据和图片更新到最新版：

    python tools/refresh_spire_data.py

流程：
  1. 从 TuTouPower/sts2-wiki 拉取最新 cards.json / enemies.json / relics.json
  2. 重新生成 games/spire/data/*_generated.js 和 data/meta.js
  3. 下载缺失的卡图/遗物图/敌人图（已存在的自动跳过）
  4. 输出解析警告到 tools/parse_warnings.txt

生成的是「当前快照」，不是实时联网。这样游戏逻辑稳定、断网也能玩。
源数据格式或中文描述变了导致解析不出来时，看 parse_warnings.txt 再决定是否调整本脚本。
"""
import json
import os
import re
import sys
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_OUT = ROOT / 'games' / 'spire' / 'data'
IMG_OUT = ROOT / 'resources' / 'spire' / 'img'
CACHE = ROOT / 'tools' / '.cache'

RAW_BASE = 'https://raw.githubusercontent.com/TuTouPower/sts2-wiki/main/data'
IMG_BASE = 'https://image.gamersky.com/webimg13/db/sts2wiki'
UA = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0 Safari/537.36'}
TIMEOUT = 25

TYPE_MAP = {'铁甲战士': 'Ironclad', '静默猎手': 'Silent', '故障机器人': 'Defect', '无色牌': 'all', '其他': 'all'}
CAT_MAP = {'攻击': 'attack', '技能': 'skill', '能力': 'power', '诅咒': 'curse', '状态': 'status', '任务': 'task'}
RARITY_MAP = {'普通': 'common', '罕见': 'uncommon', '稀有': 'rare', '其他': 'basic'}
SKIP_CATS = {'诅咒', '状态', '任务'}
SKIP_TYPES = {'亡灵契约师', '储君', '先古之民'}
# 起始牌组依赖的核心卡，必须保留
CORE = {'BASH', 'NEUTRALIZE', 'BACKFLIP', 'ZAP', 'DUALCAST', 'GATHER', 'GATHER_LIGHT', 'SHIV'}
# 每个角色最多保留多少张卡
MAX_PER_HERO = 30

warnings = []


def js(s):
    return json.dumps(s or '', ensure_ascii=False)


def download(url, dest, binary=False):
    for _ in range(3):
        try:
            req = urllib.request.Request(url, headers=UA)
            with urllib.request.urlopen(req, timeout=TIMEOUT) as r:
                data = r.read()
            if len(data) < 100:
                return False
            dest.parent.mkdir(parents=True, exist_ok=True)
            with open(dest, 'wb' if binary else 'w', **({} if binary else {'encoding': 'utf-8'})) as f:
                f.write(data if binary else data.decode('utf-8'))
            return True
        except Exception:
            pass
    return False


def load_json(name):
    dest = CACHE / name
    url = f'{RAW_BASE}/{name}'
    print(f'[fetch] {name}')
    if not download(url, dest):
        if dest.exists():
            print(f'[warn] 拉取失败，沿用本地缓存 {name}')
        else:
            raise RuntimeError(f'无法下载 {name}，请检查网络')
    return json.load(open(dest, encoding='utf-8'))


def source_commit():
    """尽量记录源仓库 commit，失败就用当天时间当版本号"""
    try:
        req = urllib.request.Request(
            'https://api.github.com/repos/TuTouPower/sts2-wiki/commits/main',
            headers={**UA, 'Accept': 'application/vnd.github+json'})
        with urllib.request.urlopen(req, timeout=TIMEOUT) as r:
            return json.load(r)['sha'][:12]
    except Exception:
        return None


# ---------- 卡牌 ----------
def parse_cost(c):
    m = re.match(r'^(\d+)', str(c.get('upgradeCost') or ''))
    return int(m.group(1)) if m else 1


def parse_effect(c, en):
    desc = c.get('description') or ''
    eff = {'type': 'special'}
    damage_all = re.search(r'对所有敌人造成(\d+)点伤害', desc)
    damage = re.search(r'造成(\d+)点伤害', desc)
    block = re.search(r'获得(\d+)点格挡', desc)
    draw = re.search(r'抽(\d+)张牌', desc)
    energy = re.search(r'获得(\d+)点能量', desc)

    if damage_all:
        eff = {'type': 'attackAll', 'damage': int(damage_all.group(1))}
    elif damage:
        eff = {'type': 'attack', 'damage': int(damage.group(1))}

    multihit = re.search(r'(\d+)次', desc)
    if multihit and eff['type'] == 'attack':
        eff['hits'] = min(int(multihit.group(1)), 5)

    if block:
        if eff['type'] == 'special':
            eff = {'type': 'block', 'block': int(block.group(1))}
        else:
            eff['block'] = int(block.group(1))
    if draw:
        if eff['type'] == 'special':
            eff = {'type': 'draw', 'draw': int(draw.group(1))}
        else:
            eff['draw'] = int(draw.group(1))
    if energy:
        eff['energy'] = int(energy.group(1))

    for kw, key in [('力量', 'strength'), ('敏捷', 'dexterity'), ('虚弱', 'weak'),
                    ('易伤', 'vulnerable'), ('中毒', 'poison'), ('荆棘', 'thorns')]:
        m = re.search(r'(\d+)层' + kw, desc)
        if m:
            eff[key] = int(m.group(1))

    if '消耗' in desc:
        eff['exhaust'] = True

    # 描述像攻击却没解析出伤害，说明官方换了说法，提醒人工检查
    if '造成' in desc and '伤害' in desc and 'damage' not in eff:
        warnings.append(f'卡牌 {en} 描述含伤害但未解析出数值：{desc[:70]}')
    return eff


def gen_cards(cards):
    pool = {}
    for c in cards:
        cat, typ = c.get('category'), c.get('type')
        if cat in SKIP_CATS or typ in SKIP_TYPES or not c.get('enName'):
            continue
        pool.setdefault(TYPE_MAP.get(typ, 'all'), []).append(c)

    out = ['// 杀戮尖塔2 真实卡牌数据（自动生成，请勿手改）',
           '// 来源：TuTouPower/sts2-wiki，刷新命令：python tools/refresh_spire_data.py',
           'const cards = {']
    img_tasks = []
    count = 0

    for hero, items in pool.items():
        items = sorted(items, key=lambda x: (x.get('rarity') != '普通', -(x.get('avgWinRate') or 0)))
        core = [c for c in items if c['enName'] in CORE]
        rest = [c for c in items if c['enName'] not in CORE]
        seen = set()
        for c in core + rest:
            en = c['enName']
            if en in seen or len(seen) >= MAX_PER_HERO:
                continue
            seen.add(en)
            img_name = en.lower().replace(' ', '_')
            out += [
                f'  {js(en)}: {{',
                f'    name: {js(c.get("zhName"))}, nameEn: {js(en)}, cost: {parse_cost(c)},',
                f'    type: {js(CAT_MAP.get(c.get("category"), "skill"))}, rarity: {js(RARITY_MAP.get(c.get("rarity"), "common"))}, hero: {js(hero)},',
                f'    img: {js("cards/" + img_name + ".png")},',
                f'    desc: {js((c.get("description") or "").strip())},',
                f'    upgradeDesc: {js((c.get("upgradeDescription") or "").strip())},',
                f'    effect: {json.dumps(parse_effect(c, en), ensure_ascii=False)}',
                '  },'
            ]
            img_tasks.append((f'{IMG_BASE}/card/{urllib.parse.quote(en)}.png', IMG_OUT / 'cards' / f'{img_name}.png'))
            count += 1

    out += ['}', '', 'export default cards', '',
            'export function getCard (id) { return cards[id] || null }',
            'export function getCardsByHero (hero) {',
            "  return Object.entries(cards).filter(([id, c]) => c.hero === hero || c.hero === 'all').map(([id, c]) => ({ id, ...c }))",
            '}']
    (DATA_OUT / 'cards_generated.js').write_text('\n'.join(out), encoding='utf-8')
    print(f'[gen] cards={count}')
    return count, img_tasks


# ---------- 遗物 ----------
def gen_relics(relics):
    out = ['// 杀戮尖塔2 真实遗物数据（自动生成，请勿手改）', 'const relics = {']
    img_tasks = []
    count = 0
    for r in relics:
        en, zh = r.get('enName'), r.get('zhName')
        if not en or not zh:
            continue
        desc = r.get('effect') or ''
        eff = {'type': 'passive'}
        m = re.search(r'获得(\d+)点', desc)
        if m:
            eff = {'type': 'startPower', 'amount': int(m.group(1))}
        if '战斗开始' in desc:
            eff['trigger'] = 'battleStart'
        if '回复' in desc or '治疗' in desc:
            eff['type'] = 'heal'
        out += [
            f'  {js(en)}: {{',
            f'    name: {js(zh)}, nameEn: {js(en)},',
            f'    img: {js("relics/" + en.lower() + ".png")},',
            f'    desc: {js(desc)}, effect: {json.dumps(eff, ensure_ascii=False)}',
            '  },'
        ]
        img_tasks.append((f'{IMG_BASE}/relic/{urllib.parse.quote(en)}.png', IMG_OUT / 'relics' / f'{en.lower()}.png'))
        count += 1
    out += ['}', '', 'export default relics', '',
            'export function getRelic (id) { return relics[id] || null }']
    (DATA_OUT / 'relics_generated.js').write_text('\n'.join(out), encoding='utf-8')
    print(f'[gen] relics={count}')
    return count, img_tasks


# ---------- 敌人 ----------
def gen_enemies(enemies):
    out = ['// 杀戮尖塔2 真实敌人数据（自动生成，请勿手改）', 'const enemies = {']
    img_tasks = []
    count = 0
    for e in enemies:
        en = e.get('enName')
        if not en:
            continue
        blood = e.get('blood') or '20-25'
        nums = re.findall(r'\d+', blood)
        hp = [int(nums[0]), int(nums[-1])] if len(nums) >= 2 else [20, 25]
        tp = e.get('enemyType') or e.get('type') or ''
        etype = 'elite' if '精英' in tp else ('boss' if '首领' in tp or 'BOSS' in tp.upper() else 'normal')
        act = (int(e.get('id') or 0) % 3) + 1

        moves = []
        for line in (e.get('action') or '').split('\n'):
            line = line.strip()
            if not line:
                continue
            dmg = re.search(r'造成(\d+)点伤害', line)
            times = re.search(r'(\d+)次', line)
            block = re.search(r'获得(\d+)点格挡', line)
            move = {'name': line.split('：')[0].strip()[:12] or '攻击',
                    'intent': 'attack' if dmg else 'buff'}
            if dmg:
                move['damage'] = int(dmg.group(1))
                if times:
                    move['times'] = min(int(times.group(1)), 5)
            if block:
                move['block'] = int(block.group(1))
            if not dmg and not block:
                move['strength'] = 2
            moves.append(move)
            if len(moves) >= 4:
                break
        if not moves:
            moves = [{'name': '攻击', 'damage': 8, 'intent': 'attack'}]

        out += [
            f'  {js(en)}: {{',
            f'    name: {js(e.get("zhName"))}, nameEn: {js(en)},',
            f'    hp: {json.dumps(hp)}, act: {act}, type: {js(etype)},',
            f'    img: {js("enemies/" + en.lower() + ".png")},',
            f'    moves: {json.dumps(moves, ensure_ascii=False)}',
            '  },'
        ]
        img_tasks.append((f'{IMG_BASE}/boss/{urllib.parse.quote(en)}.png', IMG_OUT / 'enemies' / f'{en.lower()}.png'))
        count += 1
    out += ['}', '', 'export default enemies', '',
            'export function getEnemy (id) { return enemies[id] || null }',
            'export function getEnemiesByAct (act, type) {',
            '  return Object.entries(enemies).filter(([id, e]) => e.act === act && (!type || e.type === type)).map(([id, e]) => ({ id, ...e }))',
            '}']
    (DATA_OUT / 'enemies_generated.js').write_text('\n'.join(out), encoding='utf-8')
    print(f'[gen] enemies={count}')
    return count, img_tasks


# ---------- 图片 ----------
def fetch_images(tasks):
    todo = [(url, path) for url, path in tasks
            if not (path.exists() and path.stat().st_size > 100)]
    if not todo:
        print('[images] 全部已存在，跳过')
        return
    print(f'[images] 需要下载 {len(todo)} 张')

    def work(item):
        url, path = item
        for _ in range(3):
            try:
                req = urllib.request.Request(url, headers=UA)
                with urllib.request.urlopen(req, timeout=TIMEOUT) as r:
                    data = r.read()
                if len(data) < 100:
                    return False
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_bytes(data)
                return True
            except Exception:
                pass
        return False

    ok, failed = 0, []
    with ThreadPoolExecutor(max_workers=12) as ex:
        futures = {ex.submit(work, t): t for t in todo}
        for fut in as_completed(futures):
            if fut.result():
                ok += 1
            else:
                failed.append(futures[fut][1].name)
    print(f'[images] 成功 {ok}/{len(todo)}，失败 {len(failed)}（源站没有对应图片时属正常）')


def main():
    CACHE.mkdir(parents=True, exist_ok=True)
    DATA_OUT.mkdir(parents=True, exist_ok=True)
    commit = source_commit()
    cards = load_json('cards.json')
    relics = load_json('relics.json')
    enemies = load_json('enemies.json')

    n_cards, img1 = gen_cards(cards)
    n_relics, img2 = gen_relics(relics)
    n_enemies, img3 = gen_enemies(enemies)

    now = datetime.now(timezone(timedelta(hours=8))).strftime('%Y-%m-%d %H:%M:%S UTC+8')
    meta = [
        '// 杀戮尖塔2 数据快照信息，由 tools/refresh_spire_data.py 自动生成',
        'export const meta = {',
        f"  source: 'TuTouPower/sts2-wiki',",
        f'  sourceCommit: {js(commit or "unknown")},',
        f'  generatedAt: {js(now)},',
        f'  cards: {n_cards}, relics: {n_relics}, enemies: {n_enemies}',
        '}',
        '',
        'export default meta'
    ]
    (DATA_OUT / 'meta.js').write_text('\n'.join(meta), encoding='utf-8')

    if '--no-images' in sys.argv:
        print('[images] 指定了 --no-images，跳过图片下载')
    else:
        fetch_images(img1 + img2 + img3)

    warn_file = ROOT / 'tools' / 'parse_warnings.txt'
    warn_file.write_text('\n'.join(warnings) if warnings else '无解析警告\n', encoding='utf-8')
    print(f'[meta] commit={commit or "unknown"} cards={n_cards} relics={n_relics} enemies={n_enemies}')
    print(f'[warn] {len(warnings)} 条解析警告 → tools/parse_warnings.txt')
    print('[done] 数据刷新完成。改动数据文件后记得提交 git。')


if __name__ == '__main__':
    try:
        main()
    except Exception as e:
        print(f'[error] {e}', file=sys.stderr)
        sys.exit(1)
