// 杀戮尖塔2 真实敌人数据（自动生成，请勿手改）
const enemies = {
  "ASSASSIN_RUBY_RAIDER": {
    name: "劫掠者刺客", nameEn: "ASSASSIN_RUBY_RAIDER",
    hp: [18, 23], act: 2, type: "normal",
    img: "enemies/assassin_ruby_raider.png",
    moves: [{"name": "致命射击", "intent": "attack", "damage": 10}]
  },
  "AXEBOT": {
    name: "巨斧机器人", nameEn: "AXEBOT",
    hp: [40, 44], act: 2, type: "normal",
    img: "enemies/axebot.png",
    moves: [{"name": "启动", "intent": "buff", "strength": 2}, {"name": "启动", "intent": "buff", "strength": 2}, {"name": "两连击", "intent": "attack", "damage": 5, "times": 2}, {"name": "打磨", "intent": "buff", "strength": 2}]
  },
  "AXE_RUBY_RAIDER": {
    name: "劫掠者斧手", nameEn: "AXE_RUBY_RAIDER",
    hp: [20, 22], act: 1, type: "normal",
    img: "enemies/axe_ruby_raider.png",
    moves: [{"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 5}, {"name": "策略-这个敌人将会获得格", "intent": "buff", "strength": 2}, {"name": "大力挥舞", "intent": "attack", "damage": 12}]
  },
  "BATTLE_FRIEND_V1": {
    name: "战斗好伙伴V1.0", nameEn: "BATTLE_FRIEND_V1",
    hp: [75, 75], act: 1, type: "normal",
    img: "enemies/battle_friend_v1.png",
    moves: [{"name": "策略-这个敌人的行动模式", "intent": "buff", "strength": 2}]
  },
  "BATTLE_FRIEND_V2": {
    name: "战斗好伙伴V2.0", nameEn: "BATTLE_FRIEND_V2",
    hp: [150, 150], act: 2, type: "normal",
    img: "enemies/battle_friend_v2.png",
    moves: [{"name": "策略-这个敌人的行动模式", "intent": "buff", "strength": 2}]
  },
  "BATTLE_FRIEND_V3": {
    name: "战斗好伙伴V3.0", nameEn: "BATTLE_FRIEND_V3",
    hp: [300, 300], act: 3, type: "normal",
    img: "enemies/battle_friend_v3.png",
    moves: [{"name": "策略-这个敌人的行动模式", "intent": "buff", "strength": 2}]
  },
  "BOWLBUG_EGG": {
    name: "盛碗虫（卵）", nameEn: "BOWLBUG_EGG",
    hp: [21, 22], act: 1, type: "normal",
    img: "enemies/bowlbug_egg.png",
    moves: [{"name": "啃咬", "intent": "attack", "damage": 7}, {"name": "啃咬", "intent": "buff", "strength": 2}]
  },
  "BOWLBUG_NECTAR": {
    name: "盛碗虫（蜜）", nameEn: "BOWLBUG_NECTAR",
    hp: [35, 38], act: 3, type: "normal",
    img: "enemies/bowlbug_nectar.png",
    moves: [{"name": "撕扯", "intent": "attack", "damage": 3}, {"name": "强化", "intent": "buff", "strength": 2}]
  },
  "BOWLBUG_ROCK": {
    name: "盛碗虫（石）", nameEn: "BOWLBUG_ROCK",
    hp: [45, 48], act: 2, type: "normal",
    img: "enemies/bowlbug_rock.png",
    moves: [{"name": "头槌", "intent": "buff", "strength": 2}, {"name": "策略-这个敌人将会处于击", "intent": "buff", "strength": 2}]
  },
  "BOWLBUG_SILK": {
    name: "盛碗虫（丝）", nameEn: "BOWLBUG_SILK",
    hp: [40, 43], act: 3, type: "normal",
    img: "enemies/bowlbug_silk.png",
    moves: [{"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 4, "times": 2}, {"name": "策略-这个敌人将会对你施", "intent": "buff", "strength": 2}]
  },
  "BRUTE_RUBY_RAIDER": {
    name: "劫掠者暴徒", nameEn: "BRUTE_RUBY_RAIDER",
    hp: [30, 33], act: 2, type: "normal",
    img: "enemies/brute_ruby_raider.png",
    moves: [{"name": "殴打", "intent": "attack", "damage": 7}, {"name": "策略-这个敌人将会强化自", "intent": "buff", "strength": 2}]
  },
  "BYGONE_EFFIGY": {
    name: "旧日雕像", nameEn: "BYGONE_EFFIGY",
    hp: [127, 127], act: 2, type: "elite",
    img: "enemies/bygone_effigy.png",
    moves: [{"name": "策略-这个敌人将会进入休", "intent": "buff", "strength": 2}, {"name": "策略-这个敌人将会强化自", "intent": "buff", "strength": 2}, {"name": "沉睡", "intent": "buff", "strength": 2}, {"name": "斩击", "intent": "attack", "damage": 15}]
  },
  "BYRDONIS": {
    name: "多尼斯异鸟", nameEn: "BYRDONIS",
    hp: [81, 84], act: 2, type: "elite",
    img: "enemies/byrdonis.png",
    moves: [{"name": "啄击", "intent": "buff", "strength": 2}, {"name": "攻势-这个敌人将要攻击造", "intent": "buff", "strength": 2}]
  },
  "BYRDPIP": {
    name: "异鸟宝宝", nameEn: "BYRDPIP",
    hp: [9999, 9999], act: 2, type: "normal",
    img: "enemies/byrdpip.png",
    moves: [{"name": "策略-这个敌人的行动模式", "intent": "buff", "strength": 2}]
  },
  "CALCIFIED_CULTIST": {
    name: "钙化邪教徒", nameEn: "CALCIFIED_CULTIST",
    hp: [38, 41], act: 3, type: "normal",
    img: "enemies/calcified_cultist.png",
    moves: [{"name": "念咒", "intent": "buff", "strength": 2}, {"name": "黑暗打击", "intent": "attack", "damage": 9}]
  },
  "CEREMONIAL_BEAST": {
    name: "仪式兽", nameEn: "CEREMONIAL_BEAST",
    hp: [252, 252], act: 1, type: "boss",
    img: "enemies/ceremonial_beast.png",
    moves: [{"name": "跺地", "intent": "buff", "strength": 2}, {"name": "横冲直撞", "intent": "attack", "damage": 18}, {"name": "横冲直撞", "intent": "buff", "strength": 2}, {"name": "策略-这个敌人将会处于击", "intent": "buff", "strength": 2}]
  },
  "CHOMPER": {
    name: "啃咬机", nameEn: "CHOMPER",
    hp: [60, 64], act: 2, type: "normal",
    img: "enemies/chomper.png",
    moves: [{"name": "猛夹", "intent": "buff", "strength": 2}, {"name": "尖锐鸣叫", "intent": "buff", "strength": 2}]
  },
  "CORPSE_SLUG": {
    name: "噬尸蛞蝓", nameEn: "CORPSE_SLUG",
    hp: [25, 27], act: 2, type: "normal",
    img: "enemies/corpse_slug.png",
    moves: [{"name": "鞭打", "intent": "attack", "damage": 3, "times": 2}, {"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 8}, {"name": "策略-这个敌人将会对你施", "intent": "buff", "strength": 2}]
  },
  "CROSSBOW_RUBY_RAIDER": {
    name: "劫掠者弩手", nameEn: "CROSSBOW_RUBY_RAIDER",
    hp: [18, 21], act: 3, type: "normal",
    img: "enemies/crossbow_ruby_raider.png",
    moves: [{"name": "射击！", "intent": "attack", "damage": 14}, {"name": "装填", "intent": "buff", "strength": 2}]
  },
  "CRUSHER": {
    name: "碾碎爪", nameEn: "CRUSHER",
    hp: [199, 199], act: 3, type: "boss",
    img: "enemies/crusher.png",
    moves: [{"name": "撕扯", "intent": "attack", "damage": 12}, {"name": "巨化打击", "intent": "attack", "damage": 4}, {"name": "虫蛰", "intent": "attack", "damage": 6, "times": 2}, {"name": "虫蛰", "intent": "buff", "strength": 2}]
  },
  "CUBEX_CONSTRUCT": {
    name: "立柱构造体", nameEn: "CUBEX_CONSTRUCT",
    hp: [65, 65], act: 2, type: "normal",
    img: "enemies/cubex_construct.png",
    moves: [{"name": "蓄能", "intent": "buff", "strength": 2}, {"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 7}, {"name": "策略-这个敌人将会强化自", "intent": "buff", "strength": 2}, {"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 5, "times": 2}]
  },
  "DAMP_CULTIST": {
    name: "潮湿邪教徒", nameEn: "DAMP_CULTIST",
    hp: [51, 53], act: 1, type: "normal",
    img: "enemies/damp_cultist.png",
    moves: [{"name": "念咒", "intent": "buff", "strength": 2}, {"name": "黑暗打击", "intent": "attack", "damage": 1}]
  },
  "DEVOTED_SCULPTOR": {
    name: "虔诚雕刻师", nameEn: "DEVOTED_SCULPTOR",
    hp: [162, 162], act: 1, type: "normal",
    img: "enemies/devoted_sculptor.png",
    moves: [{"name": "策略-这个敌人将会强化自", "intent": "buff", "strength": 2}, {"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 12}]
  },
  "DOOR": {
    name: "门扉", nameEn: "DOOR",
    hp: [155, 155], act: 1, type: "normal",
    img: "enemies/door.png",
    moves: [{"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 25}, {"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 20}, {"name": "策略-这个敌人将会强化自", "intent": "buff", "strength": 2}, {"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 15, "times": 2}]
  },
  "DOORMAKER": {
    name: "门扉缔造者", nameEn: "DOORMAKER",
    hp: [489, 489], act: 2, type: "boss",
    img: "enemies/doormaker.png",
    moves: [{"name": "策略-这个敌人将会处于击", "intent": "buff", "strength": 2}, {"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 31}, {"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 40}, {"name": "策略-这个敌人将会强化自", "intent": "buff", "strength": 2}]
  },
  "ENTOMANCER": {
    name: "蜂群术士", nameEn: "ENTOMANCER",
    hp: [145, 145], act: 2, type: "elite",
    img: "enemies/entomancer.png",
    moves: [{"name": "喷射信息素", "intent": "buff", "strength": 2}, {"name": "蜜——蜂——！", "intent": "attack", "damage": 3, "times": 5}, {"name": "矛击！", "intent": "attack", "damage": 18}]
  },
  "EXOSKELETON": {
    name: "外骨骼虫", nameEn: "EXOSKELETON",
    hp: [24, 28], act: 1, type: "normal",
    img: "enemies/exoskeleton.png",
    moves: [{"name": "忙乱", "intent": "attack", "damage": 1, "times": 3}, {"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 8}, {"name": "激怒", "intent": "buff", "strength": 2}]
  },
  "EYE_WITH_TEETH": {
    name: "利齿之眼", nameEn: "EYE_WITH_TEETH",
    hp: [6, 6], act: 1, type: "normal",
    img: "enemies/eye_with_teeth.png",
    moves: [{"name": "牵制", "intent": "buff", "strength": 2}]
  },
  "FABRICATOR": {
    name: "组装师", nameEn: "FABRICATOR",
    hp: [150, 150], act: 3, type: "normal",
    img: "enemies/fabricator.png",
    moves: [{"name": "组装", "intent": "buff", "strength": 2}, {"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 18}, {"name": "策略-这个敌人将会召唤同", "intent": "buff", "strength": 2}, {"name": "瓦解", "intent": "attack", "damage": 11}]
  },
  "FAKE_MERCHANT_MONSTER": {
    name: "商人？？？", nameEn: "FAKE_MERCHANT_MONSTER",
    hp: [165, 165], act: 3, type: "normal",
    img: "enemies/fake_merchant_monster.png",
    moves: [{"name": "顺走", "intent": "attack", "damage": 13}, {"name": "喷吐硬币", "intent": "attack", "damage": 2, "times": 5}, {"name": "投掷遗物", "intent": "attack", "damage": 9}, {"name": "投掷遗物", "intent": "buff", "strength": 2}]
  },
  "FAT_GREMLIN": {
    name: "胖地精", nameEn: "FAT_GREMLIN",
    hp: [13, 17], act: 3, type: "normal",
    img: "enemies/fat_gremlin.png",
    moves: [{"name": "策略-这个敌人将会处于击", "intent": "buff", "strength": 2}, {"name": "逃跑", "intent": "buff", "strength": 2}]
  },
  "FLAIL_KNIGHT": {
    name: "连枷骑士", nameEn: "FLAIL_KNIGHT",
    hp: [101, 101], act: 1, type: "elite",
    img: "enemies/flail_knight.png",
    moves: [{"name": "策略-这个敌人将会强化自", "intent": "buff", "strength": 2}, {"name": "连枷", "intent": "attack", "damage": 9, "times": 2}, {"name": "撞击", "intent": "attack", "damage": 15}]
  },
  "FLYCONID": {
    name: "飞蝇菌子", nameEn: "FLYCONID",
    hp: [47, 49], act: 3, type: "normal",
    img: "enemies/flyconid.png",
    moves: [{"name": "策略-这个敌人将会对你施", "intent": "buff", "strength": 2}, {"name": "脆弱孢子", "intent": "attack", "damage": 8}, {"name": "脆弱孢子", "intent": "buff", "strength": 2}, {"name": "猛砸", "intent": "attack", "damage": 11}]
  },
  "FOGMOG": {
    name: "雾菇", nameEn: "FOGMOG",
    hp: [74, 74], act: 1, type: "normal",
    img: "enemies/fogmog.png",
    moves: [{"name": "策略-这个敌人将会召唤同", "intent": "buff", "strength": 2}, {"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 8}, {"name": "策略-这个敌人将会强化自", "intent": "buff", "strength": 2}, {"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 14}]
  },
  "FOSSIL_STALKER": {
    name: "化石追踪者", nameEn: "FOSSIL_STALKER",
    hp: [51, 53], act: 1, type: "normal",
    img: "enemies/fossil_stalker.png",
    moves: [{"name": "冲撞", "intent": "attack", "damage": 9}, {"name": "冲撞", "intent": "buff", "strength": 2}, {"name": "缠上", "intent": "attack", "damage": 12}, {"name": "甩动", "intent": "attack", "damage": 3, "times": 2}]
  },
  "FROG_KNIGHT": {
    name: "青蛙骑士", nameEn: "FROG_KNIGHT",
    hp: [191, 191], act: 2, type: "normal",
    img: "enemies/frog_knight.png",
    moves: [{"name": "为了女王", "intent": "buff", "strength": 2}, {"name": "惩恶一击", "intent": "attack", "damage": 21}, {"name": "吐舌", "intent": "attack", "damage": 13}, {"name": "吐舌", "intent": "buff", "strength": 2}]
  },
  "FUZZY_WURM_CRAWLER": {
    name: "毛绒伏地虫", nameEn: "FUZZY_WURM_CRAWLER",
    hp: [55, 57], act: 1, type: "normal",
    img: "enemies/fuzzy_wurm_crawler.png",
    moves: [{"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 4}, {"name": "酸液黏球", "intent": "attack", "damage": 4}, {"name": "策略-这个敌人将会强化自", "intent": "buff", "strength": 2}]
  },
  "GAS_BOMB": {
    name: "气态炸弹", nameEn: "GAS_BOMB",
    hp: [10, 10], act: 2, type: "normal",
    img: "enemies/gas_bomb.png",
    moves: [{"name": "爆炸", "intent": "buff", "strength": 2}]
  },
  "GLOBE_HEAD": {
    name: "电球头", nameEn: "GLOBE_HEAD",
    hp: [148, 148], act: 2, type: "normal",
    img: "enemies/globe_head.png",
    moves: [{"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 6, "times": 3}, {"name": "电击掌", "intent": "attack", "damage": 13}, {"name": "电击掌", "intent": "buff", "strength": 2}, {"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 16}]
  },
  "GREMLIN_MERC": {
    name: "地精佣兵", nameEn: "GREMLIN_MERC",
    hp: [47, 49], act: 3, type: "normal",
    img: "enemies/gremlin_merc.png",
    moves: [{"name": "拿来", "intent": "attack", "damage": 7, "times": 2}, {"name": "双重猛击", "intent": "attack", "damage": 6, "times": 2}, {"name": "双重猛击", "intent": "buff", "strength": 2}, {"name": "嘿嘿", "intent": "attack", "damage": 8}]
  },
  "GUARDBOT": {
    name: "守护机器人", nameEn: "GUARDBOT",
    hp: [21, 25], act: 1, type: "normal",
    img: "enemies/guardbot.png",
    moves: [{"name": "守护", "intent": "buff", "strength": 2}]
  },
  "HAUNTED_SHIP": {
    name: "幽灵船", nameEn: "HAUNTED_SHIP",
    hp: [63, 63], act: 3, type: "normal",
    img: "enemies/haunted_ship.png",
    moves: [{"name": "撞击速度", "intent": "attack", "damage": 10}, {"name": "扫击", "intent": "attack", "damage": 13}, {"name": "践踏", "intent": "attack", "damage": 4, "times": 3}, {"name": "纠缠", "intent": "buff", "strength": 2}]
  },
  "HUNTER_KILLER": {
    name: "猎人杀手", nameEn: "HUNTER_KILLER",
    hp: [121, 121], act: 2, type: "normal",
    img: "enemies/hunter_killer.png",
    moves: [{"name": "嫩化黏液", "intent": "buff", "strength": 2}, {"name": "啃咬", "intent": "attack", "damage": 17}, {"name": "刺穿", "intent": "attack", "damage": 7, "times": 3}]
  },
  "INFESTED_PRISM": {
    name: "感染棱柱", nameEn: "INFESTED_PRISM",
    hp: [200, 200], act: 3, type: "elite",
    img: "enemies/infested_prism.png",
    moves: [{"name": "刺击", "intent": "attack", "damage": 22}, {"name": "辐射", "intent": "attack", "damage": 16}, {"name": "辐射", "intent": "buff", "strength": 2}, {"name": "旋风", "intent": "attack", "damage": 9, "times": 3}]
  },
  "INKLET": {
    name: "墨宝", nameEn: "INKLET",
    hp: [11, 17], act: 2, type: "normal",
    img: "enemies/inklet.png",
    moves: [{"name": "刺击", "intent": "attack", "damage": 3}, {"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 2, "times": 3}, {"name": "锐利凝视", "intent": "attack", "damage": 10}]
  },
  "KIN_FOLLOWER": {
    name: "同族信徒", nameEn: "KIN_FOLLOWER",
    hp: [58, 59], act: 2, type: "normal",
    img: "enemies/kin_follower.png",
    moves: [{"name": "快速斩击", "intent": "attack", "damage": 5}, {"name": "回旋镖", "intent": "attack", "damage": 2, "times": 2}, {"name": "力量之舞", "intent": "buff", "strength": 2}]
  },
  "KIN_PRIEST": {
    name: "同族神官", nameEn: "KIN_PRIEST",
    hp: [190, 190], act: 3, type: "boss",
    img: "enemies/kin_priest.png",
    moves: [{"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 8}, {"name": "策略-这个敌人将会对你施", "intent": "buff", "strength": 2}, {"name": "灵魂光束", "intent": "attack", "damage": 3, "times": 3}, {"name": "黑暗仪式", "intent": "buff", "strength": 2}]
  },
  "KNOWLEDGE_DEMON": {
    name: "知识恶魔", nameEn: "KNOWLEDGE_DEMON",
    hp: [379, 379], act: 2, type: "boss",
    img: "enemies/knowledge_demon.png",
    moves: [{"name": "知识的诅咒", "intent": "buff", "strength": 2}, {"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 17}, {"name": "知识过载", "intent": "attack", "damage": 8, "times": 3}, {"name": "思考", "intent": "attack", "damage": 11}]
  },
  "LAGAVULIN_MATRIARCH": {
    name: "乐加维林族母", nameEn: "LAGAVULIN_MATRIARCH",
    hp: [222, 222], act: 3, type: "boss",
    img: "enemies/lagavulin_matriarch.png",
    moves: [{"name": "沉睡", "intent": "buff", "strength": 2}, {"name": "斩击", "intent": "attack", "damage": 19}, {"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 12}, {"name": "策略-这个敌人将会获得格", "intent": "buff", "strength": 2}]
  },
  "LEAF_SLIME_M": {
    name: "树叶史莱姆（中）", nameEn: "LEAF_SLIME_M",
    hp: [32, 35], act: 1, type: "normal",
    img: "enemies/leaf_slime_m.png",
    moves: [{"name": "团块射击", "intent": "attack", "damage": 8}, {"name": "黏糊射击", "intent": "buff", "strength": 2}]
  },
  "LEAF_SLIME_S": {
    name: "树叶史莱姆（小）", nameEn: "LEAF_SLIME_S",
    hp: [11, 15], act: 2, type: "normal",
    img: "enemies/leaf_slime_s.png",
    moves: [{"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 3}, {"name": "黏液", "intent": "buff", "strength": 2}]
  },
  "LIVING_FOG": {
    name: "活雾", nameEn: "LIVING_FOG",
    hp: [80, 80], act: 1, type: "normal",
    img: "enemies/living_fog.png",
    moves: [{"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 8}, {"name": "策略-这个敌人将会对你施", "intent": "buff", "strength": 2}, {"name": "膨胀", "intent": "attack", "damage": 5}, {"name": "膨胀", "intent": "buff", "strength": 2}]
  },
  "LIVING_SHIELD": {
    name: "活体盾", nameEn: "LIVING_SHIELD",
    hp: [55, 55], act: 3, type: "normal",
    img: "enemies/living_shield.png",
    moves: [{"name": "盾击", "intent": "attack", "damage": 6}, {"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 16}, {"name": "策略-这个敌人将会强化自", "intent": "buff", "strength": 2}]
  },
  "LOUSE_PROGENITOR": {
    name: "虱虫之祖", nameEn: "LOUSE_PROGENITOR",
    hp: [134, 136], act: 2, type: "normal",
    img: "enemies/louse_progenitor.png",
    moves: [{"name": "吐网炮", "intent": "attack", "damage": 9}, {"name": "吐网炮", "intent": "buff", "strength": 2}, {"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 14}, {"name": "蜷身成长", "intent": "buff", "strength": 2}]
  },
  "MAGI_KNIGHT": {
    name: "魔法骑士", nameEn: "MAGI_KNIGHT",
    hp: [82, 82], act: 1, type: "elite",
    img: "enemies/magi_knight.png",
    moves: [{"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 6}, {"name": "策略-这个敌人将会获得格", "intent": "buff", "strength": 2}, {"name": "策略-这个敌人将会对你施", "intent": "buff", "strength": 2}, {"name": "魔法炸弹", "intent": "attack", "damage": 35}]
  },
  "MAWLER": {
    name: "蛮兽", nameEn: "MAWLER",
    hp: [72, 72], act: 1, type: "normal",
    img: "enemies/mawler.png",
    moves: [{"name": "狂乱撕扯", "intent": "attack", "damage": 14}, {"name": "怒吼", "intent": "buff", "strength": 2}, {"name": "爪击", "intent": "attack", "damage": 4, "times": 2}]
  },
  "MECHA_KNIGHT": {
    name: "机甲骑士", nameEn: "MECHA_KNIGHT",
    hp: [300, 300], act: 3, type: "elite",
    img: "enemies/mecha_knight.png",
    moves: [{"name": "冲锋", "intent": "attack", "damage": 20}, {"name": "喷火器", "intent": "buff", "strength": 2}, {"name": "举起蓄力", "intent": "buff", "strength": 2}, {"name": "举起蓄力", "intent": "buff", "strength": 2}]
  },
  "MYSTERIOUS_KNIGHT": {
    name: "神秘骑士", nameEn: "MYSTERIOUS_KNIGHT",
    hp: [101, 101], act: 1, type: "normal",
    img: "enemies/mysterious_knight.png",
    moves: [{"name": "策略-这个敌人的行动模式", "intent": "buff", "strength": 2}]
  },
  "MYTE": {
    name: "异螨", nameEn: "MYTE",
    hp: [61, 67], act: 1, type: "normal",
    img: "enemies/myte.png",
    moves: [{"name": "浓毒", "intent": "buff", "strength": 2}, {"name": "啃咬", "intent": "attack", "damage": 13}, {"name": "吸吮", "intent": "attack", "damage": 4}, {"name": "吸吮", "intent": "buff", "strength": 2}]
  },
  "NIBBIT": {
    name: "小啃兽", nameEn: "NIBBIT",
    hp: [42, 46], act: 1, type: "normal",
    img: "enemies/nibbit.png",
    moves: [{"name": "顶撞", "intent": "attack", "damage": 12}, {"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 6}, {"name": "策略-这个敌人将会获得格", "intent": "buff", "strength": 2}, {"name": "哈气", "intent": "buff", "strength": 2}]
  },
  "NOISEBOT": {
    name: "噪音机器人", nameEn: "NOISEBOT",
    hp: [23, 28], act: 1, type: "normal",
    img: "enemies/noisebot.png",
    moves: [{"name": "噪音", "intent": "buff", "strength": 2}]
  },
  "OSTY": {
    name: "奥斯提", nameEn: "OSTY",
    hp: [1, 1], act: 2, type: "normal",
    img: "enemies/osty.png",
    moves: [{"name": "策略-这个敌人的行动模式", "intent": "buff", "strength": 2}]
  },
  "OVICOPTER": {
    name: "直飞产卵虫", nameEn: "OVICOPTER",
    hp: [124, 130], act: 1, type: "normal",
    img: "enemies/ovicopter.png",
    moves: [{"name": "产卵", "intent": "buff", "strength": 2}, {"name": "猛砸", "intent": "attack", "damage": 16}, {"name": "嫩化", "intent": "attack", "damage": 7}, {"name": "嫩化", "intent": "buff", "strength": 2}]
  },
  "OWL_MAGISTRATE": {
    name: "猫头鹰法官", nameEn: "OWL_MAGISTRATE",
    hp: [231, 231], act: 3, type: "normal",
    img: "enemies/owl_magistrate.png",
    moves: [{"name": "法官审查", "intent": "attack", "damage": 16}, {"name": "猛啄袭击", "intent": "attack", "damage": 4, "times": 5}, {"name": "飞法行为", "intent": "buff", "strength": 2}, {"name": "裁决", "intent": "attack", "damage": 33}]
  },
  "PAELS_LEGION": {
    name: "佩尔的士兵", nameEn: "PAELS_LEGION",
    hp: [9999, 9999], act: 2, type: "normal",
    img: "enemies/paels_legion.png",
    moves: [{"name": "策略-这个敌人的行动模式", "intent": "buff", "strength": 2}]
  },
  "PARAFRIGHT": {
    name: "寄生惧魔", nameEn: "PARAFRIGHT",
    hp: [21, 21], act: 3, type: "normal",
    img: "enemies/parafright.png",
    moves: [{"name": "砸击", "intent": "attack", "damage": 16}]
  },
  "PHANTASMAL_GARDENER": {
    name: "花园幽灵鳗", nameEn: "PHANTASMAL_GARDENER",
    hp: [28, 32], act: 2, type: "elite",
    img: "enemies/phantasmal_gardener.png",
    moves: [{"name": "啃咬", "intent": "attack", "damage": 5}, {"name": "甩动", "intent": "attack", "damage": 7}, {"name": "猛晃", "intent": "attack", "damage": 1, "times": 3}, {"name": "变大", "intent": "buff", "strength": 2}]
  },
  "PHROG_PARASITE": {
    name: "异蛙寄生虫", nameEn: "PHROG_PARASITE",
    hp: [61, 64], act: 3, type: "elite",
    img: "enemies/phrog_parasite.png",
    moves: [{"name": "感染", "intent": "buff", "strength": 2}, {"name": "甩动", "intent": "attack", "damage": 4, "times": 4}]
  },
  "PUNCH_CONSTRUCT": {
    name: "拳击构装体", nameEn: "PUNCH_CONSTRUCT",
    hp: [55, 55], act: 3, type: "normal",
    img: "enemies/punch_construct.png",
    moves: [{"name": "准备就绪", "intent": "buff", "strength": 2}, {"name": "强力拳", "intent": "attack", "damage": 14}, {"name": "快速拳", "intent": "attack", "damage": 5, "times": 2}, {"name": "快速拳", "intent": "buff", "strength": 2}]
  },
  "QUEEN": {
    name: "女王", nameEn: "QUEEN",
    hp: [400, 400], act: 3, type: "boss",
    img: "enemies/queen.png",
    moves: [{"name": "策略-这个敌人将会对你施", "intent": "buff", "strength": 2}, {"name": "为我尽力燃烧吧", "intent": "buff", "strength": 2}, {"name": "为我尽力燃烧吧", "intent": "buff", "strength": 2}, {"name": "将头砍下", "intent": "attack", "damage": 3, "times": 5}]
  },
  "ROCKET": {
    name: "火箭", nameEn: "ROCKET",
    hp: [189, 189], act: 1, type: "boss",
    img: "enemies/rocket.png",
    moves: [{"name": "瞄准十字", "intent": "attack", "damage": 3}, {"name": "精准光束", "intent": "attack", "damage": 18}, {"name": "蓄能", "intent": "buff", "strength": 2}, {"name": "激光", "intent": "attack", "damage": 31}]
  },
  "SCROLL_OF_BITING": {
    name: "咬人卷轴", nameEn: "SCROLL_OF_BITING",
    hp: [30, 37], act: 1, type: "normal",
    img: "enemies/scroll_of_biting.png",
    moves: [{"name": "大啃", "intent": "attack", "damage": 14}, {"name": "咀嚼", "intent": "attack", "damage": 5, "times": 2}, {"name": "更多牙齿", "intent": "buff", "strength": 2}]
  },
  "SEAPUNK": {
    name: "海洋混混", nameEn: "SEAPUNK",
    hp: [44, 46], act: 2, type: "normal",
    img: "enemies/seapunk.png",
    moves: [{"name": "海洋踢", "intent": "attack", "damage": 11}, {"name": "回旋踢", "intent": "attack", "damage": 2, "times": 4}, {"name": "吐泡泡", "intent": "buff", "strength": 2}, {"name": "吐泡泡", "intent": "buff", "strength": 2}]
  },
  "SEWER_CLAM": {
    name: "下水道蚌", nameEn: "SEWER_CLAM",
    hp: [56, 56], act: 2, type: "normal",
    img: "enemies/sewer_clam.png",
    moves: [{"name": "增压", "intent": "buff", "strength": 2}, {"name": "喷射", "intent": "attack", "damage": 10}]
  },
  "SHRINKER_BEETLE": {
    name: "缩小甲虫", nameEn: "SHRINKER_BEETLE",
    hp: [38, 40], act: 2, type: "normal",
    img: "enemies/shrinker_beetle.png",
    moves: [{"name": "缩小", "intent": "buff", "strength": 2}, {"name": "大啃", "intent": "attack", "damage": 7}, {"name": "践踏", "intent": "attack", "damage": 13}]
  },
  "SKULKING_COLONY": {
    name: "鬼祟珊瑚群", nameEn: "SKULKING_COLONY",
    hp: [70, 70], act: 3, type: "elite",
    img: "enemies/skulking_colony.png",
    moves: [{"name": "惯性", "intent": "buff", "strength": 2}, {"name": "惯性", "intent": "buff", "strength": 2}, {"name": "猛冲", "intent": "attack", "damage": 16}, {"name": "超级蟹", "intent": "attack", "damage": 6, "times": 2}]
  },
  "SLIMED_BERSERKER": {
    name: "史莱姆狂战士", nameEn: "SLIMED_BERSERKER",
    hp: [261, 261], act: 1, type: "normal",
    img: "enemies/slimed_berserker.png",
    moves: [{"name": "策略-这个敌人将会向你的", "intent": "buff", "strength": 2}, {"name": "策略-这个敌人将会对你施", "intent": "buff", "strength": 2}, {"name": "策略-这个敌人将会强化自", "intent": "buff", "strength": 2}, {"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 30}]
  },
  "SLITHERING_STRANGLER": {
    name: "蛇行扼杀者", nameEn: "SLITHERING_STRANGLER",
    hp: [53, 55], act: 3, type: "normal",
    img: "enemies/slithering_strangler.png",
    moves: [{"name": "缠身", "intent": "buff", "strength": 2}, {"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 7}, {"name": "策略-这个敌人将会获得格", "intent": "buff", "strength": 2}, {"name": "甩动", "intent": "attack", "damage": 12}]
  },
  "SLUDGE_SPINNER": {
    name: "淤泥旋螺", nameEn: "SLUDGE_SPINNER",
    hp: [37, 39], act: 3, type: "normal",
    img: "enemies/sludge_spinner.png",
    moves: [{"name": "喷油", "intent": "attack", "damage": 8}, {"name": "喷油", "intent": "buff", "strength": 2}, {"name": "砸击", "intent": "attack", "damage": 11}, {"name": "狂怒", "intent": "attack", "damage": 6}]
  },
  "SLUMBERING_BEETLE": {
    name: "熟睡甲虫", nameEn: "SLUMBERING_BEETLE",
    hp: [86, 86], act: 1, type: "normal",
    img: "enemies/slumbering_beetle.png",
    moves: [{"name": "打鼾", "intent": "buff", "strength": 2}, {"name": "出击", "intent": "attack", "damage": 16}, {"name": "出击", "intent": "buff", "strength": 2}]
  },
  "SNAPPING_JAXFRUIT": {
    name: "闪光贾克斯果", nameEn: "SNAPPING_JAXFRUIT",
    hp: [31, 33], act: 3, type: "normal",
    img: "enemies/snapping_jaxfruit.png",
    moves: [{"name": "能量球", "intent": "attack", "damage": 3}, {"name": "能量球", "intent": "buff", "strength": 2}]
  },
  "SNEAKY_GREMLIN": {
    name: "卑鄙地精", nameEn: "SNEAKY_GREMLIN",
    hp: [10, 14], act: 2, type: "normal",
    img: "enemies/sneaky_gremlin.png",
    moves: [{"name": "策略-这个敌人将会处于击", "intent": "buff", "strength": 2}, {"name": "冲撞", "intent": "attack", "damage": 9}]
  },
  "SOUL_FYSH": {
    name: "灵魂异鱼", nameEn: "SOUL_FYSH",
    hp: [211, 211], act: 2, type: "boss",
    img: "enemies/soul_fysh.png",
    moves: [{"name": "策略-这个敌人将会向你的", "intent": "buff", "strength": 2}, {"name": "排气", "intent": "attack", "damage": 16}, {"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 7}, {"name": "策略-这个敌人将会强化自", "intent": "buff", "strength": 2}]
  },
  "SOUL_NEXUS": {
    name: "灵魂枢纽", nameEn: "SOUL_NEXUS",
    hp: [234, 234], act: 3, type: "elite",
    img: "enemies/soul_nexus.png",
    moves: [{"name": "灵魂灼烧", "intent": "attack", "damage": 29}, {"name": "大漩涡", "intent": "attack", "damage": 6, "times": 4}, {"name": "汲取生命", "intent": "attack", "damage": 18}, {"name": "汲取生命", "intent": "buff", "strength": 2}]
  },
  "SPECTRAL_KNIGHT": {
    name: "幽灵骑士", nameEn: "SPECTRAL_KNIGHT",
    hp: [93, 93], act: 1, type: "elite",
    img: "enemies/spectral_knight.png",
    moves: [{"name": "恶咒", "intent": "buff", "strength": 2}, {"name": "灵魂斩击", "intent": "attack", "damage": 15}, {"name": "灵魂火焰", "intent": "attack", "damage": 3, "times": 3}]
  },
  "SPINY_TOAD": {
    name: "棘刺蟾蜍", nameEn: "SPINY_TOAD",
    hp: [116, 119], act: 2, type: "normal",
    img: "enemies/spiny_toad.png",
    moves: [{"name": "伸出尖刺", "intent": "buff", "strength": 2}, {"name": "尖刺爆破", "intent": "attack", "damage": 23}, {"name": "吐舌", "intent": "attack", "damage": 17}]
  },
  "STABBOT": {
    name: "戳刺机器人", nameEn: "STABBOT",
    hp: [23, 28], act: 1, type: "normal",
    img: "enemies/stabbot.png",
    moves: [{"name": "戳刺", "intent": "attack", "damage": 11}, {"name": "戳刺", "intent": "buff", "strength": 2}]
  },
  "TERROR_EEL": {
    name: "骇鳗", nameEn: "TERROR_EEL",
    hp: [140, 140], act: 1, type: "elite",
    img: "enemies/terror_eel.png",
    moves: [{"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 17}, {"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 3, "times": 3}, {"name": "策略-这个敌人将会强化自", "intent": "buff", "strength": 2}, {"name": "策略-这个敌人将会处于击", "intent": "buff", "strength": 2}]
  },
  "THE_FORGOTTEN": {
    name: "遗忘之物", nameEn: "THE_FORGOTTEN",
    hp: [106, 106], act: 2, type: "normal",
    img: "enemies/the_forgotten.png",
    moves: [{"name": "瘴气", "intent": "buff", "strength": 2}, {"name": "瘴气", "intent": "buff", "strength": 2}, {"name": "瘴气", "intent": "buff", "strength": 2}, {"name": "恐惧", "intent": "attack", "damage": 15}]
  },
  "THE_INSATIABLE": {
    name: "无厌沙虫", nameEn: "THE_INSATIABLE",
    hp: [321, 321], act: 1, type: "boss",
    img: "enemies/the_insatiable.png",
    moves: [{"name": "液化地面", "intent": "buff", "strength": 2}, {"name": "液化地面", "intent": "buff", "strength": 2}, {"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 8, "times": 2}, {"name": "前扑啃咬", "intent": "attack", "damage": 28}]
  },
  "THE_LOST": {
    name: "失落之物", nameEn: "THE_LOST",
    hp: [93, 93], act: 1, type: "normal",
    img: "enemies/the_lost.png",
    moves: [{"name": "致残雾霾", "intent": "buff", "strength": 2}, {"name": "致残雾霾", "intent": "buff", "strength": 2}, {"name": "眼部激光", "intent": "attack", "damage": 4, "times": 2}]
  },
  "THE_OBSCURA": {
    name: "胧光怪", nameEn: "THE_OBSCURA",
    hp: [123, 123], act: 1, type: "normal",
    img: "enemies/the_obscura.png",
    moves: [{"name": "幻象", "intent": "buff", "strength": 2}, {"name": "锐利凝视", "intent": "attack", "damage": 10}, {"name": "策略-这个敌人将会强化自", "intent": "buff", "strength": 2}, {"name": "硬化攻击", "intent": "attack", "damage": 6}]
  },
  "THIEVING_HOPPER": {
    name: "偷窃草蜢", nameEn: "THIEVING_HOPPER",
    hp: [79, 79], act: 3, type: "normal",
    img: "enemies/thieving_hopper.png",
    moves: [{"name": "偷盗", "intent": "attack", "damage": 17}, {"name": "偷盗", "intent": "buff", "strength": 2}, {"name": "抢夺", "intent": "attack", "damage": 14}, {"name": "帽子戏法", "intent": "attack", "damage": 21}]
  },
  "TOADPOLE": {
    name: "蟾蜍蝌蚪", nameEn: "TOADPOLE",
    hp: [21, 25], act: 3, type: "normal",
    img: "enemies/toadpole.png",
    moves: [{"name": "吐刺", "intent": "attack", "damage": 3, "times": 3}, {"name": "旋转", "intent": "attack", "damage": 7}, {"name": "带刺", "intent": "buff", "strength": 2}]
  },
  "TORCH_HEAD_AMALGAM": {
    name: "火炬头聚合体", nameEn: "TORCH_HEAD_AMALGAM",
    hp: [199, 199], act: 3, type: "normal",
    img: "enemies/torch_head_amalgam.png",
    moves: [{"name": "冲撞", "intent": "attack", "damage": 18}, {"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 8, "times": 3}, {"name": "冲撞", "intent": "attack", "damage": 14}]
  },
  "TOUGH_EGG": {
    name: "结实的卵", nameEn: "TOUGH_EGG",
    hp: [14, 18], act: 1, type: "normal",
    img: "enemies/tough_egg.png",
    moves: [{"name": "孵化", "intent": "buff", "strength": 2}]
  },
  "TRACKER_RUBY_RAIDER": {
    name: "劫掠者追踪手", nameEn: "TRACKER_RUBY_RAIDER",
    hp: [21, 25], act: 3, type: "normal",
    img: "enemies/tracker_ruby_raider.png",
    moves: [{"name": "追踪", "intent": "buff", "strength": 2}, {"name": "放狗", "intent": "attack", "damage": 1, "times": 5}]
  },
  "TUNNELER": {
    name: "地道虫", nameEn: "TUNNELER",
    hp: [87, 87], act: 1, type: "normal",
    img: "enemies/tunneler.png",
    moves: [{"name": "啃咬", "intent": "attack", "damage": 13}, {"name": "钻洞", "intent": "buff", "strength": 2}, {"name": "钻洞", "intent": "buff", "strength": 2}, {"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 23}]
  },
  "TURRET_OPERATOR": {
    name: "高塔炮手", nameEn: "TURRET_OPERATOR",
    hp: [41, 41], act: 2, type: "normal",
    img: "enemies/turret_operator.png",
    moves: [{"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 3, "times": 5}, {"name": "策略-这个敌人将会强化自", "intent": "buff", "strength": 2}]
  },
  "TWIG_SLIME_M": {
    name: "树枝史莱姆（中）", nameEn: "TWIG_SLIME_M",
    hp: [26, 28], act: 3, type: "normal",
    img: "enemies/twig_slime_m.png",
    moves: [{"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 11}, {"name": "黏糊射击", "intent": "buff", "strength": 2}]
  },
  "TWIG_SLIME_S": {
    name: "树枝史莱姆（小）", nameEn: "TWIG_SLIME_S",
    hp: [7, 11], act: 1, type: "normal",
    img: "enemies/twig_slime_s.png",
    moves: [{"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 4}]
  },
  "TWO_TAILED_RAT": {
    name: "双尾鼠", nameEn: "TWO_TAILED_RAT",
    hp: [17, 21], act: 3, type: "normal",
    img: "enemies/two_tailed_rat.png",
    moves: [{"name": "抓挠", "intent": "attack", "damage": 8}, {"name": "疾病啃咬", "intent": "attack", "damage": 6}, {"name": "尖声嘶吼", "intent": "buff", "strength": 2}, {"name": "呼唤后援", "intent": "buff", "strength": 2}]
  },
  "VANTOM": {
    name: "墨影幻灵", nameEn: "VANTOM",
    hp: [173, 173], act: 3, type: "boss",
    img: "enemies/vantom.png",
    moves: [{"name": "墨迹", "intent": "attack", "damage": 7}, {"name": "墨水长枪", "intent": "attack", "damage": 6, "times": 2}, {"name": "肢解", "intent": "attack", "damage": 26}, {"name": "肢解", "intent": "buff", "strength": 2}]
  },
  "VINE_SHAMBLER": {
    name: "藤蔓蹒跚者", nameEn: "VINE_SHAMBLER",
    hp: [61, 61], act: 3, type: "normal",
    img: "enemies/vine_shambler.png",
    moves: [{"name": "紧绕藤蔓", "intent": "attack", "damage": 8}, {"name": "紧绕藤蔓", "intent": "buff", "strength": 2}, {"name": "挥击", "intent": "attack", "damage": 6, "times": 2}, {"name": "大啃", "intent": "attack", "damage": 16}]
  },
  "WATERFALL_GIANT": {
    name: "瀑布巨兽", nameEn: "WATERFALL_GIANT",
    hp: [240, 240], act: 2, type: "boss",
    img: "enemies/waterfall_giant.png",
    moves: [{"name": "增压", "intent": "buff", "strength": 2}, {"name": "践踏", "intent": "attack", "damage": 15}, {"name": "践踏", "intent": "buff", "strength": 2}, {"name": "践踏", "intent": "buff", "strength": 2}]
  },
  "WRIGGLER": {
    name: "扭动虫", nameEn: "WRIGGLER",
    hp: [17, 21], act: 2, type: "elite",
    img: "enemies/wriggler.png",
    moves: [{"name": "攻势-这个敌人将要攻击造", "intent": "attack", "damage": 6}, {"name": "策略-这个敌人将会强化自", "intent": "buff", "strength": 2}, {"name": "策略-这个敌人将会向你的", "intent": "buff", "strength": 2}, {"name": "策略-这个敌人将会处于击", "intent": "buff", "strength": 2}]
  },
  "ZAPBOT": {
    name: "电击机器人", nameEn: "ZAPBOT",
    hp: [23, 28], act: 1, type: "normal",
    img: "enemies/zapbot.png",
    moves: [{"name": "电击", "intent": "attack", "damage": 14}]
  },
}

export default enemies

export function getEnemy (id) { return enemies[id] || null }
export function getEnemiesByAct (act, type) {
  return Object.entries(enemies).filter(([id, e]) => e.act === act && (!type || e.type === type)).map(([id, e]) => ({ id, ...e }))
}