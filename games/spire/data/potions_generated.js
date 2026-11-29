// 杀戮尖塔2 真实药水数据（自动生成，请勿手改）
// 来源：StS2 图鉴（potions.json），刷新命令：python tools/refresh_spire_data.py
// 药水槽位上限（原作 3 格）
const POTION_SLOTS = 3

const potions = {
  "AMBERGRIS": {
    name: "龙涎香", nameEn: "AMBERGRIS",
    img: "potions/ambergris.png",
    desc: "回复你最大生命值的[green]50%[/green]。在战斗中使用时，额外进行一个回合。",
    rarity: "event",
    effect: {"type": "heal", "heal": 50, "healPct": true}
  },
  "ASHWATER": {
    name: "灰水", nameEn: "ASHWATER",
    img: "potions/ashwater.png",
    desc: "[gold]消耗[/gold]你[gold]手牌[/gold]中的任意张牌。",
    rarity: "uncommon",
    effect: {"type": "special"}
  },
  "ATTACK_POTION": {
    name: "攻击药水", nameEn: "ATTACK_POTION",
    img: "potions/attack_potion.png",
    desc: "从[blue]3[/blue]张随机攻击牌中选择[blue]1[/blue]张加入你的[gold]手牌[/gold]。这张牌在本回合可以免费打出。",
    rarity: "common",
    effect: {"type": "special"}
  },
  "BEETLE_JUICE": {
    name: "甲虫汁", nameEn: "BEETLE_JUICE",
    img: "potions/beetle_juice.png",
    desc: "敌人的攻击在下[blue]4[/blue]个回合中造成的伤害减少[blue]30%[/blue]。",
    rarity: "rare",
    effect: {"type": "special"}
  },
  "BLESSING_OF_THE_FORGE": {
    name: "熔炉的祝福", nameEn: "BLESSING_OF_THE_FORGE",
    img: "potions/blessing_of_the_forge.png",
    desc: "在本场战斗中[gold]升级[/gold]你[gold]手牌[/gold]中的所有牌。",
    rarity: "uncommon",
    effect: {"type": "special"}
  },
  "BLOCK_POTION": {
    name: "格挡药水", nameEn: "BLOCK_POTION",
    img: "potions/block_potion.png",
    desc: "获得[blue]12[/blue]点[gold]格挡[/gold]。",
    rarity: "common",
    effect: {"type": "block", "block": 12}
  },
  "BLOOD_POTION": {
    name: "鲜血药水", nameEn: "BLOOD_POTION",
    img: "potions/blood_potion.png",
    desc: "回复你最大生命值的[green]20%[/green]。",
    rarity: "common",
    effect: {"type": "heal", "heal": 20, "healPct": true}
  },
  "BONE_BREW": {
    name: "骨头酿", nameEn: "BONE_BREW",
    img: "potions/bone_brew.png",
    desc: "[gold]召唤[/gold][blue]15[/blue]。",
    rarity: "uncommon",
    effect: {"type": "special"}
  },
  "BOTTLED_POTENTIAL": {
    name: "瓶装潜能", nameEn: "BOTTLED_POTENTIAL",
    img: "potions/bottled_potential.png",
    desc: "将你的所有牌洗入你的[gold]抽牌堆[/gold]。抽[blue]5[/blue]张牌。",
    rarity: "rare",
    effect: {"type": "draw", "draw": 5}
  },
  "CLARITY": {
    name: "明晰提取物", nameEn: "CLARITY",
    img: "potions/clarity.png",
    desc: "抽[blue]1[/blue]张牌。在你的下[blue]3[/blue]个回合开始时，额外抽[blue]1[/blue]张牌。",
    rarity: "uncommon",
    effect: {"type": "draw", "draw": 1}
  },
  "COLORLESS_POTION": {
    name: "无色药水", nameEn: "COLORLESS_POTION",
    img: "potions/colorless_potion.png",
    desc: "从[blue]3[/blue]张随机无色牌中选择[blue]1[/blue]张加入你的[gold]手牌[/gold]。这张牌在本回合可以免费打出。",
    rarity: "common",
    effect: {"type": "special"}
  },
  "COSMIC_CONCOCTION": {
    name: "宇宙药剂", nameEn: "COSMIC_CONCOCTION",
    img: "potions/cosmic_concoction.png",
    desc: "将[blue]3[/blue]张[gold]升级[/gold]的无色牌加入你的[gold]手牌[/gold]。",
    rarity: "rare",
    effect: {"type": "special"}
  },
  "CUNNING_POTION": {
    name: "狡诈药水", nameEn: "CUNNING_POTION",
    img: "potions/cunning_potion.png",
    desc: "将[blue]3[/blue]张[gold]小刀+[/gold]加入你的[gold]手牌[/gold]。",
    rarity: "uncommon",
    effect: {"type": "special"}
  },
  "CURE_ALL": {
    name: "痊愈药水", nameEn: "CURE_ALL",
    img: "potions/cure_all.png",
    desc: "获得[energy:1]。抽[blue]2[/blue]张牌。",
    rarity: "uncommon",
    effect: {"type": "draw", "draw": 2}
  },
  "DEXTERITY_POTION": {
    name: "敏捷药水", nameEn: "DEXTERITY_POTION",
    img: "potions/dexterity_potion.png",
    desc: "获得[blue]2[/blue]点[gold]敏捷[/gold]。",
    rarity: "common",
    effect: {"type": "power", "power": "dexterity", "amount": 2}
  },
  "DISTILLED_CHAOS": {
    name: "精炼混沌", nameEn: "DISTILLED_CHAOS",
    img: "potions/distilled_chaos.png",
    desc: "打出你[gold]抽牌堆[/gold]顶部的[blue]3[/blue]张牌。",
    rarity: "rare",
    effect: {"type": "special"}
  },
  "DROPLET_OF_PRECOGNITION": {
    name: "预知之滴", nameEn: "DROPLET_OF_PRECOGNITION",
    img: "potions/droplet_of_precognition.png",
    desc: "选择你[gold]抽牌堆[/gold]中的一张牌加入你的[gold]手牌[/gold]。",
    rarity: "rare",
    effect: {"type": "special"}
  },
  "DUPLICATOR": {
    name: "复制药水", nameEn: "DUPLICATOR",
    img: "potions/duplicator.png",
    desc: "本回合，你打出的下一张牌会额外打出一次。",
    rarity: "uncommon",
    effect: {"type": "special"}
  },
  "ENERGY_POTION": {
    name: "能量药水", nameEn: "ENERGY_POTION",
    img: "potions/energy_potion.png",
    desc: "获得[energy:2]。",
    rarity: "common",
    effect: {"type": "special"}
  },
  "ENTROPIC_BREW": {
    name: "混沌药水", nameEn: "ENTROPIC_BREW",
    img: "potions/entropic_brew.png",
    desc: "在所有空药水栏位中获得随机药水。",
    rarity: "rare",
    effect: {"type": "special"}
  },
  "ESSENCE_OF_DARKNESS": {
    name: "黑暗精华", nameEn: "ESSENCE_OF_DARKNESS",
    img: "potions/essence_of_darkness.png",
    desc: "[gold]生成[/gold]你[gold]充能球栏位[/gold]数量个[gold]黑暗[/gold]充能球。",
    rarity: "rare",
    effect: {"type": "special"}
  },
  "EXPLOSIVE_AMPOULE": {
    name: "爆炸安瓿", nameEn: "EXPLOSIVE_AMPOULE",
    img: "potions/explosive_ampoule.png",
    desc: "对所有敌人造成[blue]10[/blue]点伤害。",
    rarity: "common",
    effect: {"type": "damage", "damage": 10}
  },
  "FAIRY_IN_A_BOTTLE": {
    name: "瓶中精灵", nameEn: "FAIRY_IN_A_BOTTLE",
    img: "potions/fairy_in_a_bottle.png",
    desc: "当你的生命值将被减少至[blue]0[/blue]或以下时，改为丢弃这瓶药水，然后将你回复到你最大生命值的[blue]30%[/blue]。",
    rarity: "rare",
    effect: {"type": "heal", "heal": 30, "healPct": true}
  },
  "FIRE_POTION": {
    name: "火焰药水", nameEn: "FIRE_POTION",
    img: "potions/fire_potion.png",
    desc: "造成[blue]20[/blue]点伤害。",
    rarity: "common",
    effect: {"type": "damage", "damage": 20}
  },
  "FLEX_POTION": {
    name: "肌肉药水", nameEn: "FLEX_POTION",
    img: "potions/flex_potion.png",
    desc: "获得[blue]5[/blue]点[gold]力量[/gold]。在你的这个回合结束时，失去[blue]5[/blue]点[gold]力量[/gold]。",
    rarity: "common",
    effect: {"type": "power", "power": "strength", "amount": 5}
  },
  "FOCUS_POTION": {
    name: "集中药水", nameEn: "FOCUS_POTION",
    img: "potions/focus_potion.png",
    desc: "获得[blue]2[/blue]点[gold]集中[/gold]。",
    rarity: "common",
    effect: {"type": "power", "power": "focus", "amount": 2}
  },
  "FORTIFIER": {
    name: "固化药水", nameEn: "FORTIFIER",
    img: "potions/fortifier.png",
    desc: "将你的[gold]格挡[/gold]变为三倍。",
    rarity: "uncommon",
    effect: {"type": "special"}
  },
  "FOUL_POTION": {
    name: "污浊药水", nameEn: "FOUL_POTION",
    img: "potions/foul_potion.png",
    desc: "对所有玩家和敌人造成[blue]12[/blue]点伤害。\n也可以投掷给[gold]商人[/gold]换取[blue]100[/blue][gold]金币[/gold]。",
    rarity: "event",
    effect: {"type": "damage", "damage": 12}
  },
  "FRUIT_JUICE": {
    name: "果汁", nameEn: "FRUIT_JUICE",
    img: "potions/fruit_juice.png",
    desc: "获得[blue]5[/blue]点最大生命值。",
    rarity: "rare",
    effect: {"type": "special"}
  },
  "FYSH_OIL": {
    name: "异鱼之油", nameEn: "FYSH_OIL",
    img: "potions/fysh_oil.png",
    desc: "获得[blue]1[/blue]点[gold]力量[/gold]和[blue]1[/blue]点[gold]敏捷[/gold]。",
    rarity: "uncommon",
    effect: {"type": "power", "power": "strength", "amount": 1}
  },
  "GAMBLERS_BREW": {
    name: "赌徒特酿", nameEn: "GAMBLERS_BREW",
    img: "potions/gamblers_brew.png",
    desc: "丢弃任意张牌，然后抽相同数量的牌。",
    rarity: "uncommon",
    effect: {"type": "special"}
  },
  "GHOST_IN_A_JAR": {
    name: "罐装幽灵", nameEn: "GHOST_IN_A_JAR",
    img: "potions/ghost_in_a_jar.png",
    desc: "获得[blue]1[/blue]层[gold]无实体[/gold]。",
    rarity: "rare",
    effect: {"type": "special"}
  },
  "GIGANTIFICATION_POTION": {
    name: "超巨化药水", nameEn: "GIGANTIFICATION_POTION",
    img: "potions/gigantification_potion.png",
    desc: "你打出的下一张攻击牌将会造成三倍伤害。",
    rarity: "rare",
    effect: {"type": "special"}
  },
  "GLOWWATER_POTION": {
    name: "发光水", nameEn: "GLOWWATER_POTION",
    img: "potions/glowwater_potion.png",
    desc: "[gold]消耗[/gold]你的[gold]手牌[/gold]。抽[blue]10[/blue]张牌。",
    rarity: "event",
    effect: {"type": "draw", "draw": 10}
  },
  "HEART_OF_IRON": {
    name: "铁心药水", nameEn: "HEART_OF_IRON",
    img: "potions/heart_of_iron.png",
    desc: "获得[blue]7[/blue]层[gold]覆甲[/gold]。",
    rarity: "uncommon",
    effect: {"type": "special"}
  },
  "KINGS_COURAGE": {
    name: "王之勇气", nameEn: "KINGS_COURAGE",
    img: "potions/kings_courage.png",
    desc: "[gold]铸造[/gold][blue]15[/blue]。",
    rarity: "uncommon",
    effect: {"type": "special"}
  },
  "LIQUID_BRONZE": {
    name: "流动铜液", nameEn: "LIQUID_BRONZE",
    img: "potions/liquid_bronze.png",
    desc: "获得[blue]3[/blue]点[gold]荆棘[/gold]。",
    rarity: "uncommon",
    effect: {"type": "special"}
  },
  "LIQUID_MEMORIES": {
    name: "液态记忆", nameEn: "LIQUID_MEMORIES",
    img: "potions/liquid_memories.png",
    desc: "将你[gold]弃牌堆[/gold]中的一张牌放入你的[gold]手牌[/gold]。这张牌在本回合可以免费打出。",
    rarity: "rare",
    effect: {"type": "special"}
  },
  "LUCKY_TONIC": {
    name: "幸运补剂", nameEn: "LUCKY_TONIC",
    img: "potions/lucky_tonic.png",
    desc: "获得[blue]1[/blue]层[gold]缓冲[/gold]。",
    rarity: "rare",
    effect: {"type": "special"}
  },
  "MAZALETHS_GIFT": {
    name: "马萨雷斯的赠礼", nameEn: "MAZALETHS_GIFT",
    img: "potions/mazaleths_gift.png",
    desc: "获得[blue]1[/blue]层[gold]仪式[/gold]。",
    rarity: "rare",
    effect: {"type": "special"}
  },
  "OROBIC_ACID": {
    name: "欧洛巴斯之酸", nameEn: "OROBIC_ACID",
    img: "potions/orobic_acid.png",
    desc: "往你的[gold]手牌[/gold]中加入一张随机攻击牌、一张随机技能牌和一张随机能力牌。这些牌在本回合免费。",
    rarity: "rare",
    effect: {"type": "special"}
  },
  "POISON_POTION": {
    name: "毒药水", nameEn: "POISON_POTION",
    img: "potions/poison_potion.png",
    desc: "给予[blue]6[/blue]层[gold]中毒[/gold]。",
    rarity: "common",
    effect: {"type": "special"}
  },
  "POT_OF_GHOULS": {
    name: "尸鬼瓮", nameEn: "POT_OF_GHOULS",
    img: "potions/pot_of_ghouls.png",
    desc: "将[blue]2[/blue]张[gold]灵魂[/gold]加入你的[gold]手牌[/gold]。",
    rarity: "rare",
    effect: {"type": "special"}
  },
  "POTION_OF_BINDING": {
    name: "缚魂药水", nameEn: "POTION_OF_BINDING",
    img: "potions/potion_of_binding.png",
    desc: "给予所有敌人[blue]1[/blue]层[gold]虚弱[/gold]和[blue]1[/blue]层[gold]易伤[/gold]。",
    rarity: "uncommon",
    effect: {"type": "special"}
  },
  "POTION_OF_CAPACITY": {
    name: "扩容药水", nameEn: "POTION_OF_CAPACITY",
    img: "potions/potion_of_capacity.png",
    desc: "获得[blue]2[/blue]个[gold]充能球栏位[/gold]。",
    rarity: "uncommon",
    effect: {"type": "special"}
  },
  "POTION_OF_DOOM": {
    name: "灾厄药水", nameEn: "POTION_OF_DOOM",
    img: "potions/potion_of_doom.png",
    desc: "给予[blue]33[/blue]层[gold]灾厄[/gold]。",
    rarity: "common",
    effect: {"type": "special"}
  },
  "POTION_SHAPED_ROCK": {
    name: "药水形状的石头", nameEn: "POTION_SHAPED_ROCK",
    img: "potions/potion_shaped_rock.png",
    desc: "造成[blue]15[/blue]点伤害。",
    rarity: "token",
    effect: {"type": "damage", "damage": 15}
  },
  "POWDERED_DEMISE": {
    name: "消亡粉末", nameEn: "POWDERED_DEMISE",
    img: "potions/powdered_demise.png",
    desc: "敌人在自身的每个回合结束时，失去[blue]9[/blue]点生命。",
    rarity: "uncommon",
    effect: {"type": "special"}
  },
  "POWER_POTION": {
    name: "能力药水", nameEn: "POWER_POTION",
    img: "potions/power_potion.png",
    desc: "从[blue]3[/blue]张随机能力牌中选择[blue]1[/blue]张加入你的[gold]手牌[/gold]。这张牌在本回合可以免费打出。",
    rarity: "common",
    effect: {"type": "special"}
  },
  "RADIANT_TINCTURE": {
    name: "明耀酊剂", nameEn: "RADIANT_TINCTURE",
    img: "potions/radiant_tincture.png",
    desc: "获得[energy:1]。在你的下[blue]3[/blue]个回合开始时，额外获得[energy:1]。",
    rarity: "uncommon",
    effect: {"type": "special"}
  },
  "REGEN_POTION": {
    name: "再生药水", nameEn: "REGEN_POTION",
    img: "potions/regen_potion.png",
    desc: "获得[green]5[/green]层[gold]再生[/gold]。",
    rarity: "uncommon",
    effect: {"type": "special"}
  },
  "SHACKLING_POTION": {
    name: "镣铐药水", nameEn: "SHACKLING_POTION",
    img: "potions/shackling_potion.png",
    desc: "所有敌人在这个回合失去[blue]7[/blue]点[gold]力量[/gold]。",
    rarity: "rare",
    effect: {"type": "special"}
  },
  "SHIP_IN_A_BOTTLE": {
    name: "瓶中船", nameEn: "SHIP_IN_A_BOTTLE",
    img: "potions/ship_in_a_bottle.png",
    desc: "获得[blue]10[/blue]点[gold]格挡[/gold]。在下个回合开始时获得[blue]10[/blue]点[gold]格挡[/gold]。",
    rarity: "rare",
    effect: {"type": "block", "block": 10}
  },
  "SKILL_POTION": {
    name: "技能药水", nameEn: "SKILL_POTION",
    img: "potions/skill_potion.png",
    desc: "从[blue]3[/blue]张随机技能牌中选择[blue]1[/blue]张加入你的[gold]手牌[/gold]。这张牌在本回合可以免费打出。",
    rarity: "common",
    effect: {"type": "special"}
  },
  "SNECKO_OIL": {
    name: "异蛇之油", nameEn: "SNECKO_OIL",
    img: "potions/snecko_oil.png",
    desc: "抽[blue]7[/blue]张牌。在本回合随机化你[gold]手牌[/gold]中所有牌的耗能。",
    rarity: "rare",
    effect: {"type": "draw", "draw": 7}
  },
  "SOLDIERS_STEW": {
    name: "士兵炖汤", nameEn: "SOLDIERS_STEW",
    img: "potions/soldiers_stew.png",
    desc: "在本场战斗中，所有名字中有“[gold]打击[/gold]”的牌获得[gold]重放[/gold]：[blue]1[/blue]。",
    rarity: "rare",
    effect: {"type": "special"}
  },
  "SPEED_POTION": {
    name: "速度药水", nameEn: "SPEED_POTION",
    img: "potions/speed_potion.png",
    desc: "获得[blue]5[/blue]点[gold]敏捷[/gold]。在你的这个回合结束时，失去[blue]5[/blue]点[gold]敏捷[/gold]。",
    rarity: "common",
    effect: {"type": "power", "power": "dexterity", "amount": 5}
  },
  "STABLE_SERUM": {
    name: "稳定血清", nameEn: "STABLE_SERUM",
    img: "potions/stable_serum.png",
    desc: "[gold]保留[/gold]你的[gold]手牌[/gold][blue]2[/blue]回合。",
    rarity: "uncommon",
    effect: {"type": "special"}
  },
  "STAR_POTION": {
    name: "星星药水", nameEn: "STAR_POTION",
    img: "potions/star_potion.png",
    desc: "获得[star:3]。",
    rarity: "common",
    effect: {"type": "special"}
  },
  "STRENGTH_POTION": {
    name: "力量药水", nameEn: "STRENGTH_POTION",
    img: "potions/strength_potion.png",
    desc: "获得[blue]2[/blue]点[gold]力量[/gold]。",
    rarity: "common",
    effect: {"type": "power", "power": "strength", "amount": 2}
  },
  "SWIFT_POTION": {
    name: "迅捷药水", nameEn: "SWIFT_POTION",
    img: "potions/swift_potion.png",
    desc: "抽[blue]3[/blue]张牌。",
    rarity: "common",
    effect: {"type": "draw", "draw": 3}
  },
  "TOUCH_OF_INSANITY": {
    name: "癫狂之触", nameEn: "TOUCH_OF_INSANITY",
    img: "potions/touch_of_insanity.png",
    desc: "选择你[gold]手牌[/gold]中的一张牌，使其在本场战斗可以免费打出。",
    rarity: "uncommon",
    effect: {"type": "special"}
  },
  "VULNERABLE_POTION": {
    name: "易伤药水", nameEn: "VULNERABLE_POTION",
    img: "potions/vulnerable_potion.png",
    desc: "给予[blue]3[/blue]层[gold]易伤[/gold]。",
    rarity: "common",
    effect: {"type": "special"}
  },
  "WEAK_POTION": {
    name: "虚弱药水", nameEn: "WEAK_POTION",
    img: "potions/weak_potion.png",
    desc: "给予[blue]3[/blue]层[gold]虚弱[/gold]。",
    rarity: "common",
    effect: {"type": "special"}
  },
}

export { POTION_SLOTS }
export default potions
