// 杀戮尖塔2 真实卡牌数据（自动生成，请勿手改）
// 来源：TuTouPower/sts2-wiki，刷新命令：python tools/refresh_spire_data.py
const cards = {
  "BACKFLIP": {
    name: "后空翻", nameEn: "BACKFLIP", cost: 1,
    type: "skill", rarity: "common", hero: "Silent",
    img: "cards/backflip.png",
    desc: "获得5点格挡。 抽2张牌。",
    upgradeDesc: "【后空翻+】获得8点格挡。 抽2张牌。",
    effect: {"type": "block", "block": 5, "draw": 2}
  },
  "NEUTRALIZE": {
    name: "中和", nameEn: "NEUTRALIZE", cost: 0,
    type: "attack", rarity: "common", hero: "Silent",
    img: "cards/neutralize.png",
    desc: "造成3点伤害。 给予1层虚弱。",
    upgradeDesc: "【中和+】造成4点伤害。 给予2层虚弱。",
    effect: {"type": "attack", "damage": 3, "weak": 1}
  },
  "PIERCING_WAIL": {
    name: "尖啸", nameEn: "PIERCING_WAIL", cost: 1,
    type: "skill", rarity: "common", hero: "Silent",
    img: "cards/piercing_wail.png",
    desc: "所有敌人在本回合失去6点力量。",
    upgradeDesc: "【尖啸+】所有敌人在本回合失去8点力量。",
    effect: {"type": "special"}
  },
  "PREPARED": {
    name: "早有准备", nameEn: "PREPARED", cost: 0,
    type: "skill", rarity: "common", hero: "Silent",
    img: "cards/prepared.png",
    desc: "抽1张牌。 丢弃1张牌。",
    upgradeDesc: "【早有准备+】抽2张牌。 丢弃2张牌。",
    effect: {"type": "draw", "draw": 1}
  },
  "UNTOUCHABLE": {
    name: "触不可及", nameEn: "UNTOUCHABLE", cost: 2,
    type: "skill", rarity: "common", hero: "Silent",
    img: "cards/untouchable.png",
    desc: "奇巧。获得6点格挡。",
    upgradeDesc: "【触不可及+】奇巧。获得9点格挡。",
    effect: {"type": "block", "block": 6}
  },
  "DODGE_AND_ROLL": {
    name: "闪躲翻滚", nameEn: "DODGE_AND_ROLL", cost: 1,
    type: "skill", rarity: "common", hero: "Silent",
    img: "cards/dodge_and_roll.png",
    desc: "获得4点格挡。 在下个回合，获得4点格挡。",
    upgradeDesc: "【闪躲翻滚+】获得6点格挡。 在下个回合，获得6点格挡。",
    effect: {"type": "block", "block": 4}
  },
  "DEFLECT": {
    name: "偏折", nameEn: "DEFLECT", cost: 0,
    type: "skill", rarity: "common", hero: "Silent",
    img: "cards/deflect.png",
    desc: "获得4点格挡。",
    upgradeDesc: "【偏折+】获得7点格挡。",
    effect: {"type": "block", "block": 4}
  },
  "CLOAK_AND_DAGGER": {
    name: "斗篷与匕首", nameEn: "CLOAK_AND_DAGGER", cost: 1,
    type: "skill", rarity: "common", hero: "Silent",
    img: "cards/cloak_and_dagger.png",
    desc: "获得6点格挡。 将1张小刀添加到你的手牌。",
    upgradeDesc: "【斗篷与匕首+】获得6点格挡。 将2张小刀添加到你的手牌。",
    effect: {"type": "block", "block": 6}
  },
  "LEADING_STRIKE": {
    name: "先制打击", nameEn: "LEADING_STRIKE", cost: 1,
    type: "attack", rarity: "common", hero: "Silent",
    img: "cards/leading_strike.png",
    desc: "造成3点伤害。 将2张小刀加入你的手牌。",
    upgradeDesc: "【先制打击+】造成6点伤害。 将2张小刀加入你的手牌。",
    effect: {"type": "attack", "damage": 3}
  },
  "BLADE_DANCE": {
    name: "刀刃之舞", nameEn: "BLADE_DANCE", cost: 1,
    type: "skill", rarity: "common", hero: "Silent",
    img: "cards/blade_dance.png",
    desc: "添加3张小刀到你的手牌。消耗。",
    upgradeDesc: "【刀刃之舞+】添加4张小刀到你的手牌。消耗。",
    effect: {"type": "special", "exhaust": true}
  },
  "ANTICIPATE": {
    name: "预判", nameEn: "ANTICIPATE", cost: 0,
    type: "skill", rarity: "common", hero: "Silent",
    img: "cards/anticipate.png",
    desc: "在本回合获得2点敏捷。",
    upgradeDesc: "【预判+】在本回合获得3点敏捷。",
    effect: {"type": "special"}
  },
  "SNAKEBITE": {
    name: "蛇咬", nameEn: "SNAKEBITE", cost: 2,
    type: "skill", rarity: "common", hero: "Silent",
    img: "cards/snakebite.png",
    desc: "给予7层中毒。",
    upgradeDesc: "【蛇咬+】给予10层中毒。",
    effect: {"type": "special", "poison": 7}
  },
  "RICOCHET": {
    name: "连续反弹", nameEn: "RICOCHET", cost: 2,
    type: "attack", rarity: "common", hero: "Silent",
    img: "cards/ricochet.png",
    desc: "奇巧。随机对敌人造成3点伤害4次。",
    upgradeDesc: "【连续反弹+】奇巧。随机对敌人造成3点伤害5次。",
    effect: {"type": "attack", "damage": 3, "hits": 4}
  },
  "SUCKER_PUNCH": {
    name: "突然一拳", nameEn: "SUCKER_PUNCH", cost: 1,
    type: "attack", rarity: "common", hero: "Silent",
    img: "cards/sucker_punch.png",
    desc: "造成8点伤害。 给予1层虚弱。",
    upgradeDesc: "【突然一拳+】造成10点伤害。 给予2层虚弱。",
    effect: {"type": "attack", "damage": 8, "weak": 1}
  },
  "DEADLY_POISON": {
    name: "致命毒药", nameEn: "DEADLY_POISON", cost: 1,
    type: "skill", rarity: "common", hero: "Silent",
    img: "cards/deadly_poison.png",
    desc: "给予5层中毒。",
    upgradeDesc: "【致命毒药+】给予7层中毒。",
    effect: {"type": "special", "poison": 5}
  },
  "DAGGER_THROW": {
    name: "投掷匕首", nameEn: "DAGGER_THROW", cost: 1,
    type: "attack", rarity: "common", hero: "Silent",
    img: "cards/dagger_throw.png",
    desc: "造成9点伤害。 抽1张牌。 丢弃一张牌。",
    upgradeDesc: "【投掷匕首+】造成12点伤害。 抽1张牌。 丢弃一张牌。",
    effect: {"type": "attack", "damage": 9, "draw": 1}
  },
  "FLICK_FLACK": {
    name: "翻越撑击", nameEn: "FLICK_FLACK", cost: 1,
    type: "attack", rarity: "common", hero: "Silent",
    img: "cards/flick_flack.png",
    desc: "奇巧。对所有敌人造成6点伤害。",
    upgradeDesc: "【翻越撑击+】奇巧。对所有敌人造成8点伤害。",
    effect: {"type": "attackAll", "damage": 6}
  },
  "SLICE": {
    name: "切割", nameEn: "SLICE", cost: 0,
    type: "attack", rarity: "common", hero: "Silent",
    img: "cards/slice.png",
    desc: "造成6点伤害。",
    upgradeDesc: "【切割+】造成9点伤害。",
    effect: {"type": "attack", "damage": 6}
  },
  "DAGGER_SPRAY": {
    name: "匕首雨", nameEn: "DAGGER_SPRAY", cost: 1,
    type: "attack", rarity: "common", hero: "Silent",
    img: "cards/dagger_spray.png",
    desc: "对所有敌人造成4点伤害两次。",
    upgradeDesc: "【匕首雨+】对所有敌人造成6点伤害两次。",
    effect: {"type": "attackAll", "damage": 4}
  },
  "POISONED_STAB": {
    name: "带毒刺击", nameEn: "POISONED_STAB", cost: 1,
    type: "attack", rarity: "common", hero: "Silent",
    img: "cards/poisoned_stab.png",
    desc: "造成6点伤害。 给予3层中毒。",
    upgradeDesc: "【带毒刺击+】造成8点伤害。 给予4层中毒。",
    effect: {"type": "attack", "damage": 6, "poison": 3}
  },
  "SURVIVOR": {
    name: "生存者", nameEn: "SURVIVOR", cost: 1,
    type: "skill", rarity: "common", hero: "Silent",
    img: "cards/survivor.png",
    desc: "获得8点格挡。 丢弃1张牌。",
    upgradeDesc: "【生存者+】获得11点格挡。 丢弃1张牌。",
    effect: {"type": "block", "block": 8}
  },
  "DEFEND_SILENT": {
    name: "防御", nameEn: "DEFEND_SILENT", cost: 1,
    type: "skill", rarity: "common", hero: "Silent",
    img: "cards/defend_silent.png",
    desc: "获得5点格挡。",
    upgradeDesc: "【防御+】获得8点格挡。",
    effect: {"type": "block", "block": 5}
  },
  "STRIKE_SILENT": {
    name: "打击", nameEn: "STRIKE_SILENT", cost: 1,
    type: "attack", rarity: "common", hero: "Silent",
    img: "cards/strike_silent.png",
    desc: "造成6点伤害。",
    upgradeDesc: "【打击+】造成9点伤害。",
    effect: {"type": "attack", "damage": 6}
  },
  "SNEAKY": {
    name: "鬼祟", nameEn: "SNEAKY", cost: 2,
    type: "power", rarity: "rare", hero: "Silent",
    img: "cards/sneaky.png",
    desc: "每当其他玩家攻击一名敌人时，获得1点格挡。",
    upgradeDesc: "【鬼祟+】每当其他玩家攻击一名敌人时，获得2点格挡。",
    effect: {"type": "block", "block": 1}
  },
  "FLANKING": {
    name: "夹击", nameEn: "FLANKING", cost: 2,
    type: "skill", rarity: "uncommon", hero: "Silent",
    img: "cards/flanking.png",
    desc: "一名敌人在本回合受到的来自其他玩家的伤害翻倍。",
    upgradeDesc: "【夹击+】消耗变为1。 一名敌人在本回合受到的来自其他玩家的伤害翻倍。",
    effect: {"type": "special"}
  },
  "AFTERIMAGE": {
    name: "余像", nameEn: "AFTERIMAGE", cost: 1,
    type: "power", rarity: "rare", hero: "Silent",
    img: "cards/afterimage.png",
    desc: "你每打出一张牌，都获得1点格挡。",
    upgradeDesc: "【余像+】固有。 你每打出一张牌，都获得1点格挡。",
    effect: {"type": "block", "block": 1}
  },
  "ADRENALINE": {
    name: "肾上腺素", nameEn: "ADRENALINE", cost: 0,
    type: "skill", rarity: "rare", hero: "Silent",
    img: "cards/adrenaline.png",
    desc: "获得1点能量。 抽2张牌。",
    upgradeDesc: "【肾上腺素+】获得2点能量。 抽2张牌。",
    effect: {"type": "draw", "draw": 2, "energy": 1}
  },
  "TRACKING": {
    name: "跟踪", nameEn: "TRACKING", cost: 2,
    type: "power", rarity: "rare", hero: "Silent",
    img: "cards/tracking.png",
    desc: "有虚弱状态的敌人，所受的攻击伤害翻倍。",
    upgradeDesc: "【跟踪+】消耗变为1。 有虚弱状态的敌人，所受的攻击伤害翻倍。",
    effect: {"type": "special"}
  },
  "ABRASIVE": {
    name: "磨蚀", nameEn: "ABRASIVE", cost: 3,
    type: "power", rarity: "rare", hero: "Silent",
    img: "cards/abrasive.png",
    desc: "获得1点敏捷。 获得4点荆棘。",
    upgradeDesc: "【磨蚀+】获得1点敏捷。 获得6点荆棘。",
    effect: {"type": "special"}
  },
  "TOOLS_OF_THE_TRADE": {
    name: "必备工具", nameEn: "TOOLS_OF_THE_TRADE", cost: 1,
    type: "power", rarity: "rare", hero: "Silent",
    img: "cards/tools_of_the_trade.png",
    desc: "在你的回合开始时，抽1张牌，丢弃1张牌。",
    upgradeDesc: "【必备工具+】消耗变为0。 在你的回合开始时，抽1张牌，丢弃1张牌。",
    effect: {"type": "draw", "draw": 1}
  },
  "ZAP": {
    name: "电击", nameEn: "ZAP", cost: 1,
    type: "skill", rarity: "common", hero: "Defect",
    img: "cards/zap.png",
    desc: "生成1个闪电充能球。",
    upgradeDesc: "【电击+】消耗变为0。 生成1个闪电充能球。",
    effect: {"type": "special"}
  },
  "DUALCAST": {
    name: "双重释放", nameEn: "DUALCAST", cost: 1,
    type: "skill", rarity: "common", hero: "Defect",
    img: "cards/dualcast.png",
    desc: "激发你最右侧的充能球两次。",
    upgradeDesc: "【双重释放+】消耗变为0。 激发你最右侧的充能球两次。",
    effect: {"type": "special"}
  },
  "COMPILE_DRIVER": {
    name: "编译冲击", nameEn: "COMPILE_DRIVER", cost: 1,
    type: "attack", rarity: "common", hero: "Defect",
    img: "cards/compile_driver.png",
    desc: "造成7点伤害。 你每有一种不同的充能球，就抽一张牌。",
    upgradeDesc: "【编译冲击+】造成10点伤害。 你每有一种不同的充能球，就抽一张牌。",
    effect: {"type": "attack", "damage": 7}
  },
  "HOLOGRAM": {
    name: "全息影像", nameEn: "HOLOGRAM", cost: 1,
    type: "skill", rarity: "common", hero: "Defect",
    img: "cards/hologram.png",
    desc: "获得3点格挡。 将弃牌堆中的一张牌放入你的手牌。",
    upgradeDesc: "【全息影像+】移除消耗。 获得5点格挡。 将弃牌堆中的一张牌放入你的手牌。",
    effect: {"type": "block", "block": 3}
  },
  "COOLHEADED": {
    name: "冷静头脑", nameEn: "COOLHEADED", cost: 1,
    type: "skill", rarity: "common", hero: "Defect",
    img: "cards/coolheaded.png",
    desc: "生成1个冰霜充能球。 抽1张牌。",
    upgradeDesc: "【冷静头脑+】生成1个冰霜充能球。 抽2张牌。",
    effect: {"type": "draw", "draw": 1}
  },
  "TURBO": {
    name: "内核加速", nameEn: "TURBO", cost: 0,
    type: "skill", rarity: "common", hero: "Defect",
    img: "cards/turbo.png",
    desc: "获得2点能量。 将一张虚空加入你的弃牌堆。",
    upgradeDesc: "【内核加速+】获得3点能量。 将一张虚空加入你的弃牌堆。",
    effect: {"type": "special", "energy": 2}
  },
  "HOTFIX": {
    name: "热修复", nameEn: "HOTFIX", cost: 0,
    type: "skill", rarity: "common", hero: "Defect",
    img: "cards/hotfix.png",
    desc: "在本回合获得2点集中。消耗。",
    upgradeDesc: "【热修复+】移除消耗。在本回合获得2点集中。",
    effect: {"type": "special", "exhaust": true}
  },
  "GO_FOR_THE_EYES": {
    name: "眼部攻击", nameEn: "GO_FOR_THE_EYES", cost: 0,
    type: "attack", rarity: "common", hero: "Defect",
    img: "cards/go_for_the_eyes.png",
    desc: "造成3点伤害。 如果敌人的意图是攻击，则给予1层虚弱。",
    upgradeDesc: "【眼部攻击+】造成4点伤害。 如果敌人的意图是攻击，则给予2层虚弱。",
    effect: {"type": "attack", "damage": 3, "weak": 1}
  },
  "BOOST_AWAY": {
    name: "高速脱离", nameEn: "BOOST_AWAY", cost: 0,
    type: "skill", rarity: "common", hero: "Defect",
    img: "cards/boost_away.png",
    desc: "获得6点格挡。 将一张眩晕添加到你的弃牌堆中。",
    upgradeDesc: "【高速脱离+】获得9点格挡。 将一张眩晕添加到你的弃牌堆中。",
    effect: {"type": "block", "block": 6}
  },
  "BEAM_CELL": {
    name: "光束射线", nameEn: "BEAM_CELL", cost: 0,
    type: "attack", rarity: "common", hero: "Defect",
    img: "cards/beam_cell.png",
    desc: "造成3点伤害。 给予1层易伤。",
    upgradeDesc: "【光束射线+】造成4点伤害。 给予2层易伤。",
    effect: {"type": "attack", "damage": 3, "vulnerable": 1}
  },
  "GUNK_UP": {
    name: "污秽攻击", nameEn: "GUNK_UP", cost: 1,
    type: "attack", rarity: "common", hero: "Defect",
    img: "cards/gunk_up.png",
    desc: "造成4点伤害3次。 在你的弃牌堆中加入一张黏液。",
    upgradeDesc: "【污秽攻击+】造成5点伤害3次。 在你的弃牌堆中加入一张黏液。",
    effect: {"type": "attack", "damage": 4, "hits": 3}
  },
  "LIGHTNING_ROD": {
    name: "引雷针", nameEn: "LIGHTNING_ROD", cost: 1,
    type: "skill", rarity: "common", hero: "Defect",
    img: "cards/lightning_rod.png",
    desc: "获得4点格挡。 在下2个回合开始时,生成1个闪电充能球。",
    upgradeDesc: "【引雷针+】获得7点格挡。 在下2个回合开始时,生成1个闪电充能球。",
    effect: {"type": "block", "block": 4}
  },
  "COLD_SNAP": {
    name: "寒流", nameEn: "COLD_SNAP", cost: 1,
    type: "attack", rarity: "common", hero: "Defect",
    img: "cards/cold_snap.png",
    desc: "造成6点伤害。 生成1个冰霜充能球。",
    upgradeDesc: "【寒流+】造成9点伤害。 生成1个冰霜充能球。",
    effect: {"type": "attack", "damage": 6}
  },
  "CHARGE_BATTERY": {
    name: "充电", nameEn: "CHARGE_BATTERY", cost: 1,
    type: "skill", rarity: "common", hero: "Defect",
    img: "cards/charge_battery.png",
    desc: "获得7点格挡。 在下个回合获得1点能量。",
    upgradeDesc: "【充电+】获得10点格挡。 在下个回合获得1点能量。",
    effect: {"type": "block", "block": 7, "energy": 1}
  },
  "FOCUSED_STRIKE": {
    name: "集中打击", nameEn: "FOCUSED_STRIKE", cost: 1,
    type: "attack", rarity: "common", hero: "Defect",
    img: "cards/focused_strike.png",
    desc: "造成9点伤害。 在本回合获得1点集中。",
    upgradeDesc: "【集中打击+】造成11点伤害。 在本回合获得2点集中。",
    effect: {"type": "attack", "damage": 9}
  },
  "BARRAGE": {
    name: "弹幕齐射", nameEn: "BARRAGE", cost: 1,
    type: "attack", rarity: "common", hero: "Defect",
    img: "cards/barrage.png",
    desc: "当前每有一个充能球，造成5点伤害。",
    upgradeDesc: "【弹幕齐射+】当前每有一个充能球，造成7点伤害。",
    effect: {"type": "attack", "damage": 5}
  },
  "UPROAR": {
    name: "骚动", nameEn: "UPROAR", cost: 2,
    type: "attack", rarity: "common", hero: "Defect",
    img: "cards/uproar.png",
    desc: "造成6点伤害两次。 随机打出你的抽牌堆中的1张攻击牌。",
    upgradeDesc: "【骚动+】造成8点伤害两次。 随机打出你的抽牌堆中的1张攻击牌。",
    effect: {"type": "attack", "damage": 6}
  },
  "CLAW": {
    name: "爪击", nameEn: "CLAW", cost: 0,
    type: "attack", rarity: "common", hero: "Defect",
    img: "cards/claw.png",
    desc: "造成3点伤害。 本场战斗中所有爪击卡牌的伤害增加2点。",
    upgradeDesc: "【爪击+】造成4点伤害。 本场战斗中所有爪击卡牌的伤害增加3点。",
    effect: {"type": "attack", "damage": 3}
  },
  "LEAP": {
    name: "飞跃", nameEn: "LEAP", cost: 1,
    type: "skill", rarity: "common", hero: "Defect",
    img: "cards/leap.png",
    desc: "获得9点格挡。",
    upgradeDesc: "【飞跃+】获得12点格挡。",
    effect: {"type": "block", "block": 9}
  },
  "BALL_LIGHTNING": {
    name: "球状闪电", nameEn: "BALL_LIGHTNING", cost: 1,
    type: "attack", rarity: "common", hero: "Defect",
    img: "cards/ball_lightning.png",
    desc: "造成7点伤害。 生成1个闪电充能球。",
    upgradeDesc: "【球状闪电+】造成10点伤害。 生成1个闪电充能球。",
    effect: {"type": "attack", "damage": 7}
  },
  "SWEEPING_BEAM": {
    name: "扫荡射线", nameEn: "SWEEPING_BEAM", cost: 1,
    type: "attack", rarity: "common", hero: "Defect",
    img: "cards/sweeping_beam.png",
    desc: "对所有造成6点伤害。 抽1张牌。",
    upgradeDesc: "【扫荡射线+】对所有造成9点伤害。 抽1张牌。",
    effect: {"type": "attack", "damage": 6, "draw": 1}
  },
  "MOMENTUM_STRIKE": {
    name: "趁势打击", nameEn: "MOMENTUM_STRIKE", cost: 1,
    type: "attack", rarity: "common", hero: "Defect",
    img: "cards/momentum_strike.png",
    desc: "造成10点伤害。 这张牌的耗能降为0。",
    upgradeDesc: "【趁势打击+】造成13点伤害。 这张牌的耗能降为0。",
    effect: {"type": "attack", "damage": 10}
  },
  "DEFEND_DEFECT": {
    name: "防御", nameEn: "DEFEND_DEFECT", cost: 1,
    type: "skill", rarity: "common", hero: "Defect",
    img: "cards/defend_defect.png",
    desc: "获得5点格挡。",
    upgradeDesc: "【防御+】获得8点格挡。",
    effect: {"type": "block", "block": 5}
  },
  "STRIKE_DEFECT": {
    name: "打击", nameEn: "STRIKE_DEFECT", cost: 1,
    type: "attack", rarity: "common", hero: "Defect",
    img: "cards/strike_defect.png",
    desc: "造成6点伤害。",
    upgradeDesc: "【打击+】造成9点伤害。",
    effect: {"type": "attack", "damage": 6}
  },
  "ECHO_FORM": {
    name: "回响形态", nameEn: "ECHO_FORM", cost: 3,
    type: "power", rarity: "rare", hero: "Defect",
    img: "cards/echo_form.png",
    desc: "你每回合打出的第一张牌会被打出两次。",
    upgradeDesc: "【回响形态+】移除虚无。 你每回合打出的第一张牌会被打出两次。",
    effect: {"type": "special"}
  },
  "ALL_FOR_ONE": {
    name: "万物一心", nameEn: "ALL_FOR_ONE", cost: 2,
    type: "attack", rarity: "rare", hero: "Defect",
    img: "cards/all_for_one.png",
    desc: "造成10点伤害。 将你弃牌堆中的所有0牌放入你的手牌。",
    upgradeDesc: "【万物一心+】造成14点伤害。 将你弃牌堆中的所有0牌放入你的手牌。",
    effect: {"type": "attack", "damage": 10}
  },
  "REBOOT": {
    name: "重启", nameEn: "REBOOT", cost: 0,
    type: "skill", rarity: "rare", hero: "Defect",
    img: "cards/reboot.png",
    desc: "将你的所有未消耗的卡牌重新洗牌放入抽牌堆。 抽4张牌。",
    upgradeDesc: "【重启+】将你的所有未消耗的卡牌重新洗牌放入抽牌堆。 抽6张牌。",
    effect: {"type": "draw", "draw": 4, "exhaust": true}
  },
  "DEFRAGMENT": {
    name: "碎片整理", nameEn: "DEFRAGMENT", cost: 1,
    type: "power", rarity: "rare", hero: "Defect",
    img: "cards/defragment.png",
    desc: "获得1点集中。",
    upgradeDesc: "【碎片整理+】获得2点集中。",
    effect: {"type": "special"}
  },
  "IGNITION": {
    name: "引火", nameEn: "IGNITION", cost: 1,
    type: "skill", rarity: "rare", hero: "Defect",
    img: "cards/ignition.png",
    desc: "使另一名玩家生成等离子充能球。",
    upgradeDesc: "【引火+】移除消耗。 使另一名玩家生成等离子充能球。",
    effect: {"type": "special"}
  },
  "SUPERCRITICAL": {
    name: "超临界态", nameEn: "SUPERCRITICAL", cost: 0,
    type: "skill", rarity: "rare", hero: "Defect",
    img: "cards/supercritical.png",
    desc: "获得4点能量。消耗。",
    upgradeDesc: "【超临界态+】获得6点能量。消耗。",
    effect: {"type": "special", "energy": 4, "exhaust": true}
  },
  "BLIGHT_STRIKE": {
    name: "荒疫打击", nameEn: "BLIGHT_STRIKE", cost: 1,
    type: "attack", rarity: "common", hero: "Necrobinder",
    img: "cards/blight_strike.png",
    desc: "造成8点伤害。 给予等量于所造成伤害的灾厄。",
    upgradeDesc: "【荒疫打击+】造成10点伤害。 给予等量于所造成伤害的灾厄。",
    effect: {"type": "attack", "damage": 8, "doom": 8}
  },
  "BODYGUARD": {
    name: "护卫", nameEn: "BODYGUARD", cost: 1,
    type: "skill", rarity: "common", hero: "Necrobinder",
    img: "cards/bodyguard.png",
    desc: "召唤5。",
    upgradeDesc: "【护卫+】召唤7。",
    effect: {"type": "special", "summon": 5}
  },
  "DEFEND_NECROBINDER": {
    name: "防御", nameEn: "DEFEND_NECROBINDER", cost: 1,
    type: "skill", rarity: "common", hero: "Necrobinder",
    img: "cards/defend_necrobinder.png",
    desc: "获得5点格挡。",
    upgradeDesc: "【防御+】获得8点格挡。",
    effect: {"type": "block", "block": 5}
  },
  "STRIKE_NECROBINDER": {
    name: "打击", nameEn: "STRIKE_NECROBINDER", cost: 1,
    type: "attack", rarity: "common", hero: "Necrobinder",
    img: "cards/strike_necrobinder.png",
    desc: "造成6点伤害。",
    upgradeDesc: "【打击+】造成9点伤害。",
    effect: {"type": "attack", "damage": 6}
  },
  "GRAVEBLAST": {
    name: "坟冢爆射", nameEn: "GRAVEBLAST", cost: 1,
    type: "attack", rarity: "common", hero: "Necrobinder",
    img: "cards/graveblast.png",
    desc: "造成4点伤害。 将弃牌堆中的一张牌放入你的手牌。消耗。",
    upgradeDesc: "【坟冢爆射+】移除消耗。 造成6点伤害。 将弃牌堆中的一张牌放入你的手牌。",
    effect: {"type": "attack", "damage": 4, "exhaust": true}
  },
  "DEFY": {
    name: "违逆", nameEn: "DEFY", cost: 1,
    type: "skill", rarity: "common", hero: "Necrobinder",
    img: "cards/defy.png",
    desc: "获得6点格挡。 给予1层虚弱。",
    upgradeDesc: "【违逆+】获得9点格挡。 给予1层虚弱。",
    effect: {"type": "block", "block": 6, "weak": 1}
  },
  "INVOKE": {
    name: "唤起", nameEn: "INVOKE", cost: 1,
    type: "skill", rarity: "common", hero: "Necrobinder",
    img: "cards/invoke.png",
    desc: "在下个回合召唤2并获得2点能量。",
    upgradeDesc: "【唤起+】在下个回合召唤3并获得3点能量。",
    effect: {"type": "special", "energy": 2, "summon": 2}
  },
  "GRAVE_WARDEN": {
    name: "守墓人", nameEn: "GRAVE_WARDEN", cost: 1,
    type: "skill", rarity: "common", hero: "Necrobinder",
    img: "cards/grave_warden.png",
    desc: "获得8点格挡。 将一张灵魂放入你的抽牌堆中。",
    upgradeDesc: "【守墓人+】获得11点格挡。 将一张灵魂放入你的抽牌堆中。",
    effect: {"type": "block", "block": 8}
  },
  "SCULPTING_STRIKE": {
    name: "雕琢打击", nameEn: "SCULPTING_STRIKE", cost: 1,
    type: "attack", rarity: "common", hero: "Necrobinder",
    img: "cards/sculpting_strike.png",
    desc: "造成9点伤害。 将虚无添加至一张手牌。",
    upgradeDesc: "【雕琢打击+】造成12点伤害。 将虚无添加至一张手牌。",
    effect: {"type": "attack", "damage": 9}
  },
  "AFTERLIFE": {
    name: "来生", nameEn: "AFTERLIFE", cost: 1,
    type: "skill", rarity: "common", hero: "Necrobinder",
    img: "cards/afterlife.png",
    desc: "召唤6。",
    upgradeDesc: "【来生+】召唤9。",
    effect: {"type": "special", "summon": 6}
  },
  "WISP": {
    name: "鬼火", nameEn: "WISP", cost: 0,
    type: "skill", rarity: "common", hero: "Necrobinder",
    img: "cards/wisp.png",
    desc: "获得1点能量。消耗。",
    upgradeDesc: "【鬼火+】保留。 获得1点能量。",
    effect: {"type": "special", "energy": 1, "exhaust": true}
  },
  "SNAP": {
    name: "抓取", nameEn: "SNAP", cost: 1,
    type: "attack", rarity: "common", hero: "Necrobinder",
    img: "cards/snap.png",
    desc: "奥斯提造成7点伤害。 给手牌中的一张牌添加保留。",
    upgradeDesc: "【抓取+】奥斯提造成10点伤害。 给手牌中的一张牌添加保留。",
    effect: {"type": "attack", "damage": 7}
  },
  "FEAR": {
    name: "恐惧", nameEn: "FEAR", cost: 1,
    type: "attack", rarity: "common", hero: "Necrobinder",
    img: "cards/fear.png",
    desc: "造成7点伤害。 给予1层易伤。",
    upgradeDesc: "【恐惧+】造成8点伤害。 给予2层易伤。",
    effect: {"type": "attack", "damage": 7, "vulnerable": 1}
  },
  "SCOURGE": {
    name: "鞭打", nameEn: "SCOURGE", cost: 1,
    type: "skill", rarity: "common", hero: "Necrobinder",
    img: "cards/scourge.png",
    desc: "给予13层灾厄。 抽1张牌。",
    upgradeDesc: "【鞭打+】给予16层灾厄。 抽2张牌。",
    effect: {"type": "draw", "draw": 1, "doom": 13}
  },
  "REAP": {
    name: "收割", nameEn: "REAP", cost: 3,
    type: "attack", rarity: "common", hero: "Necrobinder",
    img: "cards/reap.png",
    desc: "造成27点伤害。",
    upgradeDesc: "【收割+】造成33点伤害。",
    effect: {"type": "attack", "damage": 27}
  },
  "FLATTEN": {
    name: "重压", nameEn: "FLATTEN", cost: 2,
    type: "attack", rarity: "common", hero: "Necrobinder",
    img: "cards/flatten.png",
    desc: "奥斯提造成12点伤害。 如果奥斯提本回合攻击过，则这张牌的费用变为0。",
    upgradeDesc: "【重压+】奥斯提造成16点伤害。 如果奥斯提本回合攻击过，则这张牌的费用变为0。",
    effect: {"type": "attack", "damage": 12}
  },
  "POKE": {
    name: "戳击", nameEn: "POKE", cost: 0,
    type: "attack", rarity: "common", hero: "Necrobinder",
    img: "cards/poke.png",
    desc: "奥斯提造成6点伤害。",
    upgradeDesc: "【戳击+】奥斯提造成9点伤害。",
    effect: {"type": "attack", "damage": 6}
  },
  "PULL_AGGRO": {
    name: "吸引仇恨", nameEn: "PULL_AGGRO", cost: 2,
    type: "skill", rarity: "common", hero: "Necrobinder",
    img: "cards/pull_aggro.png",
    desc: "召唤4。 获得7点格挡。",
    upgradeDesc: "【吸引仇恨+】召唤5。 获得9点格挡。",
    effect: {"type": "block", "block": 7, "summon": 4}
  },
  "DEFILE": {
    name: "玷污", nameEn: "DEFILE", cost: 1,
    type: "attack", rarity: "common", hero: "Necrobinder",
    img: "cards/defile.png",
    desc: "造成13点伤害。",
    upgradeDesc: "【玷污+】造成17点伤害。",
    effect: {"type": "attack", "damage": 13}
  },
  "NEGATIVE_PULSE": {
    name: "负能量脉冲", nameEn: "NEGATIVE_PULSE", cost: 1,
    type: "skill", rarity: "common", hero: "Necrobinder",
    img: "cards/negative_pulse.png",
    desc: "获得5点格挡。 给予所有敌人7层灾厄。",
    upgradeDesc: "【负能量脉冲+】获得6点格挡。 给予所有敌人11层灾厄。",
    effect: {"type": "block", "block": 5, "doom": 7}
  },
  "REAVE": {
    name: "剥夺", nameEn: "REAVE", cost: 1,
    type: "attack", rarity: "common", hero: "Necrobinder",
    img: "cards/reave.png",
    desc: "造成9点伤害。 将一张灵魂加入你的抽牌堆。",
    upgradeDesc: "【剥夺+】造成11点伤害。 将一张灵魂+加入你的抽牌堆。",
    effect: {"type": "attack", "damage": 9}
  },
  "DRAIN_POWER": {
    name: "能量汲取", nameEn: "DRAIN_POWER", cost: 1,
    type: "attack", rarity: "common", hero: "Necrobinder",
    img: "cards/drain_power.png",
    desc: "造成10点伤害。 随机升级你弃牌堆中的2张牌。",
    upgradeDesc: "【能量汲取+】造成12点伤害。 随机升级你弃牌堆中的3张牌。",
    effect: {"type": "attack", "damage": 10}
  },
  "SOW": {
    name: "播种", nameEn: "SOW", cost: 1,
    type: "attack", rarity: "common", hero: "Necrobinder",
    img: "cards/sow.png",
    desc: "对所有敌人造成8点伤害。",
    upgradeDesc: "【播种+】对所有敌人造成11点伤害。",
    effect: {"type": "attackAll", "damage": 8}
  },
  "UNLEASH": {
    name: "出击", nameEn: "UNLEASH", cost: 1,
    type: "attack", rarity: "common", hero: "Necrobinder",
    img: "cards/unleash.png",
    desc: "奥斯提造成6点伤害。 这张牌额外造成等量于奥斯提当前生命值的伤害。",
    upgradeDesc: "【出击+】奥斯提造成6点伤害。 这张牌额外造成等量于奥斯提当前生命值的伤害。",
    effect: {"type": "attack", "damage": 6}
  },
  "GLIMPSE_BEYOND": {
    name: "彼岸一瞥", nameEn: "GLIMPSE_BEYOND", cost: 1,
    type: "skill", rarity: "rare", hero: "Necrobinder",
    img: "cards/glimpse_beyond.png",
    desc: "在所有玩家的抽牌堆中加入3张灵魂。消耗。",
    upgradeDesc: "【彼岸一瞥+】在所有玩家的抽牌堆中加入4张灵魂。消耗。",
    effect: {"type": "special", "exhaust": true}
  },
  "NEUROSURGE": {
    name: "精神过载", nameEn: "NEUROSURGE", cost: 0,
    type: "power", rarity: "rare", hero: "Necrobinder",
    img: "cards/neurosurge.png",
    desc: "获得3点能量。 抽2张牌。 在你的回合开始时，给予自身3层灾厄。",
    upgradeDesc: "【精神过载+】获得4点能量。 抽2张牌。 在你的回合开始时，给予自身3层灾厄。",
    effect: {"type": "draw", "draw": 2, "energy": 3, "doom": 3}
  },
  "LEGION_OF_BONE": {
    name: "骸骨军团", nameEn: "LEGION_OF_BONE", cost: 2,
    type: "skill", rarity: "uncommon", hero: "Necrobinder",
    img: "cards/legion_of_bone.png",
    desc: "所有玩家召唤6。消耗。",
    upgradeDesc: "【骸骨军团+】所有玩家召唤8。消耗。",
    effect: {"type": "special", "summon": 6, "exhaust": true}
  },
  "SEANCE": {
    name: "降灵", nameEn: "SEANCE", cost: 1,
    type: "skill", rarity: "rare", hero: "Necrobinder",
    img: "cards/seance.png",
    desc: "将你抽牌堆中的一张牌变化为灵魂。",
    upgradeDesc: "【降灵+】消耗变为0。将你抽牌堆中的一张牌变化为灵魂。",
    effect: {"type": "special"}
  },
  "BANSHEES_CRY": {
    name: "女妖之嚎", nameEn: "BANSHEES_CRY", cost: 9,
    type: "attack", rarity: "rare", hero: "Necrobinder",
    img: "cards/banshees_cry.png",
    desc: "对所有敌人造成33点伤害。 本场战斗中每打出过一张虚无牌，此牌费用就减少2点能量。",
    upgradeDesc: "【女妖之嚎+】费用降低为7。对所有敌人造成33点伤害。 本场战斗中每打出过一张虚无牌，此牌费用就减少2点能量。",
    effect: {"type": "attackAll", "damage": 33}
  },
  "ERADICATE": {
    name: "根除", nameEn: "ERADICATE", cost: 1,
    type: "attack", rarity: "rare", hero: "Necrobinder",
    img: "cards/eradicate.png",
    desc: "造成11点伤害X次。",
    upgradeDesc: "【根除+】造成14点伤害X次。",
    effect: {"type": "attack", "damage": 11}
  },
  "BASH": {
    name: "痛击", nameEn: "BASH", cost: 2,
    type: "attack", rarity: "common", hero: "Ironclad",
    img: "cards/bash.png",
    desc: "造成8点伤害。 给予2层易伤。",
    upgradeDesc: "【痛击+】造成10点伤害。 给予3层易伤。",
    effect: {"type": "attack", "damage": 8, "vulnerable": 2}
  },
  "HAVOC": {
    name: "破灭", nameEn: "HAVOC", cost: 1,
    type: "skill", rarity: "common", hero: "Ironclad",
    img: "cards/havoc.png",
    desc: "打出抽牌堆顶部的牌并将其消耗。",
    upgradeDesc: "【破灭+】消耗变为0。 打出抽牌堆顶部的牌并将其消耗。",
    effect: {"type": "special", "exhaust": true}
  },
  "BODY_SLAM": {
    name: "全身撞击", nameEn: "BODY_SLAM", cost: 1,
    type: "attack", rarity: "common", hero: "Ironclad",
    img: "cards/body_slam.png",
    desc: "造成你当前格挡值的伤害。",
    upgradeDesc: "【全身撞击+】消耗变为0。 造成你当前格挡值的伤害。",
    effect: {"type": "special"}
  },
  "POMMEL_STRIKE": {
    name: "剑柄打击", nameEn: "POMMEL_STRIKE", cost: 1,
    type: "attack", rarity: "common", hero: "Ironclad",
    img: "cards/pommel_strike.png",
    desc: "造成9点伤害。 抽1张牌。",
    upgradeDesc: "【剑柄打击+】造成10点伤害。 抽2张牌。",
    effect: {"type": "attack", "damage": 9, "draw": 1}
  },
  "TRUE_GRIT": {
    name: "坚毅", nameEn: "TRUE_GRIT", cost: 1,
    type: "skill", rarity: "common", hero: "Ironclad",
    img: "cards/true_grit.png",
    desc: "获得7点格挡。 随机消耗1张牌。",
    upgradeDesc: "【坚毅+】获得9点格挡。 消耗1张牌。",
    effect: {"type": "block", "block": 7, "exhaust": true}
  },
  "HEADBUTT": {
    name: "头槌", nameEn: "HEADBUTT", cost: 1,
    type: "attack", rarity: "common", hero: "Ironclad",
    img: "cards/headbutt.png",
    desc: "造成9点伤害。 将你弃牌堆中的一张牌放到抽牌堆顶部。",
    upgradeDesc: "【头槌+】造成12点伤害。 将你弃牌堆中的一张牌放到抽牌堆顶部。",
    effect: {"type": "attack", "damage": 9}
  },
  "BLOODLETTING": {
    name: "放血", nameEn: "BLOODLETTING", cost: 0,
    type: "skill", rarity: "common", hero: "Ironclad",
    img: "cards/bloodletting.png",
    desc: "失去3点生命。 获得2点能量。",
    upgradeDesc: "【放血+】失去3点生命。 获得3点能量。",
    effect: {"type": "special", "energy": 2}
  },
  "SHRUG_IT_OFF": {
    name: "耸肩无视", nameEn: "SHRUG_IT_OFF", cost: 1,
    type: "skill", rarity: "common", hero: "Ironclad",
    img: "cards/shrug_it_off.png",
    desc: "获得8点格挡。 抽1张牌。",
    upgradeDesc: "【耸肩无视+】获得11点格挡。 抽1张牌。",
    effect: {"type": "block", "block": 8, "draw": 1}
  },
  "TREMBLE": {
    name: "战栗", nameEn: "TREMBLE", cost: 1,
    type: "skill", rarity: "common", hero: "Ironclad",
    img: "cards/tremble.png",
    desc: "给予3层易伤。消耗。",
    upgradeDesc: "【战栗+】给予4层易伤。消耗。",
    effect: {"type": "special", "vulnerable": 3, "exhaust": true}
  },
  "MOLTEN_FIST": {
    name: "熔融之拳", nameEn: "MOLTEN_FIST", cost: 1,
    type: "attack", rarity: "common", hero: "Ironclad",
    img: "cards/molten_fist.png",
    desc: "造成10点伤害。 将该敌人身上的易伤层数翻倍。消耗。",
    upgradeDesc: "【熔融之拳+】造成14点伤害。 将该敌人身上的易伤层数翻倍。消耗。",
    effect: {"type": "attack", "damage": 10, "exhaust": true}
  },
  "THUNDERCLAP": {
    name: "闪电霹雳", nameEn: "THUNDERCLAP", cost: 1,
    type: "attack", rarity: "common", hero: "Ironclad",
    img: "cards/thunderclap.png",
    desc: "对所有敌人造成4点伤害，给予1层易伤。",
    upgradeDesc: "【闪电霹雳+】对所有敌人造成7点伤害，给予1层易伤。",
    effect: {"type": "attackAll", "damage": 4, "vulnerable": 1}
  },
  "ARMAMENTS": {
    name: "武装", nameEn: "ARMAMENTS", cost: 1,
    type: "skill", rarity: "common", hero: "Ironclad",
    img: "cards/armaments.png",
    desc: "获得5点格挡。 升级你手牌中的一张牌。",
    upgradeDesc: "【武装+】获得5点格挡。 升级你手牌中的所有牌。",
    effect: {"type": "block", "block": 5}
  },
  "BLOOD_WALL": {
    name: "血墙", nameEn: "BLOOD_WALL", cost: 2,
    type: "skill", rarity: "common", hero: "Ironclad",
    img: "cards/blood_wall.png",
    desc: "失去2点生命。 获得16点格挡。",
    upgradeDesc: "【血墙+】失去2点生命。 获得20点格挡。",
    effect: {"type": "block", "block": 16}
  },
  "SWORD_BOOMERANG": {
    name: "飞剑回旋镖", nameEn: "SWORD_BOOMERANG", cost: 1,
    type: "attack", rarity: "common", hero: "Ironclad",
    img: "cards/sword_boomerang.png",
    desc: "随机对敌人造成3点伤害3次。",
    upgradeDesc: "【飞剑回旋镖+】随机对敌人造成3点伤害4次。",
    effect: {"type": "attack", "damage": 3, "hits": 3}
  },
  "ANGER": {
    name: "愤怒", nameEn: "ANGER", cost: 0,
    type: "attack", rarity: "common", hero: "Ironclad",
    img: "cards/anger.png",
    desc: "造成6点伤害。 将一张此牌的复制品加入你的弃牌堆。",
    upgradeDesc: "【愤怒+】造成8点伤害。 将一张此牌的复制品加入你的弃牌堆。",
    effect: {"type": "attack", "damage": 6}
  },
  "BREAKTHROUGH": {
    name: "突破", nameEn: "BREAKTHROUGH", cost: 1,
    type: "attack", rarity: "common", hero: "Ironclad",
    img: "cards/breakthrough.png",
    desc: "失去1点生命。 对所有敌人造成9点伤害。",
    upgradeDesc: "【突破+】失去1点生命。 对所有敌人造成13点伤害。",
    effect: {"type": "attackAll", "damage": 9}
  },
  "SETUP_STRIKE": {
    name: "预备打击", nameEn: "SETUP_STRIKE", cost: 1,
    type: "attack", rarity: "common", hero: "Ironclad",
    img: "cards/setup_strike.png",
    desc: "造成7点伤害。 在本回合内获得2点力量。",
    upgradeDesc: "【预备打击+】造成9点伤害。 在本回合内获得3点力量。",
    effect: {"type": "attack", "damage": 7}
  },
  "TWIN_STRIKE": {
    name: "双重打击", nameEn: "TWIN_STRIKE", cost: 1,
    type: "attack", rarity: "common", hero: "Ironclad",
    img: "cards/twin_strike.png",
    desc: "造成5点伤害两次。",
    upgradeDesc: "【双重打击+】造成7点伤害两次。",
    effect: {"type": "attack", "damage": 5}
  },
  "PERFECTED_STRIKE": {
    name: "完美打击", nameEn: "PERFECTED_STRIKE", cost: 2,
    type: "attack", rarity: "common", hero: "Ironclad",
    img: "cards/perfected_strike.png",
    desc: "造成6点伤害。 你每有一张名字中含有“打击”的牌，伤害+2。",
    upgradeDesc: "【完美打击+】造成6点伤害。 你每有一张名字中含有“打击”的牌，伤害+3。",
    effect: {"type": "attack", "damage": 6}
  },
  "IRON_WAVE": {
    name: "铁斩波", nameEn: "IRON_WAVE", cost: 1,
    type: "attack", rarity: "common", hero: "Ironclad",
    img: "cards/iron_wave.png",
    desc: "获得5点格挡。 造成5点伤害。",
    upgradeDesc: "【铁斩波+】获得7点格挡。 造成7点伤害。",
    effect: {"type": "attack", "damage": 5, "block": 5}
  },
  "CINDER": {
    name: "余烬", nameEn: "CINDER", cost: 2,
    type: "attack", rarity: "common", hero: "Ironclad",
    img: "cards/cinder.png",
    desc: "造成18点伤害。 随机消耗一张手牌。",
    upgradeDesc: "【余烬+】造成24点伤害。 随机消耗一张手牌。",
    effect: {"type": "attack", "damage": 18, "exhaust": true}
  },
  "DEFEND_IRONCLAD": {
    name: "防御", nameEn: "DEFEND_IRONCLAD", cost: 1,
    type: "skill", rarity: "common", hero: "Ironclad",
    img: "cards/defend_ironclad.png",
    desc: "获得5点格挡。",
    upgradeDesc: "【防御+】获得8点格挡。",
    effect: {"type": "block", "block": 5}
  },
  "STRIKE_IRONCLAD": {
    name: "打击", nameEn: "STRIKE_IRONCLAD", cost: 1,
    type: "attack", rarity: "common", hero: "Ironclad",
    img: "cards/strike_ironclad.png",
    desc: "造成6点伤害。",
    upgradeDesc: "【打击+】造成9点伤害。",
    effect: {"type": "attack", "damage": 6}
  },
  "OFFERING": {
    name: "祭品", nameEn: "OFFERING", cost: 0,
    type: "skill", rarity: "rare", hero: "Ironclad",
    img: "cards/offering.png",
    desc: "失去6点生命。 获得2点能量。 抽3张牌。消耗。",
    upgradeDesc: "【祭品+】失去6点生命。 获得2点能量。 抽5张牌。消耗。",
    effect: {"type": "draw", "draw": 3, "energy": 2, "exhaust": true}
  },
  "STOKE": {
    name: "添柴", nameEn: "STOKE", cost: 1,
    type: "skill", rarity: "rare", hero: "Ironclad",
    img: "cards/stoke.png",
    desc: "消耗所有手牌。 每消耗一张牌，将1张随机的牌加入你的手牌。",
    upgradeDesc: "【添柴+】消耗所有手牌。 每消耗一张牌，将1张随机升级过的牌加入你的手牌。",
    effect: {"type": "special", "exhaust": true}
  },
  "DARK_EMBRACE": {
    name: "黑暗之拥", nameEn: "DARK_EMBRACE", cost: 2,
    type: "power", rarity: "rare", hero: "Ironclad",
    img: "cards/dark_embrace.png",
    desc: "每当有一张牌被消耗时， 抽1张牌。",
    upgradeDesc: "【黑暗之拥+】消耗变为1。 每当有一张牌被消耗时， 抽1张牌。",
    effect: {"type": "draw", "draw": 1, "exhaust": true}
  },
  "UNMOVABLE": {
    name: "坚定不移", nameEn: "UNMOVABLE", cost: 2,
    type: "power", rarity: "rare", hero: "Ironclad",
    img: "cards/unmovable.png",
    desc: "翻倍你每回合第一次从卡牌中获得的格挡。",
    upgradeDesc: "【坚定不移+】消耗变为1。 翻倍你每回合第一次从卡牌中获得的格挡。",
    effect: {"type": "special"}
  },
  "DRUM_OF_BATTLE": {
    name: "战鼓", nameEn: "DRUM_OF_BATTLE", cost: 1,
    type: "skill", rarity: "uncommon", hero: "Ironclad",
    img: "cards/drum_of_battle.png",
    desc: "抽2张牌。 当此卡被消耗时，获得2点能量。",
    upgradeDesc: "【战鼓+】抽2张牌。 当此卡被消耗时，获得3点能量。",
    effect: {"type": "draw", "draw": 2, "energy": 2, "exhaust": true}
  },
  "IMPERVIOUS": {
    name: "岿然不动", nameEn: "IMPERVIOUS", cost: 2,
    type: "skill", rarity: "rare", hero: "Ironclad",
    img: "cards/impervious.png",
    desc: "获得30点格挡。",
    upgradeDesc: "【岿然不动+】获得40点格挡。",
    effect: {"type": "block", "block": 30}
  },
  "FEEL_NO_PAIN": {
    name: "无惧疼痛", nameEn: "FEEL_NO_PAIN", cost: 1,
    type: "power", rarity: "uncommon", hero: "Ironclad",
    img: "cards/feel_no_pain.png",
    desc: "每当有一张牌被消耗时，获得3点格挡。",
    upgradeDesc: "【无惧疼痛+】每当有一张牌被消耗时，获得4点格挡。",
    effect: {"type": "block", "block": 3, "exhaust": true}
  },
  "SHIV": {
    name: "小刀", nameEn: "SHIV", cost: 0,
    type: "attack", rarity: "basic", hero: "all",
    img: "cards/shiv.png",
    desc: "造成4点伤害。",
    upgradeDesc: "【小刀+】造成6点伤害。",
    effect: {"type": "attack", "damage": 4}
  },
  "SOUL": {
    name: "灵魂", nameEn: "SOUL", cost: 0,
    type: "skill", rarity: "basic", hero: "all",
    img: "cards/soul.png",
    desc: "抽2张牌。消耗。",
    upgradeDesc: "【灵魂+】抽3张牌。",
    effect: {"type": "draw", "draw": 2, "exhaust": true}
  },
  "MAD_SCIENCE": {
    name: "疯狂科学", nameEn: "MAD_SCIENCE", cost: 1,
    type: "attack", rarity: "basic", hero: "all",
    img: "cards/mad_science.png",
    desc: "造成12点伤害。 ？？？",
    upgradeDesc: "【疯狂科学+】固有。 造成12点伤害。 ？？？",
    effect: {"type": "attack", "damage": 12}
  },
  "SCRAWL": {
    name: "潦草急就", nameEn: "SCRAWL", cost: 1,
    type: "skill", rarity: "rare", hero: "all",
    img: "cards/scrawl.png",
    desc: "抽牌直到抽满手牌。消耗。",
    upgradeDesc: "【潦草急就+】保留。 抽牌直到抽满手牌。消耗。",
    effect: {"type": "special", "exhaust": true}
  },
  "BEACON_OF_HOPE": {
    name: "希望灯塔", nameEn: "BEACON_OF_HOPE", cost: 1,
    type: "power", rarity: "rare", hero: "all",
    img: "cards/beacon_of_hope.png",
    desc: "每当你在你的回合获得格挡时，其他玩家获得相应一半的格挡。",
    upgradeDesc: "【希望灯塔+】固有。 每当你在你的回合获得格挡时，其他玩家获得相应一半的格挡。",
    effect: {"type": "special"}
  },
  "RALLY": {
    name: "集结", nameEn: "RALLY", cost: 2,
    type: "skill", rarity: "rare", hero: "all",
    img: "cards/rally.png",
    desc: "所有玩家获得12点格挡。",
    upgradeDesc: "【集结+】所有玩家获得17点格挡。",
    effect: {"type": "block", "block": 12}
  },
  "MASTER_OF_STRATEGY": {
    name: "战略大师", nameEn: "MASTER_OF_STRATEGY", cost: 0,
    type: "skill", rarity: "rare", hero: "all",
    img: "cards/master_of_strategy.png",
    desc: "抽3张牌。消耗。",
    upgradeDesc: "【战略大师+】抽4张牌。消耗。",
    effect: {"type": "draw", "draw": 3, "exhaust": true}
  },
  "KNOCKDOWN": {
    name: "击倒", nameEn: "KNOCKDOWN", cost: 3,
    type: "attack", rarity: "rare", hero: "all",
    img: "cards/knockdown.png",
    desc: "造成10点伤害。 该敌人在本回合受到的来自其他玩家的伤害翻倍。",
    upgradeDesc: "【击倒+】造成14点伤害。 该敌人在本回合受到的来自其他玩家的伤害翻三倍。",
    effect: {"type": "attack", "damage": 10}
  },
  "ANOINTED": {
    name: "天选", nameEn: "ANOINTED", cost: 1,
    type: "skill", rarity: "rare", hero: "all",
    img: "cards/anointed.png",
    desc: "将你抽牌堆中的所有稀有牌放入你的手牌。",
    upgradeDesc: "【天选+】保留。 将你抽牌堆中的所有稀有牌放入你的手牌。",
    effect: {"type": "special"}
  },
  "SECRET_TECHNIQUE": {
    name: "秘密技法", nameEn: "SECRET_TECHNIQUE", cost: 0,
    type: "skill", rarity: "rare", hero: "all",
    img: "cards/secret_technique.png",
    desc: "从抽牌堆中选择一张技能牌放入你的手牌。",
    upgradeDesc: "【秘密技法+】移除消耗。 从抽牌堆中选择一张技能牌放入你的手牌。",
    effect: {"type": "special"}
  },
  "THE_GAMBIT": {
    name: "孤注一掷", nameEn: "THE_GAMBIT", cost: 0,
    type: "skill", rarity: "rare", hero: "all",
    img: "cards/the_gambit.png",
    desc: "获得50点格挡。 如果你在本场战斗中受到未被格挡的伤害，则立刻死亡。消耗。",
    upgradeDesc: "【孤注一掷+】获得75点格挡。 如果你在本场战斗中受到未被格挡的伤害，则立刻死亡。消耗。",
    effect: {"type": "block", "block": 50, "exhaust": true}
  },
  "HUDDLE_UP": {
    name: "抱团", nameEn: "HUDDLE_UP", cost: 1,
    type: "skill", rarity: "uncommon", hero: "all",
    img: "cards/huddle_up.png",
    desc: "所有的盟友抽2张牌。",
    upgradeDesc: "【抱团+】所有的盟友抽3张牌。",
    effect: {"type": "draw", "draw": 2}
  },
  "BEAT_DOWN": {
    name: "狠揍", nameEn: "BEAT_DOWN", cost: 3,
    type: "skill", rarity: "rare", hero: "all",
    img: "cards/beat_down.png",
    desc: "打出你弃牌堆中的3张随机攻击牌。",
    upgradeDesc: "【狠揍+】打出你弃牌堆中的4张随机攻击牌。",
    effect: {"type": "special"}
  },
  "MIMIC": {
    name: "拟态", nameEn: "MIMIC", cost: 1,
    type: "skill", rarity: "rare", hero: "all",
    img: "cards/mimic.png",
    desc: "获得等同于另一位玩家格挡值的格挡。",
    upgradeDesc: "【拟态+】移除消耗。 获得等同于另一位玩家格挡值的格挡。",
    effect: {"type": "special"}
  },
  "SALVO": {
    name: "箭雨", nameEn: "SALVO", cost: 1,
    type: "attack", rarity: "rare", hero: "all",
    img: "cards/salvo.png",
    desc: "造成12点伤害。 在本回合保留你的手牌。",
    upgradeDesc: "【箭雨+】造成16点伤害。 在本回合保留你的手牌。",
    effect: {"type": "attack", "damage": 12}
  },
  "GOLD_AXE": {
    name: "金斧", nameEn: "GOLD_AXE", cost: 1,
    type: "attack", rarity: "rare", hero: "all",
    img: "cards/gold_axe.png",
    desc: "造成本场战斗中所打出牌数的伤害。",
    upgradeDesc: "【金斧+】保留。 造成本场战斗中所打出牌数的伤害。",
    effect: {"type": "special"}
  },
  "SECRET_WEAPON": {
    name: "秘密武器", nameEn: "SECRET_WEAPON", cost: 0,
    type: "skill", rarity: "rare", hero: "all",
    img: "cards/secret_weapon.png",
    desc: "从抽牌堆中选择一张攻击牌放入你的手牌。",
    upgradeDesc: "【秘密武器+】移除消耗。 从抽牌堆中选择一张攻击牌放入你的手牌。",
    effect: {"type": "special"}
  },
  "HIDDEN_GEM": {
    name: "未掘宝石", nameEn: "HIDDEN_GEM", cost: 1,
    type: "skill", rarity: "rare", hero: "all",
    img: "cards/hidden_gem.png",
    desc: "你抽牌堆中的一张没有重放词条的随机牌获得2层重放。",
    upgradeDesc: "【未掘宝石+】你抽牌堆中的一张没有重放词条的随机牌获得3层重放。",
    effect: {"type": "special"}
  },
  "EQUILIBRIUM": {
    name: "均衡", nameEn: "EQUILIBRIUM", cost: 2,
    type: "skill", rarity: "uncommon", hero: "all",
    img: "cards/equilibrium.png",
    desc: "获得13点格挡。 在本回合保留你的手牌。",
    upgradeDesc: "【均衡+】获得16点格挡。 在本回合保留你的手牌。",
    effect: {"type": "block", "block": 13}
  },
  "SHOCKWAVE": {
    name: "震荡波", nameEn: "SHOCKWAVE", cost: 2,
    type: "skill", rarity: "uncommon", hero: "all",
    img: "cards/shockwave.png",
    desc: "给予所有敌人3层虚弱和易伤。",
    upgradeDesc: "【震荡波+】给予所有敌人5层虚弱和易伤。",
    effect: {"type": "special", "weak": 3}
  },
  "JACKPOT": {
    name: "大奖", nameEn: "JACKPOT", cost: 3,
    type: "attack", rarity: "rare", hero: "all",
    img: "cards/jackpot.png",
    desc: "造成25点伤害。 将3张随机0的牌加入你的手牌。",
    upgradeDesc: "【大奖+】造成30点伤害。 将3张随机升级过的0的牌加入你的手牌。",
    effect: {"type": "attack", "damage": 25}
  },
  "IMPATIENCE": {
    name: "急躁", nameEn: "IMPATIENCE", cost: 0,
    type: "skill", rarity: "uncommon", hero: "all",
    img: "cards/impatience.png",
    desc: "如果你的手牌中没有攻击牌，抽2张牌。",
    upgradeDesc: "【急躁+】如果你的手牌中没有攻击牌，抽3张牌。",
    effect: {"type": "draw", "draw": 2}
  },
  "CALAMITY": {
    name: "灾祸", nameEn: "CALAMITY", cost: 3,
    type: "power", rarity: "rare", hero: "all",
    img: "cards/calamity.png",
    desc: "每当你打出一张攻击牌时，将一张随机攻击牌添加到你的手牌。",
    upgradeDesc: "【灾祸+】消耗变为2。 每当你打出一张攻击牌时，将一张随机攻击牌添加到你的手牌。",
    effect: {"type": "special"}
  },
  "STRATAGEM": {
    name: "计策", nameEn: "STRATAGEM", cost: 1,
    type: "power", rarity: "uncommon", hero: "all",
    img: "cards/stratagem.png",
    desc: "每当你的抽牌堆打乱洗牌时，选择一张牌放入你的手牌。",
    upgradeDesc: "【计策+】消耗变为0。 每当你的抽牌堆打乱洗牌时，选择一张牌放入你的手牌。",
    effect: {"type": "special"}
  },
  "ALCHEMIZE": {
    name: "炼制药水", nameEn: "ALCHEMIZE", cost: 1,
    type: "skill", rarity: "rare", hero: "all",
    img: "cards/alchemize.png",
    desc: "获得一瓶随机药水。",
    upgradeDesc: "【炼制药水+】消耗变为0。 获得一瓶随机药水。",
    effect: {"type": "special"}
  },
  "MAYHEM": {
    name: "乱战", nameEn: "MAYHEM", cost: 2,
    type: "power", rarity: "rare", hero: "all",
    img: "cards/mayhem.png",
    desc: "在你的回合开始时，打出你抽牌堆顶部的牌。",
    upgradeDesc: "【乱战+】消耗变为1。 在你的回合开始时，打出你抽牌堆顶部的牌。",
    effect: {"type": "special"}
  },
  "GANG_UP": {
    name: "群起攻之", nameEn: "GANG_UP", cost: 1,
    type: "attack", rarity: "uncommon", hero: "all",
    img: "cards/gang_up.png",
    desc: "造成5点伤害。 本回合其他玩家攻击该敌人时，该牌就造成5点伤害。",
    upgradeDesc: "【群起攻之+】造成5点伤害。 本回合其他玩家攻击该敌人时，该牌就造成7点伤害。",
    effect: {"type": "attack", "damage": 5}
  },
  "FINESSE": {
    name: "妙计", nameEn: "FINESSE", cost: 0,
    type: "skill", rarity: "uncommon", hero: "all",
    img: "cards/finesse.png",
    desc: "获得4点格挡。 抽1张牌。",
    upgradeDesc: "【妙计+】获得7点格挡。 抽1张牌。",
    effect: {"type": "block", "block": 4, "draw": 1}
  },
  "ETERNAL_ARMOR": {
    name: "永恒铠甲", nameEn: "ETERNAL_ARMOR", cost: 3,
    type: "power", rarity: "rare", hero: "all",
    img: "cards/eternal_armor.png",
    desc: "获得9层覆甲。",
    upgradeDesc: "【永恒铠甲+】获得11层覆甲。",
    effect: {"type": "special"}
  },
  "NOSTALGIA": {
    name: "怀旧", nameEn: "NOSTALGIA", cost: 1,
    type: "power", rarity: "rare", hero: "all",
    img: "cards/nostalgia.png",
    desc: "将你每回合打出第一张攻击或技能牌，置于你的抽牌堆顶端。",
    upgradeDesc: "【怀旧+】消耗变为0。 将你每回合打出第一张攻击或技能牌，置于你的抽牌堆顶端。",
    effect: {"type": "special"}
  },
  "GATHER_LIGHT": {
    name: "收集光辉", nameEn: "GATHER_LIGHT", cost: 1,
    type: "skill", rarity: "common", hero: "Regent",
    img: "cards/gather_light.png",
    desc: "获得8点格挡。 获得1点星能。",
    upgradeDesc: "【收集光辉+】获得111点格挡。 获得1点星能。",
    effect: {"type": "block", "block": 8, "star": 1}
  },
  "DEFEND_REGENT": {
    name: "防御", nameEn: "DEFEND_REGENT", cost: 1,
    type: "skill", rarity: "common", hero: "Regent",
    img: "cards/defend_regent.png",
    desc: "获得5点格挡。",
    upgradeDesc: "【防御+】获得8点格挡。",
    effect: {"type": "block", "block": 5}
  },
  "STRIKE_REGENT": {
    name: "打击", nameEn: "STRIKE_REGENT", cost: 1,
    type: "attack", rarity: "common", hero: "Regent",
    img: "cards/strike_regent.png",
    desc: "造成6点伤害。",
    upgradeDesc: "【打击+】造成9点伤害。",
    effect: {"type": "attack", "damage": 6}
  },
  "ALIGNMENT": {
    name: "星位序列", nameEn: "ALIGNMENT", cost: 0,
    type: "skill", rarity: "uncommon", hero: "Regent",
    img: "cards/alignment.png",
    desc: "获得2点能量。",
    upgradeDesc: "【星位序列+】获得3点能量。",
    effect: {"type": "special", "energy": 2}
  },
  "COSMIC_INDIFFERENCE": {
    name: "宇宙冷漠", nameEn: "COSMIC_INDIFFERENCE", cost: 1,
    type: "skill", rarity: "common", hero: "Regent",
    img: "cards/cosmic_indifference.png",
    desc: "获得6点格挡。 将弃牌堆中的一张牌放到你的抽牌堆的顶部。",
    upgradeDesc: "【宇宙冷漠+】获得9点格挡。 将弃牌堆中的一张牌放到你的抽牌堆的顶部。",
    effect: {"type": "block", "block": 6}
  },
  "GLOW": {
    name: "辉光", nameEn: "GLOW", cost: 1,
    type: "skill", rarity: "common", hero: "Regent",
    img: "cards/glow.png",
    desc: "获得1点星能。 抽1张牌，在下个回合在抽1张牌。",
    upgradeDesc: "【辉光+】获得2点星能。 抽1张牌，在下个回合在抽1张牌。",
    effect: {"type": "draw", "draw": 1, "star": 1}
  },
  "KNOW_THY_PLACE": {
    name: "何人僭越", nameEn: "KNOW_THY_PLACE", cost: 0,
    type: "skill", rarity: "common", hero: "Regent",
    img: "cards/know_thy_place.png",
    desc: "给予1层虚弱。 给予1层易伤。消耗。",
    upgradeDesc: "【何人僭越+】移除消耗。 给予1层虚弱。 给予1层易伤。",
    effect: {"type": "special", "weak": 1, "vulnerable": 1, "exhaust": true}
  },
  "SPOILS_OF_BATTLE": {
    name: "战利品", nameEn: "SPOILS_OF_BATTLE", cost: 1,
    type: "skill", rarity: "common", hero: "Regent",
    img: "cards/spoils_of_battle.png",
    desc: "铸造5。抽2张牌。",
    upgradeDesc: "【战利品+】铸造8。抽2张牌.",
    effect: {"type": "draw", "draw": 2, "forge": 5}
  },
  "PATTER": {
    name: "星星点点", nameEn: "PATTER", cost: 1,
    type: "skill", rarity: "common", hero: "Regent",
    img: "cards/patter.png",
    desc: "获得8点格挡。 获得2点活力。",
    upgradeDesc: "【星星点点+】获得10点格挡。 获得3点活力。",
    effect: {"type": "block", "block": 8}
  },
  "BEGONE": {
    name: "下去！", nameEn: "BEGONE", cost: 1,
    type: "skill", rarity: "common", hero: "Regent",
    img: "cards/begone.png",
    desc: "选择你手牌中的一张牌，将其变化为仆从打击。",
    upgradeDesc: "【下去！+】造成5点伤害。 选择你手牌中的一张牌，将其变化为仆从俯冲+。",
    effect: {"type": "special"}
  },
  "HIDDEN_CACHE": {
    name: "隐秘藏品", nameEn: "HIDDEN_CACHE", cost: 1,
    type: "skill", rarity: "common", hero: "Regent",
    img: "cards/hidden_cache.png",
    desc: "获得1点星能。 在下个回合获得3点星能。",
    upgradeDesc: "【隐秘藏品+】获得1点星能。 在下个回合获得4点星能。",
    effect: {"type": "special", "star": 1}
  },
  "GLITTERSTREAM": {
    name: "流光溢彩", nameEn: "GLITTERSTREAM", cost: 2,
    type: "skill", rarity: "common", hero: "Regent",
    img: "cards/glitterstream.png",
    desc: "获得11点格挡。 在下一回合获得5点格挡。",
    upgradeDesc: "【流光溢彩+】获得13点格挡。 在下一回合获得7点格挡。",
    effect: {"type": "block", "block": 11}
  },
  "CLOAK_OF_STARS": {
    name: "群星斗篷", nameEn: "CLOAK_OF_STARS", cost: 0,
    type: "skill", rarity: "common", hero: "Regent",
    img: "cards/cloak_of_stars.png",
    desc: "获得7点格挡。",
    upgradeDesc: "【群星斗篷+】获得10点格挡。",
    effect: {"type": "block", "block": 7}
  },
  "REFINE_BLADE": {
    name: "淬炼刀刃", nameEn: "REFINE_BLADE", cost: 1,
    type: "skill", rarity: "common", hero: "Regent",
    img: "cards/refine_blade.png",
    desc: "铸造9。 在下个回合获得1点能量。",
    upgradeDesc: "【淬炼刀刃+】铸造13。 在下个回合获得1点能量。",
    effect: {"type": "special", "energy": 1, "forge": 9}
  },
  "PHOTON_CUT": {
    name: "光子切割", nameEn: "PHOTON_CUT", cost: 1,
    type: "attack", rarity: "common", hero: "Regent",
    img: "cards/photon_cut.png",
    desc: "造成10点伤害。 抽1张牌。 将手牌中的一张牌放到抽牌堆顶部。",
    upgradeDesc: "【光子切割+】造成13点伤害。 抽2张牌。 将手牌中的一张牌放到抽牌堆顶部。",
    effect: {"type": "attack", "damage": 10, "draw": 1}
  },
  "GUIDING_STAR": {
    name: "引导之星", nameEn: "GUIDING_STAR", cost: 1,
    type: "attack", rarity: "common", hero: "Regent",
    img: "cards/guiding_star.png",
    desc: "造成12点伤害。 抽2张牌。",
    upgradeDesc: "【引导之星+】造成13点伤害。 抽3张牌。",
    effect: {"type": "attack", "damage": 12, "draw": 2}
  },
  "COLLISION_COURSE": {
    name: "碰撞轨迹", nameEn: "COLLISION_COURSE", cost: 0,
    type: "attack", rarity: "common", hero: "Regent",
    img: "cards/collision_course.png",
    desc: "造成11点伤害。 将一张碎屑添加至你的手牌。",
    upgradeDesc: "【碰撞轨迹+】造成15点伤害。 将一张碎屑添加至你的手牌。",
    effect: {"type": "attack", "damage": 11}
  },
  "CELESTIAL_MIGHT": {
    name: "天穹之力", nameEn: "CELESTIAL_MIGHT", cost: 2,
    type: "attack", rarity: "common", hero: "Regent",
    img: "cards/celestial_might.png",
    desc: "造成6点伤害3次。",
    upgradeDesc: "【天穹之力+】造成6点伤害4次。",
    effect: {"type": "attack", "damage": 6, "hits": 3}
  },
  "ASTRAL_PULSE": {
    name: "星界脉冲", nameEn: "ASTRAL_PULSE", cost: 0,
    type: "attack", rarity: "common", hero: "Regent",
    img: "cards/astral_pulse.png",
    desc: "对所有敌人造成14点伤害。",
    upgradeDesc: "【星界脉冲+】对所有敌人造成18点伤害。",
    effect: {"type": "attackAll", "damage": 14}
  },
  "CRESCENT_SPEAR": {
    name: "新月长矛", nameEn: "CRESCENT_SPEAR", cost: 1,
    type: "attack", rarity: "common", hero: "Regent",
    img: "cards/crescent_spear.png",
    desc: "造成8点伤害。 你每有一张拥有耗能的卡牌，这张牌就额外造成2点伤害。",
    upgradeDesc: "【新月长矛+】造成8点伤害。 你每有一张拥有耗能的卡牌，这张牌就额外造成3点伤害。",
    effect: {"type": "attack", "damage": 8}
  },
  "SOLAR_STRIKE": {
    name: "太阳打击", nameEn: "SOLAR_STRIKE", cost: 1,
    type: "attack", rarity: "common", hero: "Regent",
    img: "cards/solar_strike.png",
    desc: "造成9点伤害。获得1点星能。",
    upgradeDesc: "【太阳打击+】造成10点伤害。 获得2点星能。",
    effect: {"type": "attack", "damage": 9, "star": 1}
  },
  "CRUSH_UNDER": {
    name: "下砸", nameEn: "CRUSH_UNDER", cost: 1,
    type: "attack", rarity: "common", hero: "Regent",
    img: "cards/crush_under.png",
    desc: "对所有敌人造成7点伤害。所有敌人在本回合失去1点力量。",
    upgradeDesc: "【下砸+】对所有敌人造成8点伤害。所有敌人在本回合失去2点力量。",
    effect: {"type": "attackAll", "damage": 7}
  },
  "WROUGHT_IN_WAR": {
    name: "战火铸就", nameEn: "WROUGHT_IN_WAR", cost: 1,
    type: "attack", rarity: "common", hero: "Regent",
    img: "cards/wrought_in_war.png",
    desc: "造成7点伤害。 铸造7。",
    upgradeDesc: "【战火铸就+】造成9点伤害。 铸造9。",
    effect: {"type": "attack", "damage": 7, "forge": 7}
  },
  "VENERATE": {
    name: "崇拜", nameEn: "VENERATE", cost: 1,
    type: "skill", rarity: "common", hero: "Regent",
    img: "cards/venerate.png",
    desc: "获得2点星能。",
    upgradeDesc: "【崇拜+】获得3点星能。",
    effect: {"type": "special", "star": 2}
  },
  "FALLING_STAR": {
    name: "陨星", nameEn: "FALLING_STAR", cost: 0,
    type: "attack", rarity: "common", hero: "Regent",
    img: "cards/falling_star.png",
    desc: "造成8点伤害。 给予1层虚弱。 给予1层易伤。",
    upgradeDesc: "【陨星+】造成12点伤害。 给予1层虚弱。 给予1层易伤。",
    effect: {"type": "attack", "damage": 8, "weak": 1, "vulnerable": 1}
  },
  "BIG_BANG": {
    name: "大爆炸", nameEn: "BIG_BANG", cost: 0,
    type: "skill", rarity: "rare", hero: "Regent",
    img: "cards/big_bang.png",
    desc: "抽1张牌。 获得1点能量。 获得1点星能。 铸造5。消耗。",
    upgradeDesc: "【大爆炸+】固有。 抽1张牌。 获得1点能量。 获得1点星能。 铸造5。消耗。",
    effect: {"type": "draw", "draw": 1, "energy": 1, "star": 1, "forge": 5, "exhaust": true}
  },
  "DECISIONS_DECISIONS": {
    name: "抉择，抉择", nameEn: "DECISIONS_DECISIONS", cost: 0,
    type: "skill", rarity: "rare", hero: "Regent",
    img: "cards/decisions_decisions.png",
    desc: "抽3张牌。 选择你手牌中的一张技能牌，并将其打出3次。",
    upgradeDesc: "【抉择，抉择+】抽5张牌。 选择你手牌中的一张技能牌，并将其打出3次。",
    effect: {"type": "draw", "draw": 3}
  },
  "TYRANNY": {
    name: "暴政", nameEn: "TYRANNY", cost: 1,
    type: "power", rarity: "rare", hero: "Regent",
    img: "cards/tyranny.png",
    desc: "在你的回合开始时，抽一张牌，并从你的手牌中消耗1张牌。",
    upgradeDesc: "【暴政+】固有。 在你的回合开始时，抽一张牌，并从你的手牌中消耗1张牌。",
    effect: {"type": "special", "exhaust": true}
  },
  "PALE_BLUE_DOT": {
    name: "暗淡蓝点", nameEn: "PALE_BLUE_DOT", cost: 1,
    type: "power", rarity: "uncommon", hero: "Regent",
    img: "cards/pale_blue_dot.png",
    desc: "如果你在一回合内打出了大于等于5张牌，在下个回合开始时抽1张牌。",
    upgradeDesc: "【暗淡蓝点+】如果你在一回合内打出了大于等于5张牌，在下个回合开始时抽2张牌。",
    effect: {"type": "draw", "draw": 1}
  },
  "HAMMER_TIME": {
    name: "锤子时间", nameEn: "HAMMER_TIME", cost: 2,
    type: "power", rarity: "rare", hero: "Regent",
    img: "cards/hammer_time.png",
    desc: "每当你铸造时，所有盟友也都铸造相同的数值。",
    upgradeDesc: "【锤子时间+】消耗变为1。 每当你铸造时，所有盟友也都铸造相同的数值。",
    effect: {"type": "special"}
  },
}

export default cards

export function getCard (id) { return cards[id] || null }
export function getCardsByHero (hero) {
  return Object.entries(cards).filter(([id, c]) => c.hero === hero).map(([id, c]) => ({ id, ...c }))
}