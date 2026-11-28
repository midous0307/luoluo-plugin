// 杀戮尖塔2 真实遗物数据（自动生成，请勿手改）
const relics = {
  "AKABEKO": {
    name: "赤牛", nameEn: "AKABEKO",
    img: "relics/akabeko.png",
    desc: "在每场战斗开始时，获得8点活力。", effect: {"type": "startPower", "amount": 8, "trigger": "battleStart"}
  },
  "ALCHEMICAL_COFFER": {
    name: "炼金箱", nameEn: "ALCHEMICAL_COFFER",
    img: "relics/alchemical_coffer.png",
    desc: "拾起时，获得4个放有随机药水的药水栏位。", effect: {"type": "passive"}
  },
  "AMETHYST_AUBERGINE": {
    name: "紫水晶茄子", nameEn: "AMETHYST_AUBERGINE",
    img: "relics/amethyst_aubergine.png",
    desc: "敌人额外掉落10金币。", effect: {"type": "passive"}
  },
  "ANCHOR": {
    name: "锚", nameEn: "ANCHOR",
    img: "relics/anchor.png",
    desc: "每场战斗开始时获得10点格挡。", effect: {"type": "startPower", "amount": 10, "trigger": "battleStart"}
  },
  "ARCANE_SCROLL": {
    name: "奥术卷轴", nameEn: "ARCANE_SCROLL",
    img: "relics/arcane_scroll.png",
    desc: "拾起时，将一张随机稀有牌加入你的牌组。", effect: {"type": "passive"}
  },
  "ARCHAIC_TOOTH": {
    name: "古老牙齿", nameEn: "ARCHAIC_TOOTH",
    img: "relics/archaic_tooth.png",
    desc: "拾起时，将一张初始卡牌变化为先古版本。", effect: {"type": "passive"}
  },
  "ART_OF_WAR": {
    name: "孙子兵法", nameEn: "ART_OF_WAR",
    img: "relics/art_of_war.png",
    desc: "如果你在本回合中没有打出过攻击牌，则在下一回合额外获得1点1点能量。", effect: {"type": "startPower", "amount": 1}
  },
  "ASTROLABE": {
    name: "星盘", nameEn: "ASTROLABE",
    img: "relics/astrolabe.png",
    desc: "拾起时，选择3张牌进行变化，然后将这些牌升级。", effect: {"type": "passive"}
  },
  "BAG_OF_MARBLES": {
    name: "弹珠袋", nameEn: "BAG_OF_MARBLES",
    img: "relics/bag_of_marbles.png",
    desc: "在每场战斗开始时，给予所有敌人1层易伤。", effect: {"type": "passive", "trigger": "battleStart"}
  },
  "BAG_OF_PREPARATION": {
    name: "准备背包", nameEn: "BAG_OF_PREPARATION",
    img: "relics/bag_of_preparation.png",
    desc: "在每场战斗开始时，额外抽2张牌。", effect: {"type": "passive", "trigger": "battleStart"}
  },
  "BEATING_REMNANT": {
    name: "律动残余", nameEn: "BEATING_REMNANT",
    img: "relics/beating_remnant.png",
    desc: "你在一回合内失去的生命值不会超过20点。", effect: {"type": "passive"}
  },
  "BEAUTIFUL_BRACELET": {
    name: "华美手镯", nameEn: "BEAUTIFUL_BRACELET",
    img: "relics/beautiful_bracelet.png",
    desc: "拾起时，从你的牌组中选择3张牌，附魔：迅捷3。", effect: {"type": "passive"}
  },
  "BELLOWS": {
    name: "风箱", nameEn: "BELLOWS",
    img: "relics/bellows.png",
    desc: "你在每场战斗开始时的手牌，将被升级。", effect: {"type": "passive", "trigger": "battleStart"}
  },
  "BELT_BUCKLE": {
    name: "腰带扣", nameEn: "BELT_BUCKLE",
    img: "relics/belt_buckle.png",
    desc: "当你没有药水时，你额外拥有2点敏捷。", effect: {"type": "passive"}
  },
  "BIG_HAT": {
    name: "大帽子", nameEn: "BIG_HAT",
    img: "relics/big_hat.png",
    desc: "在每场战斗开始时，将2张随机虚无牌加入你的手牌。", effect: {"type": "passive", "trigger": "battleStart"}
  },
  "BIG_MUSHROOM": {
    name: "大蘑菇", nameEn: "BIG_MUSHROOM",
    img: "relics/big_mushroom.png",
    desc: "拾起时，将你的最大生命值提升20。在每场战斗开始时，少抽2张牌。", effect: {"type": "passive", "trigger": "battleStart"}
  },
  "BIIIG_HUG": {
    name: "大～抱抱", nameEn: "BIIIG_HUG",
    img: "relics/biiig_hug.png",
    desc: "拾起时，从你的牌组中移除4张牌。每当你的抽牌堆打乱洗牌时，将一张煤灰加入你的抽牌堆。", effect: {"type": "passive"}
  },
  "BING_BONG": {
    name: "冰梆", nameEn: "BING_BONG",
    img: "relics/bing_bong.png",
    desc: "每当你往牌组中增添卡牌时，都将额外添加一张相同的牌。", effect: {"type": "passive"}
  },
  "BLACK_BLOOD": {
    name: "黑暗之血", nameEn: "BLACK_BLOOD",
    img: "relics/black_blood.png",
    desc: "在战斗结束时，回复12点生命。", effect: {"type": "heal"}
  },
  "BLACK_STAR": {
    name: "黑星", nameEn: "BLACK_STAR",
    img: "relics/black_star.png",
    desc: "精英敌人在被打败时多掉落一件遗物。", effect: {"type": "passive"}
  },
  "BLESSED_ANTLER": {
    name: "赐福鹿角", nameEn: "BLESSED_ANTLER",
    img: "relics/blessed_antler.png",
    desc: "在每回合开始时获得1点能量。在战斗开始时，将3张晕眩放入你的抽牌堆。", effect: {"type": "startPower", "amount": 1, "trigger": "battleStart"}
  },
  "BLOOD_SOAKED_ROSE": {
    name: "血染玫瑰", nameEn: "BLOOD_SOAKED_ROSE",
    img: "relics/blood_soaked_rose.png",
    desc: "拾起时，将1张执迷加入你的牌组。在回合开始时获得1点能量。", effect: {"type": "startPower", "amount": 1}
  },
  "BLOOD_VIAL": {
    name: "小血瓶", nameEn: "BLOOD_VIAL",
    img: "relics/blood_vial.png",
    desc: "在每场战斗开始时，回复2点生命。", effect: {"type": "heal", "trigger": "battleStart"}
  },
  "BONE_FLUTE": {
    name: "骨笛", nameEn: "BONE_FLUTE",
    img: "relics/bone_flute.png",
    desc: "每当奥斯提攻击时，获得2点格挡。", effect: {"type": "startPower", "amount": 2}
  },
  "BONE_TEA": {
    name: "骨茶", nameEn: "BONE_TEA",
    img: "relics/bone_tea.png",
    desc: "在你接下来的场战斗开始时，升级你的初始手牌。", effect: {"type": "passive", "trigger": "battleStart"}
  },
  "BOOKMARK": {
    name: "书签", nameEn: "BOOKMARK",
    img: "relics/bookmark.png",
    desc: "在每个回合结束时，将随机一张被保留的牌，直到被打出前耗能减少1。", effect: {"type": "passive"}
  },
  "BOOK_OF_FIVE_RINGS": {
    name: "五轮书", nameEn: "BOOK_OF_FIVE_RINGS",
    img: "relics/book_of_five_rings.png",
    desc: "你每将5张牌加入你的牌组时，回复15点生命。", effect: {"type": "heal"}
  },
  "BOOK_REPAIR_KNIFE": {
    name: "修书小刀", nameEn: "BOOK_REPAIR_KNIFE",
    img: "relics/book_repair_knife.png",
    desc: "每当有一名不是“爪牙”的敌人死于灾厄时，回复3点生命。", effect: {"type": "heal"}
  },
  "BOOMING_CONCH": {
    name: "轰鸣海螺", nameEn: "BOOMING_CONCH",
    img: "relics/booming_conch.png",
    desc: "在精英战的战斗开始时，额外抽2张牌，获得1点能量。", effect: {"type": "startPower", "amount": 1, "trigger": "battleStart"}
  },
  "BOUND_PHYLACTERY": {
    name: "缚魂命匣", nameEn: "BOUND_PHYLACTERY",
    img: "relics/bound_phylactery.png",
    desc: "在你的回合开始时，召唤1", effect: {"type": "passive"}
  },
  "BOWLER_HAT": {
    name: "圆顶礼帽", nameEn: "BOWLER_HAT",
    img: "relics/bowler_hat.png",
    desc: "额外获得20%的金币。", effect: {"type": "passive"}
  },
  "BREAD": {
    name: "面包", nameEn: "BREAD",
    img: "relics/bread.png",
    desc: "在你的第一个回合开始时，失去2点能量。在其余的回合开始时，获得1点能量。", effect: {"type": "startPower", "amount": 1}
  },
  "BRILLIANT_SCARF": {
    name: "艳丽围巾", nameEn: "BRILLIANT_SCARF",
    img: "relics/brilliant_scarf.png",
    desc: "你每回合打出的第5张牌可以被免费打出。", effect: {"type": "passive"}
  },
  "BRIMSTONE": {
    name: "硫磺", nameEn: "BRIMSTONE",
    img: "relics/brimstone.png",
    desc: "", effect: {"type": "passive"}
  },
  "BRONZE_SCALES": {
    name: "铜质鳞片", nameEn: "BRONZE_SCALES",
    img: "relics/bronze_scales.png",
    desc: "在每场战斗开始时，获得3点荆棘。", effect: {"type": "startPower", "amount": 3, "trigger": "battleStart"}
  },
  "BURNING_BLOOD": {
    name: "燃烧之血", nameEn: "BURNING_BLOOD",
    img: "relics/burning_blood.png",
    desc: "在战斗结束时，回复6点生命。", effect: {"type": "heal"}
  },
  "BURNING_STICKS": {
    name: "燃烧木棍", nameEn: "BURNING_STICKS",
    img: "relics/burning_sticks.png",
    desc: "每场战斗中你第一次消耗技能牌时，将那张牌的复制品加入你的手牌", effect: {"type": "passive"}
  },
  "BYRDPIP": {
    name: "异鸟宝宝", nameEn: "BYRDPIP",
    img: "relics/byrdpip.png",
    desc: "拾起时，获得一张异鸟扑击。一只幼年异鸟会在战斗中陪伴你。", effect: {"type": "passive"}
  },
  "CALLING_BELL": {
    name: "召唤铃铛", nameEn: "CALLING_BELL",
    img: "relics/calling_bell.png",
    desc: "拾起时，获得一个独特的诅咒和3件遗物。", effect: {"type": "passive"}
  },
  "CANDELABRA": {
    name: "烛台", nameEn: "CANDELABRA",
    img: "relics/candelabra.png",
    desc: "在你的第2回合开始时，获得2点能量。", effect: {"type": "startPower", "amount": 2}
  },
  "CAPTAINS_WHEEL": {
    name: "舵盘", nameEn: "CAPTAINS_WHEEL",
    img: "relics/captains_wheel.png",
    desc: "在你的第三回合开始时，获得18点格挡。", effect: {"type": "startPower", "amount": 18}
  },
  "CAULDRON": {
    name: "大锅", nameEn: "CAULDRON",
    img: "relics/cauldron.png",
    desc: "拾起时，制作5瓶随机药水。", effect: {"type": "passive"}
  },
  "CENTENNIAL_PUZZLE": {
    name: "百年积木", nameEn: "CENTENNIAL_PUZZLE",
    img: "relics/centennial_puzzle.png",
    desc: "你在每场战斗中第一次损失生命值时，抽3张牌。", effect: {"type": "passive"}
  },
  "CHANDELIER": {
    name: "吊灯", nameEn: "CHANDELIER",
    img: "relics/chandelier.png",
    desc: "在你的第三回合开始时，获得3点能量。", effect: {"type": "startPower", "amount": 3}
  },
  "CHARONS_ASHES": {
    name: "卡戎之灰", nameEn: "CHARONS_ASHES",
    img: "relics/charons_ashes.png",
    desc: "每当你消耗一张牌，对所有敌人造成3点伤害。", effect: {"type": "passive"}
  },
  "CHEMICAL_X": {
    name: "化学物X", nameEn: "CHEMICAL_X",
    img: "relics/chemical_x.png",
    desc: "耗能为X的牌的效果数值增加2点。", effect: {"type": "passive"}
  },
  "CHOICES_PARADOX": {
    name: "选择悖论", nameEn: "CHOICES_PARADOX",
    img: "relics/choices_paradox.png",
    desc: "在每场战斗开始时，你可以从5张随机牌中选择1张放入你的手牌。然后被选定的那张牌获得保留。", effect: {"type": "passive", "trigger": "battleStart"}
  },
  "CHOSEN_CHEESE": {
    name: "天选芝士", nameEn: "CHOSEN_CHEESE",
    img: "relics/chosen_cheese.png",
    desc: "在战斗结束时，获得1点最大生命值。", effect: {"type": "startPower", "amount": 1}
  },
  "CIRCLET": {
    name: "头环", nameEn: "CIRCLET",
    img: "relics/circlet.png",
    desc: "这是一个头环。", effect: {"type": "passive"}
  },
  "CLAWS": {
    name: "利爪", nameEn: "CLAWS",
    img: "relics/claws.png",
    desc: "拾起时，将至多6张牌变化为撕咬。", effect: {"type": "passive"}
  },
  "CLOAK_CLASP": {
    name: "斗篷扣", nameEn: "CLOAK_CLASP",
    img: "relics/cloak_clasp.png",
    desc: "在你的回合结束时，每有一张手牌，就获得1点格挡", effect: {"type": "startPower", "amount": 1}
  },
  "CRACKED_CORE": {
    name: "破损核心", nameEn: "CRACKED_CORE",
    img: "relics/cracked_core.png",
    desc: "在每场战斗开始时，生成1个闪电充能球。", effect: {"type": "passive", "trigger": "battleStart"}
  },
  "CROSSBOW": {
    name: "十字弓", nameEn: "CROSSBOW",
    img: "relics/crossbow.png",
    desc: "在你的回合开始时，将一张随机攻击牌加入你的手牌。这张牌在本回合可以免费打出。", effect: {"type": "passive"}
  },
  "CURSED_PEARL": {
    name: "诅咒珍珠", nameEn: "CURSED_PEARL",
    img: "relics/cursed_pearl.png",
    desc: "拾起时，获得一张贪婪，获得333金币。", effect: {"type": "passive"}
  },
  "DARKSTONE_PERIAPT": {
    name: "黑石护符", nameEn: "DARKSTONE_PERIAPT",
    img: "relics/darkstone_periapt.png",
    desc: "每当你获得一张诅咒，就将你的最大生命值提升6。", effect: {"type": "passive"}
  },
  "DATA_DISK": {
    name: "数据磁盘", nameEn: "DATA_DISK",
    img: "relics/data_disk.png",
    desc: "在每场战斗开始时，获得1点集中。", effect: {"type": "startPower", "amount": 1, "trigger": "battleStart"}
  },
  "DAUGHTER_OF_THE_WIND": {
    name: "风的女儿", nameEn: "DAUGHTER_OF_THE_WIND",
    img: "relics/daughter_of_the_wind.png",
    desc: "每当你打出一张攻击牌时，获得1点格挡。", effect: {"type": "startPower", "amount": 1}
  },
  "DELICATE_FROND": {
    name: "娇嫩蕨草", nameEn: "DELICATE_FROND",
    img: "relics/delicate_frond.png",
    desc: "在每场战斗开始时，用随机药水将你的空药水栏位填满。", effect: {"type": "passive", "trigger": "battleStart"}
  },
  "DEMON_TONGUE": {
    name: "恶魔之舌", nameEn: "DEMON_TONGUE",
    img: "relics/demon_tongue.png",
    desc: "当你第一次在自身回合内失去生命值时，回复等量的生命值。", effect: {"type": "heal"}
  },
  "DIAMOND_DIADEM": {
    name: "钻石头冠", nameEn: "DIAMOND_DIADEM",
    img: "relics/diamond_diadem.png",
    desc: "如果你在本回合打出的牌少于等于2张，则受到敌人的伤害减半。", effect: {"type": "passive"}
  },
  "DINGY_RUG": {
    name: "肮脏地毯", nameEn: "DINGY_RUG",
    img: "relics/dingy_rug.png",
    desc: "卡牌奖励现在会包括无色牌。", effect: {"type": "passive"}
  },
  "DISTINGUISHED_CAPE": {
    name: "卓越斗篷", nameEn: "DISTINGUISHED_CAPE",
    img: "relics/distinguished_cape.png",
    desc: "拾起时，失去9点最大生命值。将3张灵体加入你的牌组。", effect: {"type": "passive"}
  },
  "DIVINE_DESTINY": {
    name: "天命所归", nameEn: "DIVINE_DESTINY",
    img: "relics/divine_destiny.png",
    desc: "在每场战斗开始时，获得6点星能。", effect: {"type": "startPower", "amount": 6, "trigger": "battleStart"}
  },
  "DIVINE_RIGHT": {
    name: "天赋君权", nameEn: "DIVINE_RIGHT",
    img: "relics/divine_right.png",
    desc: "在每场战斗开始时，获得3点星能。", effect: {"type": "startPower", "amount": 3, "trigger": "battleStart"}
  },
  "DOLLYS_MIRROR": {
    name: "多利之镜", nameEn: "DOLLYS_MIRROR",
    img: "relics/dollys_mirror.png",
    desc: "拾起时，从你的牌组中选择一张牌进行复制。", effect: {"type": "passive"}
  },
  "DRAGON_FRUIT": {
    name: "火龙果", nameEn: "DRAGON_FRUIT",
    img: "relics/dragon_fruit.png",
    desc: "每当你获得金币时，提升1点你的最大生命值。", effect: {"type": "passive"}
  },
  "DREAM_CATCHER": {
    name: "捕梦网", nameEn: "DREAM_CATCHER",
    img: "relics/dream_catcher.png",
    desc: "每当你休息时，可以添加一张牌到你的牌组。", effect: {"type": "passive"}
  },
  "DRIFTWOOD": {
    name: "浮木", nameEn: "DRIFTWOOD",
    img: "relics/driftwood.png",
    desc: "你可以在每一个卡牌奖励中重掷一次。", effect: {"type": "passive"}
  },
  "DUSTY_TOME": {
    name: "尘封魔典", nameEn: "DUSTY_TOME",
    img: "relics/dusty_tome.png",
    desc: "拾起时，获得一张先古牌。", effect: {"type": "passive"}
  },
  "ECTOPLASM": {
    name: "灵体外质", nameEn: "ECTOPLASM",
    img: "relics/ectoplasm.png",
    desc: "你不能再获得任何金币。在回合开始时获得1点能量", effect: {"type": "startPower", "amount": 1}
  },
  "ELECTRIC_SHRYMP": {
    name: "放电异虾", nameEn: "ELECTRIC_SHRYMP",
    img: "relics/electric_shrymp.png",
    desc: "拾起时，选择一张技能牌为它附魔：注能。", effect: {"type": "passive"}
  },
  "EMBER_TEA": {
    name: "余烬茶", nameEn: "EMBER_TEA",
    img: "relics/ember_tea.png",
    desc: "在接下来的场战斗开始时，获得2点力量。", effect: {"type": "startPower", "amount": 2, "trigger": "battleStart"}
  },
  "EMOTION_CHIP": {
    name: "情感芯片", nameEn: "EMOTION_CHIP",
    img: "relics/emotion_chip.png",
    desc: "在每回合开始时，如果你在之前回合受到过伤害，则触发所有充能球的被动效果。", effect: {"type": "passive"}
  },
  "EMPTY_CAGE": {
    name: "空鸟笼", nameEn: "EMPTY_CAGE",
    img: "relics/empty_cage.png",
    desc: "", effect: {"type": "passive"}
  },
  "ETERNAL_FEATHER": {
    name: "永恒羽毛", nameEn: "ETERNAL_FEATHER",
    img: "relics/eternal_feather.png",
    desc: "你的牌组中每有5张牌，当你进入休息处时就会回复3点生命。", effect: {"type": "heal"}
  },
  "FAKE_ANCHOR": {
    name: "锚？？？", nameEn: "FAKE_ANCHOR",
    img: "relics/fake_anchor.png",
    desc: "在每场战斗开始时，获得4点格挡。", effect: {"type": "startPower", "amount": 4, "trigger": "battleStart"}
  },
  "FAKE_BLOOD_VIAL": {
    name: "小血瓶？？？", nameEn: "FAKE_BLOOD_VIAL",
    img: "relics/fake_blood_vial.png",
    desc: "在每场战斗开始时，回复1点生命。", effect: {"type": "heal", "trigger": "battleStart"}
  },
  "FAKE_HAPPY_FLOWER": {
    name: "开心小花？？？", nameEn: "FAKE_HAPPY_FLOWER",
    img: "relics/fake_happy_flower.png",
    desc: "每5个回合，获得1点能量。", effect: {"type": "startPower", "amount": 1}
  },
  "FAKE_LEES_WAFFLE": {
    name: "李家华夫饼？？？", nameEn: "FAKE_LEES_WAFFLE",
    img: "relics/fake_lees_waffle.png",
    desc: "拾起时，回复你10%的生命值。", effect: {"type": "heal"}
  },
  "FAKE_MANGO": {
    name: "芒果？？？", nameEn: "FAKE_MANGO",
    img: "relics/fake_mango.png",
    desc: "拾起时，将你的最大生命值提升3。", effect: {"type": "passive"}
  },
  "FAKE_MERCHANTS_RUG": {
    name: "商人的地毯？？？", nameEn: "FAKE_MERCHANTS_RUG",
    img: "relics/fake_merchants_rug.png",
    desc: "低劣的仿制品。没有任何作用。", effect: {"type": "passive"}
  },
  "FAKE_ORICHALCUM": {
    name: "奥利哈钢？？？", nameEn: "FAKE_ORICHALCUM",
    img: "relics/fake_orichalcum.png",
    desc: "如果你在回合结束时没有任何格挡，获得3点格挡。", effect: {"type": "startPower", "amount": 3}
  },
  "FAKE_SNECKO_EYE": {
    name: "异蛇之眼？？？", nameEn: "FAKE_SNECKO_EYE",
    img: "relics/fake_snecko_eye.png",
    desc: "每场战斗开始时获得混乱效果。", effect: {"type": "passive", "trigger": "battleStart"}
  },
  "FAKE_STRIKE_DUMMY": {
    name: "打击木偶？？？", nameEn: "FAKE_STRIKE_DUMMY",
    img: "relics/fake_strike_dummy.png",
    desc: "名字中有“打击”的卡牌造成1点额外伤害。", effect: {"type": "passive"}
  },
  "FAKE_VENERABLE_TEA_SET": {
    name: "古茶具套装？？？", nameEn: "FAKE_VENERABLE_TEA_SET",
    img: "relics/fake_venerable_tea_set.png",
    desc: "到达休息处后的下一场战斗开始时额外获得1点能量。", effect: {"type": "startPower", "amount": 1, "trigger": "battleStart"}
  },
  "FENCING_MANUAL": {
    name: "击剑指南", nameEn: "FENCING_MANUAL",
    img: "relics/fencing_manual.png",
    desc: "在每场战斗开始时，铸造10。", effect: {"type": "passive", "trigger": "battleStart"}
  },
  "FESTIVE_POPPER": {
    name: "节日拉炮", nameEn: "FESTIVE_POPPER",
    img: "relics/festive_popper.png",
    desc: "在每场战斗开始时，对所有敌人造成9点伤害。", effect: {"type": "passive", "trigger": "battleStart"}
  },
  "FIDDLE": {
    name: "小提琴", nameEn: "FIDDLE",
    img: "relics/fiddle.png",
    desc: "在每个回合开始时，额外抽2张牌。你在回合进行中不再能抽任何牌。", effect: {"type": "passive"}
  },
  "FISHING_ROD": {
    name: "钓竿", nameEn: "FISHING_ROD",
    img: "relics/fishing_rod.png",
    desc: "每3场普通战斗，随机升级你牌组中的一张牌。", effect: {"type": "passive"}
  },
  "FORGOTTEN_SOUL": {
    name: "遗忘之魂", nameEn: "FORGOTTEN_SOUL",
    img: "relics/forgotten_soul.png",
    desc: "每当你消耗一张牌，随机对一名敌人造成1点伤害。", effect: {"type": "passive"}
  },
  "FRAGRANT_MUSHROOM": {
    name: "芳香蘑菇", nameEn: "FRAGRANT_MUSHROOM",
    img: "relics/fragrant_mushroom.png",
    desc: "拾起时，失去15点生命，然后随机升级3张牌。", effect: {"type": "passive"}
  },
  "FRESNEL_LENS": {
    name: "菲涅耳透镜", nameEn: "FRESNEL_LENS",
    img: "relics/fresnel_lens.png",
    desc: "每当你将一张带有格挡的牌加入你的牌组时，为那张牌附魔：灵巧2", effect: {"type": "passive"}
  },
  "FROZEN_EGG": {
    name: "冻结之蛋", nameEn: "FROZEN_EGG",
    img: "relics/frozen_egg.png",
    desc: "每当你获得能力牌时，将其升级。", effect: {"type": "passive"}
  },
  "FUNERARY_MASK": {
    name: "葬礼面具", nameEn: "FUNERARY_MASK",
    img: "relics/funerary_mask.png",
    desc: "在每场战斗开始时，将3张灵魂加入你的抽牌堆。", effect: {"type": "passive", "trigger": "battleStart"}
  },
  "FUR_COAT": {
    name: "皮草大衣", nameEn: "FUR_COAT",
    img: "relics/fur_coat.png",
    desc: "拾起时，随机标记7处战斗。这些战斗中的敌人将只有1点生命。", effect: {"type": "passive"}
  },
  "GALACTIC_DUST": {
    name: "星系尘埃", nameEn: "GALACTIC_DUST",
    img: "relics/galactic_dust.png",
    desc: "每消耗10点，就获得10格挡。", effect: {"type": "passive"}
  },
  "GAMBLING_CHIP": {
    name: "赌博筹码", nameEn: "GAMBLING_CHIP",
    img: "relics/gambling_chip.png",
    desc: "在每场战斗开始时，丢弃任意张牌，然后抽相同数量张牌。", effect: {"type": "passive", "trigger": "battleStart"}
  },
  "GAME_PIECE": {
    name: "棋子", nameEn: "GAME_PIECE",
    img: "relics/game_piece.png",
    desc: "每当你打出能力牌时，抽1张牌。", effect: {"type": "passive"}
  },
  "GHOST_SEED": {
    name: "幽灵种子", nameEn: "GHOST_SEED",
    img: "relics/ghost_seed.png",
    desc: "打击和防御获得虚无。", effect: {"type": "passive"}
  },
  "GIRYA": {
    name: "壶铃", nameEn: "GIRYA",
    img: "relics/girya.png",
    desc: "你现在能在休息处获得力量。（最多3次）", effect: {"type": "passive"}
  },
  "GLASS_EYE": {
    name: "玻璃眼珠", nameEn: "GLASS_EYE",
    img: "relics/glass_eye.png",
    desc: "拾起时，获得2组普通、2组罕见、和1组稀有卡牌奖励。", effect: {"type": "passive"}
  },
  "GLITTER": {
    name: "亮片", nameEn: "GLITTER",
    img: "relics/glitter.png",
    desc: "为所有的卡牌奖励附魔：华彩。", effect: {"type": "passive"}
  },
  "GNARLED_HAMMER": {
    name: "扭曲锤子", nameEn: "GNARLED_HAMMER",
    img: "relics/gnarled_hammer.png",
    desc: "拾起时，从你的牌组中选择至多3张攻击牌，附魔：锋利3。", effect: {"type": "passive"}
  },
  "GOLDEN_COMPASS": {
    name: "黄金罗盘", nameEn: "GOLDEN_COMPASS",
    img: "relics/golden_compass.png",
    desc: "拾起时，将第2阶段的地图替换为一条特殊的直道。", effect: {"type": "passive"}
  },
  "GOLDEN_PEARL": {
    name: "金色珍珠", nameEn: "GOLDEN_PEARL",
    img: "relics/golden_pearl.png",
    desc: "拾起时，获得150金币。", effect: {"type": "passive"}
  },
  "GOLD_PLATED_CABLES": {
    name: "镀金缆线", nameEn: "GOLD_PLATED_CABLES",
    img: "relics/gold_plated_cables.png",
    desc: "你最右侧的充能球会额外触发一次被动效果。", effect: {"type": "passive"}
  },
  "GORGET": {
    name: "护喉甲", nameEn: "GORGET",
    img: "relics/gorget.png",
    desc: "在每场战斗开始时，获得4层覆甲。", effect: {"type": "passive", "trigger": "battleStart"}
  },
  "GREMLIN_HORN": {
    name: "地精之角", nameEn: "GREMLIN_HORN",
    img: "relics/gremlin_horn.png",
    desc: "每当有一名敌人死亡时，获得1点能量并抽1张牌。", effect: {"type": "startPower", "amount": 1}
  },
  "HAND_DRILL": {
    name: "手钻", nameEn: "HAND_DRILL",
    img: "relics/hand_drill.png",
    desc: "每当你突破敌人的格挡时，给予其2层易伤。", effect: {"type": "passive"}
  },
  "HAPPY_FLOWER": {
    name: "开心小花", nameEn: "HAPPY_FLOWER",
    img: "relics/happy_flower.png",
    desc: "每3个回合，获得1点能量。", effect: {"type": "startPower", "amount": 1}
  },
  "HEFTY _TABLET": {
    name: "沉重石板", nameEn: "HEFTY _TABLET",
    img: "relics/hefty _tablet.png",
    desc: "从 3 张稀有牌中选择 1 张加入你的牌组。将 1 张\"受伤\"加入你的牌组。", effect: {"type": "passive"}
  },
  "HELICAL_DART": {
    name: "螺线飞镖", nameEn: "HELICAL_DART",
    img: "relics/helical_dart.png",
    desc: "你每打出一张小刀，就在本回合获得1点敏捷。", effect: {"type": "startPower", "amount": 1}
  },
  "HISTORY_COURSE": {
    name: "历史课", nameEn: "HISTORY_COURSE",
    img: "relics/history_course.png",
    desc: "在你的回合开始时，打出一张你上一回合最后打出的攻击牌或技能牌的复制品。", effect: {"type": "passive"}
  },
  "HORN_CLEAT": {
    name: "船夹板", nameEn: "HORN_CLEAT",
    img: "relics/horn_cleat.png",
    desc: "在你的第二回合开始时，获得14点格挡。", effect: {"type": "startPower", "amount": 14}
  },
  "ICE_CREAM": {
    name: "冰淇淋", nameEn: "ICE_CREAM",
    img: "relics/ice_cream.png",
    desc: "多余的能量可以留到下一回合。", effect: {"type": "passive"}
  },
  "INFUSED_CORE": {
    name: "注能核心", nameEn: "INFUSED_CORE",
    img: "relics/infused_core.png",
    desc: "在每场战斗开始时，生成3个闪电充能球。闪电充能球造成额外1点伤害。", effect: {"type": "passive", "trigger": "battleStart"}
  },
  "INTIMIDATING_HELMET": {
    name: "骇人头盔", nameEn: "INTIMIDATING_HELMET",
    img: "relics/intimidating_helmet.png",
    desc: "每当你打出一张耗能大于等于2点能量的牌，获得4点格挡。", effect: {"type": "startPower", "amount": 4}
  },
  "IRON_CLUB": {
    name: "铁棒", nameEn: "IRON_CLUB",
    img: "relics/iron_club.png",
    desc: "你每打出4张牌，就抽1张牌。", effect: {"type": "passive"}
  },
  "IVORY_TILE": {
    name: "象牙麻将牌", nameEn: "IVORY_TILE",
    img: "relics/ivory_tile.png",
    desc: "每当你打出一张耗能大于等于3点能量的牌时，获得1点能量。", effect: {"type": "startPower", "amount": 1}
  },
  "JEWELED_MASK": {
    name: "宝石面具", nameEn: "JEWELED_MASK",
    img: "relics/jeweled_mask.png",
    desc: "在每场战斗开始时，将一张随机能力牌从你的抽牌堆放入你的手牌，这张牌可以免费打出。", effect: {"type": "passive", "trigger": "battleStart"}
  },
  "JEWELRY_BOX": {
    name: "珠宝盒", nameEn: "JEWELRY_BOX",
    img: "relics/jewelry_box.png",
    desc: "拾起时，将1张神化加入你的牌组。", effect: {"type": "passive"}
  },
  "JOSS_PAPER": {
    name: "金纸", nameEn: "JOSS_PAPER",
    img: "relics/joss_paper.png",
    desc: "你每消耗5张牌，就抽1张牌。", effect: {"type": "passive"}
  },
  "JUZU_BRACELET": {
    name: "佛珠手链", nameEn: "JUZU_BRACELET",
    img: "relics/juzu_bracelet.png",
    desc: "你在?房间中不会再遭遇常规战斗。", effect: {"type": "passive"}
  },
  "KALEIDOSCOPE": {
    name: "万花筒", nameEn: "KALEIDOSCOPE",
    img: "relics/kaleidoscope.png",
    desc: "拾取后，可获得 2 张其他角色的卡牌奖励。", effect: {"type": "passive"}
  },
  "KIFUDA": {
    name: "木札", nameEn: "KIFUDA",
    img: "relics/kifuda.png",
    desc: "拾起时，从你的牌组中选择至多3张牌，附魔：伶俐。", effect: {"type": "passive"}
  },
  "KUNAI": {
    name: "苦无", nameEn: "KUNAI",
    img: "relics/kunai.png",
    desc: "你每在同一回合内打出3张攻击牌，就获得1点敏捷。", effect: {"type": "startPower", "amount": 1}
  },
  "KUSARIGAMA": {
    name: "锁镰", nameEn: "KUSARIGAMA",
    img: "relics/kusarigama.png",
    desc: "你每在同一回合内打出3张攻击牌，就随机对一名敌人造成6点伤害。", effect: {"type": "passive"}
  },
  "LANTERN": {
    name: "灯笼", nameEn: "LANTERN",
    img: "relics/lantern.png",
    desc: "在每场战斗的第一回合获得1点能量。", effect: {"type": "startPower", "amount": 1}
  },
  "LARGE_CAPSULE": {
    name: "巨大扭蛋", nameEn: "LARGE_CAPSULE",
    img: "relics/large_capsule.png",
    desc: "拾起时，获得2件随机遗物。额外将一对打击和防御，加入你的牌组。", effect: {"type": "passive"}
  },
  "LASTING_CANDY": {
    name: "吃不完的糖", nameEn: "LASTING_CANDY",
    img: "relics/lasting_candy.png",
    desc: "每两场战斗，你的卡牌奖励就会额外包含一张能力牌。", effect: {"type": "passive"}
  },
  "LAVA_LAMP": {
    name: "熔岩灯", nameEn: "LAVA_LAMP",
    img: "relics/lava_lamp.png",
    desc: "在战斗结束时，如果你没有受伤，则升级你的所有卡牌奖励。", effect: {"type": "passive"}
  },
  "LAVA_ROCK": {
    name: "熔岩石", nameEn: "LAVA_ROCK",
    img: "relics/lava_rock.png",
    desc: "第一阶段的Boss敌人额外掉落2件遗物。", effect: {"type": "passive"}
  },
  "LEAD_PAPERWEIGHT": {
    name: "铅制镇纸", nameEn: "LEAD_PAPERWEIGHT",
    img: "relics/lead_paperweight.png",
    desc: "拾起时，从2张无色牌中选择1张加入你的牌组。", effect: {"type": "passive"}
  },
  "LEAFY_POULTICE": {
    name: "树叶药膏", nameEn: "LEAFY_POULTICE",
    img: "relics/leafy_poultice.png",
    desc: "拾起时，变化你的1张打击和1张防御，然后失去10点最大生命。", effect: {"type": "passive"}
  },
  "LEES_WAFFLE": {
    name: "李家华夫饼", nameEn: "LEES_WAFFLE",
    img: "relics/lees_waffle.png",
    desc: "拾起时，将你的最大生命值提升7点，并回复所有生命。", effect: {"type": "heal"}
  },
  "LETTER_OPENER": {
    name: "开信刀", nameEn: "LETTER_OPENER",
    img: "relics/letter_opener.png",
    desc: "你每在同一回合内打出3张技能牌，就对所有敌人造成5点伤害。", effect: {"type": "passive"}
  },
  "LIZARD_TAIL": {
    name: "蜥蜴尾巴", nameEn: "LIZARD_TAIL",
    img: "relics/lizard_tail.png",
    desc: "", effect: {"type": "passive"}
  },
  "LOOMING_FRUIT": {
    name: "布质果实", nameEn: "LOOMING_FRUIT",
    img: "relics/looming_fruit.png",
    desc: "拾起时，将你的最大生命值提升31。", effect: {"type": "passive"}
  },
  "LORDS_PARASOL": {
    name: "领主阳伞", nameEn: "LORDS_PARASOL",
    img: "relics/lords_parasol.png",
    desc: "当你遇见商人时，立刻获得他所出售的所有物品。", effect: {"type": "passive"}
  },
  "LOST_COFFER": {
    name: "失物盒", nameEn: "LOST_COFFER",
    img: "relics/lost_coffer.png",
    desc: "拾起时，获得1组卡牌奖励和1瓶随机药水。", effect: {"type": "passive"}
  },
  "LOST_WISP": {
    name: "迷失鬼火", nameEn: "LOST_WISP",
    img: "relics/lost_wisp.png",
    desc: "你每打出一张能力牌，就对所有敌人造成8点伤害。", effect: {"type": "passive"}
  },
  "LUCKY_FYSH": {
    name: "招财异鱼", nameEn: "LUCKY_FYSH",
    img: "relics/lucky_fysh.png",
    desc: "每当你将一张卡牌加入你的牌组时，获得15金币。", effect: {"type": "passive"}
  },
  "LUNAR_PASTRY": {
    name: "月亮糕点", nameEn: "LUNAR_PASTRY",
    img: "relics/lunar_pastry.png",
    desc: "在你的回合结束时，获得1点星能。", effect: {"type": "startPower", "amount": 1}
  },
  "MANGO": {
    name: "芒果", nameEn: "MANGO",
    img: "relics/mango.png",
    desc: "拾起时，将你的最大生命值提升14。", effect: {"type": "passive"}
  },
  "MASSIVE_SCROLL": {
    name: "巨大卷轴", nameEn: "MASSIVE_SCROLL",
    img: "relics/massive_scroll.png",
    desc: "拾起时，从3张多人游戏无色牌中选择1张加入你的牌组。", effect: {"type": "passive"}
  },
  "MAW_BANK": {
    name: "巨口储蓄罐", nameEn: "MAW_BANK",
    img: "relics/maw_bank.png",
    desc: "每攀爬一层楼层，就获得12金币。一旦在商店中花费金币就会使其失效。", effect: {"type": "passive"}
  },
  "MEAL_TICKET": {
    name: "餐券", nameEn: "MEAL_TICKET",
    img: "relics/meal_ticket.png",
    desc: "每当你进入商店房间时，回复15点生命。", effect: {"type": "heal"}
  },
  "MEAT_CLEAVER": {
    name: "切肉刀", nameEn: "MEAT_CLEAVER",
    img: "relics/meat_cleaver.png",
    desc: "你可以在休息处进行烹饪。", effect: {"type": "passive"}
  },
  "MEAT_ON_THE_BONE": {
    name: "带骨肉", nameEn: "MEAT_ON_THE_BONE",
    img: "relics/meat_on_the_bone.png",
    desc: "如果你在战斗结束时生命值等于或低于50%，回复12点生命。", effect: {"type": "heal"}
  },
  "MEMBERSHIP_CARD": {
    name: "会员卡", nameEn: "MEMBERSHIP_CARD",
    img: "relics/membership_card.png",
    desc: "所有商品打折50%！", effect: {"type": "passive"}
  },
  "MERCURY_HOURGLASS": {
    name: "水银沙漏", nameEn: "MERCURY_HOURGLASS",
    img: "relics/mercury_hourglass.png",
    desc: "在你的回合开始时，对所有敌人造成3点伤害。", effect: {"type": "passive"}
  },
  "METRONOME": {
    name: "节拍器", nameEn: "METRONOME",
    img: "relics/metronome.png",
    desc: "每场战斗中你首次生成7个充能球时，对所有敌人造成30点伤害。", effect: {"type": "passive"}
  },
  "MINIATURE_CANNON": {
    name: "微型大炮", nameEn: "MINIATURE_CANNON",
    img: "relics/miniature_cannon.png",
    desc: "升级的攻击牌额外造成3点伤害。", effect: {"type": "passive"}
  },
  "MINIATURE_TENT": {
    name: "微型帐篷", nameEn: "MINIATURE_TENT",
    img: "relics/miniature_tent.png",
    desc: "你可以在休息处选择任意选项。", effect: {"type": "passive"}
  },
  "MINI_REGENT": {
    name: "迷你储君", nameEn: "MINI_REGENT",
    img: "relics/mini_regent.png",
    desc: "每回合你第一次花费时，获得1点力量。", effect: {"type": "startPower", "amount": 1}
  },
  "MOLTEN_EGG": {
    name: "熔火之蛋", nameEn: "MOLTEN_EGG",
    img: "relics/molten_egg.png",
    desc: "每当你获得攻击牌时，将其升级。", effect: {"type": "passive"}
  },
  "MR_STRUGGLES": {
    name: "挣扎先生", nameEn: "MR_STRUGGLES",
    img: "relics/mr_struggles.png",
    desc: "在你的回合开始时，对所有敌人造成等量于当前回合数的伤害。", effect: {"type": "passive"}
  },
  "MUMMIFIED_HAND": {
    name: "干瘪之手", nameEn: "MUMMIFIED_HAND",
    img: "relics/mummified_hand.png",
    desc: "你每打出一张能力牌，手牌中就有一张随机牌在这个回合可以免费打出。", effect: {"type": "passive"}
  },
  "MUSIC_BOX": {
    name: "音乐盒", nameEn: "MUSIC_BOX",
    img: "relics/music_box.png",
    desc: "将你每回合打出的第一张攻击牌的一张虚无复制品加入你的手牌。", effect: {"type": "passive"}
  },
  "MYSTIC_LIGHTER": {
    name: "神秘打火机", nameEn: "MYSTIC_LIGHTER",
    img: "relics/mystic_lighter.png",
    desc: "有附魔的攻击牌额外造成9点伤害。", effect: {"type": "passive"}
  },
  "NEOWS_BONES": {
    name: "涅奥的骨骰", nameEn: "NEOWS_BONES",
    img: "relics/neows_bones.png",
    desc: "拾取时，获得 2 个随机的涅奥遗物。将 1 张随机诅咒加入你的牌组。", effect: {"type": "passive"}
  },
  "NEOWS_TALISMAN": {
    name: "涅奥的护符", nameEn: "NEOWS_TALISMAN",
    img: "relics/neows_talisman.png",
    desc: "升级 1 张你的\"打击\"和 1 张你的\"防御\"。", effect: {"type": "passive"}
  },
  "NEOWS_TORMENT": {
    name: "涅奥的苦痛", nameEn: "NEOWS_TORMENT",
    img: "relics/neows_torment.png",
    desc: "拾起时，将1张涅奥之怒加入你的牌组。", effect: {"type": "passive"}
  },
  "NEW_LEAF": {
    name: "新叶", nameEn: "NEW_LEAF",
    img: "relics/new_leaf.png",
    desc: "拾起时，变化1张牌。", effect: {"type": "passive"}
  },
  "NINJA_SCROLL": {
    name: "忍术卷轴", nameEn: "NINJA_SCROLL",
    img: "relics/ninja_scroll.png",
    desc: "", effect: {"type": "passive"}
  },
  "NUNCHAKU": {
    name: "双截棍", nameEn: "NUNCHAKU",
    img: "relics/nunchaku.png",
    desc: "你每打出10张攻击牌，获得1点能量。", effect: {"type": "startPower", "amount": 1}
  },
  "NUTRITIOUS_OYSTER": {
    name: "营养牡蛎", nameEn: "NUTRITIOUS_OYSTER",
    img: "relics/nutritious_oyster.png",
    desc: "拾起时，将你的最大生命值提升11。", effect: {"type": "passive"}
  },
  "NUTRITIOUS_SOUP": {
    name: "营养汤", nameEn: "NUTRITIOUS_SOUP",
    img: "relics/nutritious_soup.png",
    desc: "拾起时，为你牌组中的所有“打击”附魔：特兹卡塔拉的余烬", effect: {"type": "passive"}
  },
  "ODDLY_SMOOTH_STONE": {
    name: "意外光滑的石头", nameEn: "ODDLY_SMOOTH_STONE",
    img: "relics/oddly_smooth_stone.png",
    desc: "在每场战斗开始时，获得1点敏捷。", effect: {"type": "startPower", "amount": 1, "trigger": "battleStart"}
  },
  "OLD_COIN": {
    name: "古钱币", nameEn: "OLD_COIN",
    img: "relics/old_coin.png",
    desc: "拾起时，获得300金币。", effect: {"type": "passive"}
  },
  "ORANGE_DOUGH": {
    name: "橙色团块", nameEn: "ORANGE_DOUGH",
    img: "relics/orange_dough.png",
    desc: "在每场战斗开始时，将2张随机无色牌加入你的手牌。", effect: {"type": "passive", "trigger": "battleStart"}
  },
  "ORICHALCUM": {
    name: "奥利哈钢", nameEn: "ORICHALCUM",
    img: "relics/orichalcum.png",
    desc: "如果你在回合结束时没有任何格挡，获得6点格挡。", effect: {"type": "startPower", "amount": 6}
  },
  "ORNAMENTAL_FAN": {
    name: "精致折扇", nameEn: "ORNAMENTAL_FAN",
    img: "relics/ornamental_fan.png",
    desc: "你每在同一回合内打出3张攻击牌，就获得4点格挡。", effect: {"type": "startPower", "amount": 4}
  },
  "ORRERY": {
    name: "星系仪", nameEn: "ORRERY",
    img: "relics/orrery.png",
    desc: "拾起时，获得5组卡牌奖励", effect: {"type": "passive"}
  },
  "PAELS_BLOOD": {
    name: "佩尔之血", nameEn: "PAELS_BLOOD",
    img: "relics/paels_blood.png",
    desc: "在你的回合开始时，额外抽1张牌", effect: {"type": "passive"}
  },
  "PAELS_CLAW": {
    name: "佩尔之爪", nameEn: "PAELS_CLAW",
    img: "relics/paels_claw.png",
    desc: "拾起时，为所有的“防御”附魔：。", effect: {"type": "passive"}
  },
  "PAELS_EYE": {
    name: "佩尔之眼", nameEn: "PAELS_EYE",
    img: "relics/paels_eye.png",
    desc: "你在每场战斗中第一次没有打出任何牌就结束回合时，消耗所有手牌然后进行一个额外回合。", effect: {"type": "passive"}
  },
  "PAELS_FLESH": {
    name: "佩尔之肉", nameEn: "PAELS_FLESH",
    img: "relics/paels_flesh.png",
    desc: "从你的第3回合开始，在回合开始时额外获得1点能量。", effect: {"type": "startPower", "amount": 1}
  },
  "PAELS_GROWTH": {
    name: "佩尔的增生组织", nameEn: "PAELS_GROWTH",
    img: "relics/paels_growth.png",
    desc: "拾起时，从牌组中选择一张牌，为其附魔：。", effect: {"type": "passive"}
  },
  "PAELS_HORN": {
    name: "佩尔之角", nameEn: "PAELS_HORN",
    img: "relics/paels_horn.png",
    desc: "拾起时，将2张放松加入你的牌组。", effect: {"type": "passive"}
  },
  "PAELS_LEGION": {
    name: "佩尔的士兵", nameEn: "PAELS_LEGION",
    img: "relics/paels_legion.png",
    desc: "将你从一张卡牌内获得的格挡翻倍，然后休眠2个回合。", effect: {"type": "passive"}
  },
  "PAELS_TEARS": {
    name: "佩尔之泪", nameEn: "PAELS_TEARS",
    img: "relics/paels_tears.png",
    desc: "如果你在拥有未花费的点能量情况下结束回合，则下个回合额外获得2点能量。", effect: {"type": "startPower", "amount": 2}
  },
  "PAELS_TOOTH": {
    name: "佩尔之牙", nameEn: "PAELS_TOOTH",
    img: "relics/paels_tooth.png",
    desc: "拾起时，从你的牌组中选择5张牌移除。在每场战斗结束时，将其中随机1张牌升级然后返还。", effect: {"type": "passive"}
  },
  "PAELS_WING": {
    name: "佩尔之翼", nameEn: "PAELS_WING",
    img: "relics/paels_wing.png",
    desc: "你可以将你的卡牌奖励献祭给佩尔。每献祭2次，就能获得一件遗物。", effect: {"type": "passive"}
  },
  "PANDORAS_BOX": {
    name: "潘多拉魔盒", nameEn: "PANDORAS_BOX",
    img: "relics/pandoras_box.png",
    desc: "变化所有“打击”和“防御”。", effect: {"type": "passive"}
  },
  "PANTOGRAPH": {
    name: "缩放仪", nameEn: "PANTOGRAPH",
    img: "relics/pantograph.png",
    desc: "在Boss战开始时，回复25点生命值。", effect: {"type": "heal"}
  },
  "PAPER_KRANE": {
    name: "纸鹤", nameEn: "PAPER_KRANE",
    img: "relics/paper_krane.png",
    desc: "有虚弱状态的敌人造成的伤害降低40%而非25%。", effect: {"type": "passive"}
  },
  "PAPER_PHROG": {
    name: "纸蛙", nameEn: "PAPER_PHROG",
    img: "relics/paper_phrog.png",
    desc: "有易伤状态的敌人受到的伤害增加75%而非50%。", effect: {"type": "passive"}
  },
  "PARRYING_SHIELD": {
    name: "招架盾", nameEn: "PARRYING_SHIELD",
    img: "relics/parrying_shield.png",
    desc: "如果你在回合结束时拥有至少10点格挡，则对随机敌人造成6点伤害。", effect: {"type": "passive"}
  },
  "PEAR": {
    name: "梨子", nameEn: "PEAR",
    img: "relics/pear.png",
    desc: "拾起时，将你的最大生命值提升10。", effect: {"type": "passive"}
  },
  "PENDULUM": {
    name: "摆动球", nameEn: "PENDULUM",
    img: "relics/pendulum.png",
    desc: "每3个回合抽1张牌。", effect: {"type": "passive"}
  },
  "PEN_NIB": {
    name: "钢笔尖", nameEn: "PEN_NIB",
    img: "relics/pen_nib.png",
    desc: "你每打出的第10张攻击牌将会造成双倍伤害。", effect: {"type": "passive"}
  },
  "PERMAFROST": {
    name: "永冻冰晶", nameEn: "PERMAFROST",
    img: "relics/permafrost.png",
    desc: "当你在战斗中第一次打出能力牌时，获得6点格挡。", effect: {"type": "startPower", "amount": 6}
  },
  "PETRIFIED_TOAD": {
    name: "石化蟾蜍", nameEn: "PETRIFIED_TOAD",
    img: "relics/petrified_toad.png",
    desc: "在每场战斗开始时，获得一瓶药水形状的石头", effect: {"type": "passive", "trigger": "battleStart"}
  },
  "PHIAL_HOLSTER": {
    name: "药瓶皮套", nameEn: "PHIAL_HOLSTER",
    img: "relics/phial_holster.png",
    desc: "拾取时，获得 1 个药水栏位并获取 2 瓶随机药水。", effect: {"type": "passive"}
  },
  "PHILOSOPHERS_STONE": {
    name: "贤者之石", nameEn: "PHILOSOPHERS_STONE",
    img: "relics/philosophers_stone.png",
    desc: "在每回合开始时获得1点能量。所有敌人初始获得1点力量。", effect: {"type": "startPower", "amount": 1}
  },
  "PHYLACTERY_UNBOUND": {
    name: "无界命匣", nameEn: "PHYLACTERY_UNBOUND",
    img: "relics/phylactery_unbound.png",
    desc: "在每场战斗开始时，召唤5。在你的回合开始时，召唤2。", effect: {"type": "passive", "trigger": "battleStart"}
  },
  "PLANISPHERE": {
    name: "活动星图", nameEn: "PLANISPHERE",
    img: "relics/planisphere.png",
    desc: "每当你进入？房间的时候，回复4点生命。", effect: {"type": "heal"}
  },
  "POCKETWATCH": {
    name: "怀表", nameEn: "POCKETWATCH",
    img: "relics/pocketwatch.png",
    desc: "当你在本回合打出的牌少于等于3张时，则在你的下个回合开始时额外抽3张牌。", effect: {"type": "passive"}
  },
  "POLLINOUS_CORE": {
    name: "花粉核心", nameEn: "POLLINOUS_CORE",
    img: "relics/pollinous_core.png",
    desc: "每4个回合，额外抽2张牌。", effect: {"type": "passive"}
  },
  "POMANDER": {
    name: "橙型香盒", nameEn: "POMANDER",
    img: "relics/pomander.png",
    desc: "拾起时，升级一张牌。", effect: {"type": "passive"}
  },
  "POTION_BELT": {
    name: "药水腰带", nameEn: "POTION_BELT",
    img: "relics/potion_belt.png",
    desc: "拾起时，获得2个药水栏位。", effect: {"type": "passive"}
  },
  "POWER_CELL": {
    name: "能量电池", nameEn: "POWER_CELL",
    img: "relics/power_cell.png",
    desc: "在每场战斗开始时，将2张耗能为0的卡牌从你的抽牌堆放入你的手牌。", effect: {"type": "passive", "trigger": "battleStart"}
  },
  "PRAYER_WHEEL": {
    name: "转经轮", nameEn: "PRAYER_WHEEL",
    img: "relics/prayer_wheel.png",
    desc: "普通敌人额外掉落一组卡牌奖励。", effect: {"type": "passive"}
  },
  "PRECARIOUS_SHEARS": {
    name: "松动羊毛剪", nameEn: "PRECARIOUS_SHEARS",
    img: "relics/precarious_shears.png",
    desc: "拾起时，从你的牌组中移除2张牌，并受到13点伤害。", effect: {"type": "passive"}
  },
  "PRECISE_SCISSORS": {
    name: "精准剪刀", nameEn: "PRECISE_SCISSORS",
    img: "relics/precise_scissors.png",
    desc: "拾起时，从你的牌组中移除1张牌。", effect: {"type": "passive"}
  },
  "PRESERVED_FOG": {
    name: "腌制活雾", nameEn: "PRESERVED_FOG",
    img: "relics/preserved_fog.png",
    desc: "拾起时，从你的牌组中移除5张牌。将一张愚行加入你的牌组。", effect: {"type": "passive"}
  },
  "PRISMATIC_GEM": {
    name: "棱彩宝石", nameEn: "PRISMATIC_GEM",
    img: "relics/prismatic_gem.png",
    desc: "在每个回合开始时获得1点能量。卡牌奖励现在会包含其他颜色的卡牌。", effect: {"type": "startPower", "amount": 1}
  },
  "PUMPKIN_CANDLE": {
    name: "南瓜蜡烛", nameEn: "PUMPKIN_CANDLE",
    img: "relics/pumpkin_candle.png",
    desc: "在每个回合开始时获得1点能量。5场战斗后熄灭。可在火堆重新点亮。", effect: {"type": "startPower", "amount": 1}
  },
  "PUNCH_DAGGER": {
    name: "拳刃", nameEn: "PUNCH_DAGGER",
    img: "relics/punch_dagger.png",
    desc: "拾起时，选择一张攻击牌为它附魔：动量5。", effect: {"type": "passive"}
  },
  "RADIANT_PEARL": {
    name: "发光珍珠", nameEn: "RADIANT_PEARL",
    img: "relics/radiant_pearl.png",
    desc: "在每场战斗开始时，将1张冷光加入你的手牌。", effect: {"type": "passive", "trigger": "battleStart"}
  },
  "RAINBOW_RING": {
    name: "彩红戒指", nameEn: "RAINBOW_RING",
    img: "relics/rainbow_ring.png",
    desc: "每回合，你第一次打出攻击牌、技能牌和和能力牌各一张时，获得1点力量和1点敏捷。", effect: {"type": "startPower", "amount": 1}
  },
  "RAZOR_TOOTH": {
    name: "剃刀牙", nameEn: "RAZOR_TOOTH",
    img: "relics/razor_tooth.png",
    desc: "你打出攻击牌和技能牌时，将其在本场战斗内升级。", effect: {"type": "passive"}
  },
  "RED_MASK": {
    name: "红面具", nameEn: "RED_MASK",
    img: "relics/red_mask.png",
    desc: "在每场战斗开始时，给于所有敌人1层虚弱。", effect: {"type": "passive", "trigger": "battleStart"}
  },
  "RED_SKULL": {
    name: "红头骨", nameEn: "RED_SKULL",
    img: "relics/red_skull.png",
    desc: "当你的生命值低于或等于50%时，你额外获得3点力量", effect: {"type": "startPower", "amount": 3}
  },
  "REGALITE": {
    name: "君王矿石", nameEn: "REGALITE",
    img: "relics/regalite.png",
    desc: "每当你生成一张牌时，获得2点格挡。", effect: {"type": "startPower", "amount": 2}
  },
  "REGAL_PILLOW": {
    name: "皇家枕头", nameEn: "REGAL_PILLOW",
    img: "relics/regal_pillow.png",
    desc: "在休息时，额外回复15点生命。", effect: {"type": "heal"}
  },
  "REPTILE_TRINKET": {
    name: "爬行动物饰品", nameEn: "REPTILE_TRINKET",
    img: "relics/reptile_trinket.png",
    desc: "当你使用药水时，在本回合获得3力量。", effect: {"type": "passive"}
  },
  "RINGING_TRIANGLE": {
    name: "三角铃鼓", nameEn: "RINGING_TRIANGLE",
    img: "relics/ringing_triangle.png",
    desc: "在每场战斗的第一回合保留你的手牌。", effect: {"type": "passive"}
  },
  "RING_OF_THE_DRAKE": {
    name: "长蛇戒指", nameEn: "RING_OF_THE_DRAKE",
    img: "relics/ring_of_the_drake.png",
    desc: "在战斗开始时的前3个回合，你额外抽2张牌。", effect: {"type": "passive", "trigger": "battleStart"}
  },
  "RING_OF_THE_SNAKE": {
    name: "蛇之戒指", nameEn: "RING_OF_THE_SNAKE",
    img: "relics/ring_of_the_snake.png",
    desc: "在每场战斗开始时，额外抽2张牌。", effect: {"type": "passive", "trigger": "battleStart"}
  },
  "RIPPLE_BASIN": {
    name: "波纹水盆", nameEn: "RIPPLE_BASIN",
    img: "relics/ripple_basin.png",
    desc: "如果你在本回合中没有打出过攻击牌，则获得4点格挡。", effect: {"type": "startPower", "amount": 4}
  },
  "ROYAL_POISON": {
    name: "王室猛毒", nameEn: "ROYAL_POISON",
    img: "relics/royal_poison.png",
    desc: "在每场战斗开始时，失去4点生命。", effect: {"type": "passive", "trigger": "battleStart"}
  },
  "ROYAL_STAMP": {
    name: "王室印章", nameEn: "ROYAL_STAMP",
    img: "relics/royal_stamp.png",
    desc: "拾起时，从牌组中选择一张攻击牌或技能牌，为它附魔：。", effect: {"type": "passive"}
  },
  "RUINED_HELMET": {
    name: "损毁头盔", nameEn: "RUINED_HELMET",
    img: "relics/ruined_helmet.png",
    desc: "你在每场战斗中第一次获得的力量值翻倍。", effect: {"type": "passive"}
  },
  "RUNIC_CAPACITOR": {
    name: "符文电容器", nameEn: "RUNIC_CAPACITOR",
    img: "relics/runic_capacitor.png",
    desc: "每场战斗开始时，获得3个额外充能球栏位。", effect: {"type": "passive", "trigger": "battleStart"}
  },
  "RUNIC_PYRAMID": {
    name: "符文金字塔", nameEn: "RUNIC_PYRAMID",
    img: "relics/runic_pyramid.png",
    desc: "你在回合结束时不再自动丢弃所有手牌。", effect: {"type": "passive"}
  },
  "SAI": {
    name: "钗", nameEn: "SAI",
    img: "relics/sai.png",
    desc: "在你的回合开始时，获得7点格挡。", effect: {"type": "startPower", "amount": 7}
  },
  "SAND_CASTLE": {
    name: "沙堡", nameEn: "SAND_CASTLE",
    img: "relics/sand_castle.png",
    desc: "拾起时，随机升级6张牌。", effect: {"type": "passive"}
  },
  "SCREAMING_FLAGON": {
    name: "尖叫酒壶", nameEn: "SCREAMING_FLAGON",
    img: "relics/screaming_flagon.png",
    desc: "如果你在回合结束时没有任何手牌，则对所有敌人造成20点伤害。", effect: {"type": "passive"}
  },
  "SCROLL_BOXES": {
    name: "卷轴箱", nameEn: "SCROLL_BOXES",
    img: "relics/scroll_boxes.png",
    desc: "拾起时，失去所有金币，并从2个卡牌包中选择1包加入你的牌组。", effect: {"type": "passive"}
  },
  "SEAL_OF_GOLD": {
    name: "黄金印", nameEn: "SEAL_OF_GOLD",
    img: "relics/seal_of_gold.png",
    desc: "在你的回合开始时，花费5金币来获得1点能量。", effect: {"type": "startPower", "amount": 1}
  },
  "SEA_GLASS": {
    name: "海玻璃", nameEn: "SEA_GLASS",
    img: "relics/sea_glass.png",
    desc: "查看15张来自其他角色的牌。从中选择任意数量的卡牌加入你的牌组。", effect: {"type": "passive"}
  },
  "SELF_FORMING_CLAY": {
    name: "自成型黏土", nameEn: "SELF_FORMING_CLAY",
    img: "relics/self_forming_clay.png",
    desc: "每当你在战斗中失去生命，就在下回合获得3点格挡。", effect: {"type": "startPower", "amount": 3}
  },
  "SERE_TALON": {
    name: "原初之爪", nameEn: "SERE_TALON",
    img: "relics/sere_talon.png",
    desc: "拾起时，将2张随机诅咒牌和3张许愿加入你的牌组。", effect: {"type": "passive"}
  },
  "SHOVEL": {
    name: "铲子", nameEn: "SHOVEL",
    img: "relics/shovel.png",
    desc: "现在你可以在休息处挖掘遗物。", effect: {"type": "passive"}
  },
  "SHURIKEN": {
    name: "手里剑", nameEn: "SHURIKEN",
    img: "relics/shuriken.png",
    desc: "你每在同一回合内打出3张攻击牌，获得1点力量。", effect: {"type": "startPower", "amount": 1}
  },
  "SIGNET_RING": {
    name: "图章戒指", nameEn: "SIGNET_RING",
    img: "relics/signet_ring.png",
    desc: "拾起时，获得999金币。", effect: {"type": "passive"}
  },
  "SILKEN_TRESS": {
    name: "华美发束", nameEn: "SILKEN_TRESS",
    img: "relics/silken_tress.png",
    desc: "为第一次卡牌奖励中的所有牌附魔:华彩。", effect: {"type": "passive"}
  },
  "SILVER_CRUCIBLE": {
    name: "白银熔炉", nameEn: "SILVER_CRUCIBLE",
    img: "relics/silver_crucible.png",
    desc: "你遇到的前3组卡牌奖励将是被升级过的。你打开的第一个宝箱将是空的", effect: {"type": "passive"}
  },
  "SLING_OF_COURAGE": {
    name: "勇气投石索", nameEn: "SLING_OF_COURAGE",
    img: "relics/sling_of_courage.png",
    desc: "在与精英敌人战斗时，获得2点力量。", effect: {"type": "startPower", "amount": 2}
  },
  "SMALL_CAPSULE": {
    name: "小型扭蛋", nameEn: "SMALL_CAPSULE",
    img: "relics/small_capsule.png",
    desc: "拾起时，获得一件随机遗物。", effect: {"type": "passive"}
  },
  "SNECKO_EYE": {
    name: "异蛇之眼", nameEn: "SNECKO_EYE",
    img: "relics/snecko_eye.png",
    desc: "每回合多抽2张牌。每场战斗开始时获得混乱效果。", effect: {"type": "passive", "trigger": "battleStart"}
  },
  "SNECKO_SKULL": {
    name: "异蛇头骨", nameEn: "SNECKO_SKULL",
    img: "relics/snecko_skull.png",
    desc: "每当你给予敌人中毒时，所给予的中毒层数增加1层。", effect: {"type": "passive"}
  },
  "SOZU": {
    name: "添水", nameEn: "SOZU",
    img: "relics/sozu.png",
    desc: "你无法再获得药水。在每回合开始时获得1点能量。", effect: {"type": "startPower", "amount": 1}
  },
  "SPARKLING_ROUGE": {
    name: "闪亮口红", nameEn: "SPARKLING_ROUGE",
    img: "relics/sparkling_rouge.png",
    desc: "在你的第3回合开始时，获得1点力量和1点敏捷。", effect: {"type": "startPower", "amount": 1}
  },
  "SPIKED_GAUNTLETS": {
    name: "带刺手甲", nameEn: "SPIKED_GAUNTLETS",
    img: "relics/spiked_gauntlets.png",
    desc: "在每回合开始时获得1点能量。能力牌的耗能增加1点能量。", effect: {"type": "startPower", "amount": 1}
  },
  "STONE_CALENDAR": {
    name: "历石", nameEn: "STONE_CALENDAR",
    img: "relics/stone_calendar.png",
    desc: "在第7回合结束时，对所有敌人造成52点伤害。", effect: {"type": "passive"}
  },
  "STONE_CRACKER": {
    name: "碎石钻", nameEn: "STONE_CRACKER",
    img: "relics/stone_cracker.png",
    desc: "在Boss战开始时，在本场战斗中随机升级你抽牌堆中的3张牌。", effect: {"type": "passive"}
  },
  "STONE_HUMIDIFIER": {
    name: "石炉加湿器", nameEn: "STONE_HUMIDIFIER",
    img: "relics/stone_humidifier.png",
    desc: "每当你在休息处休息时，将你的最大生命值提升5点。", effect: {"type": "passive"}
  },
  "STORYBOOK": {
    name: "故事书", nameEn: "STORYBOOK",
    img: "relics/storybook.png",
    desc: "拾起时，将1张至亮之焰添加到你的牌组中。", effect: {"type": "passive"}
  },
  "STRAWBERRY": {
    name: "草莓", nameEn: "STRAWBERRY",
    img: "relics/strawberry.png",
    desc: "拾起时，将你的最大生命值提升7。", effect: {"type": "passive"}
  },
  "STRIKE_DUMMY": {
    name: "打击木偶", nameEn: "STRIKE_DUMMY",
    img: "relics/strike_dummy.png",
    desc: "名字中有“打击”的卡牌造成3点额外伤害。", effect: {"type": "passive"}
  },
  "STURDY_CLAMP": {
    name: "坚固钳子", nameEn: "STURDY_CLAMP",
    img: "relics/sturdy_clamp.png",
    desc: "可以跨回合保留最多10点格挡。", effect: {"type": "passive"}
  },
  "SWORD_OF_JADE": {
    name: "玉之剑", nameEn: "SWORD_OF_JADE",
    img: "relics/sword_of_jade.png",
    desc: "在每场战斗开始时，获得3点力量。", effect: {"type": "startPower", "amount": 3, "trigger": "battleStart"}
  },
  "SWORD_OF_STONE": {
    name: "石之剑", nameEn: "SWORD_OF_STONE",
    img: "relics/sword_of_stone.png",
    desc: "在击败5名精英敌人之后将变化为一件强力遗物。", effect: {"type": "passive"}
  },
  "SYMBIOTIC_VIRUS": {
    name: "共生病毒", nameEn: "SYMBIOTIC_VIRUS",
    img: "relics/symbiotic_virus.png",
    desc: "在每场战斗开始时，生成1个黑暗充能球。", effect: {"type": "passive", "trigger": "battleStart"}
  },
  "TANXS_WHISTLE": {
    name: "坦克斯的哨子", nameEn: "TANXS_WHISTLE",
    img: "relics/tanxs_whistle.png",
    desc: "拾起时，将1张吹哨加入你的牌组。", effect: {"type": "passive"}
  },
  "TEA_OF_DISCOURTESY": {
    name: "无礼之茶", nameEn: "TEA_OF_DISCOURTESY",
    img: "relics/tea_of_discourtesy.png",
    desc: "在下一场战斗开始时，将2张眩晕放入你的抽牌堆。", effect: {"type": "passive", "trigger": "battleStart"}
  },
  "THE_ABACUS": {
    name: "算盘", nameEn: "THE_ABACUS",
    img: "relics/the_abacus.png",
    desc: "你每次将抽牌堆洗牌时，获得6点格挡。", effect: {"type": "startPower", "amount": 6}
  },
  "THE_BOOT": {
    name: "发条靴", nameEn: "THE_BOOT",
    img: "relics/the_boot.png",
    desc: "每当你造成小于等于4点未被格挡的攻击伤害时，将伤害提升为5。", effect: {"type": "passive"}
  },
  "THE_COURIER": {
    name: "送货员", nameEn: "THE_COURIER",
    img: "relics/the_courier.png",
    desc: "商人的卡牌、遗物和药水不再会卖光，并且所有商品打折20%。", effect: {"type": "passive"}
  },
  "THROWING_AXE": {
    name: "投斧", nameEn: "THROWING_AXE",
    img: "relics/throwing_axe.png",
    desc: "你在每场战斗中打出的第一张牌会多打出一次。", effect: {"type": "passive"}
  },
  "TINGSHA": {
    name: "铜钹", nameEn: "TINGSHA",
    img: "relics/tingsha.png",
    desc: "你每在你的回合丢弃一张牌，就对一名随机敌人造成3点伤害。", effect: {"type": "passive"}
  },
  "TINY_MAILBOX": {
    name: "小邮箱", nameEn: "TINY_MAILBOX",
    img: "relics/tiny_mailbox.png",
    desc: "每当你休息时，获得2瓶随机药水。", effect: {"type": "passive"}
  },
  "TOASTY_MITTENS": {
    name: "烘焙手套", nameEn: "TOASTY_MITTENS",
    img: "relics/toasty_mittens.png",
    desc: "在你的回合开始时，消耗你抽牌堆顶部的牌并获得1点力量。", effect: {"type": "startPower", "amount": 1}
  },
  "TOOLBOX": {
    name: "工具箱", nameEn: "TOOLBOX",
    img: "relics/toolbox.png",
    desc: "在每场战斗开始时，从3张随机无色牌中选择1张加入你的手牌。", effect: {"type": "passive", "trigger": "battleStart"}
  },
  "TOUCH_OF_OROBAS": {
    name: "欧洛巴斯之触", nameEn: "TOUCH_OF_OROBAS",
    img: "relics/touch_of_orobas.png",
    desc: "拾起时，将你的初始遗物替换为先古版本。", effect: {"type": "passive"}
  },
  "TOUGH_BANDAGES": {
    name: "结实绷带", nameEn: "TOUGH_BANDAGES",
    img: "relics/tough_bandages.png",
    desc: "你每在你的回合丢弃一张牌，就获得3点格挡。", effect: {"type": "startPower", "amount": 3}
  },
  "TOXIC_EGG": {
    name: "毒素之蛋", nameEn: "TOXIC_EGG",
    img: "relics/toxic_egg.png",
    desc: "每当你获得技能牌时，将其升级。", effect: {"type": "passive"}
  },
  "TOY_BOX": {
    name: "玩具盒", nameEn: "TOY_BOX",
    img: "relics/toy_box.png",
    desc: "拾起时，获得4件蜡制遗物。每经过3场战斗，你最左侧的蜡制遗物将会融化。", effect: {"type": "passive"}
  },
  "TRI_BOOMERANG": {
    name: "三刃回旋镖", nameEn: "TRI_BOOMERANG",
    img: "relics/tri_boomerang.png",
    desc: "从你的牌组中选择3张攻击牌。为这些牌附魔：本能。", effect: {"type": "passive"}
  },
  "TUNGSTEN_ROD": {
    name: "钨合金棍", nameEn: "TUNGSTEN_ROD",
    img: "relics/tungsten_rod.png",
    desc: "你每次失去生命时，减少失去的生命值1点。", effect: {"type": "passive"}
  },
  "TUNING_FORK": {
    name: "音叉", nameEn: "TUNING_FORK",
    img: "relics/tuning_fork.png",
    desc: "你每打出10张技能牌，获得7点格挡。", effect: {"type": "startPower", "amount": 7}
  },
  "TWISTED_FUNNEL": {
    name: "扭曲漏斗", nameEn: "TWISTED_FUNNEL",
    img: "relics/twisted_funnel.png",
    desc: "在每场战斗开始时，给予所有敌人4层中毒。", effect: {"type": "passive", "trigger": "battleStart"}
  },
  "UNCEASING_TOP": {
    name: "不休陀螺", nameEn: "UNCEASING_TOP",
    img: "relics/unceasing_top.png",
    desc: "在你的回合，当你没有手牌时，抽一张牌。", effect: {"type": "passive"}
  },
  "UNDYING_SIGIL": {
    name: "不死符文", nameEn: "UNDYING_SIGIL",
    img: "relics/undying_sigil.png",
    desc: "当敌人的灾厄层数大于等于其生命值时，它造成的伤害降低50%。", effect: {"type": "passive"}
  },
  "UNSETTLING_LAMP": {
    name: "不安油灯", nameEn: "UNSETTLING_LAMP",
    img: "relics/unsettling_lamp.png",
    desc: "你在每场战斗中第一次打出能给予敌人负面状态的牌时，将其效果翻倍。", effect: {"type": "passive"}
  },
  "VAJRA": {
    name: "金刚杵", nameEn: "VAJRA",
    img: "relics/vajra.png",
    desc: "在每场战斗开始时，获得1点力量。", effect: {"type": "startPower", "amount": 1, "trigger": "battleStart"}
  },
  "VAMBRACE": {
    name: "臂甲", nameEn: "VAMBRACE",
    img: "relics/vambrace.png",
    desc: "每场战斗中，你第一次从卡牌中获得的格挡值翻倍。", effect: {"type": "passive"}
  },
  "VELVET_CHOKER": {
    name: "天鹅绒颈圈", nameEn: "VELVET_CHOKER",
    img: "relics/velvet_choker.png",
    desc: "在每回合开始时获得1点能量。你每回合不能打出超过6张牌。", effect: {"type": "startPower", "amount": 1}
  },
  "VENERABLE_TEA_SET": {
    name: "古茶具套装", nameEn: "VENERABLE_TEA_SET",
    img: "relics/venerable_tea_set.png",
    desc: "到达休息处后的下一场战斗开始时额外获得2点能量。", effect: {"type": "startPower", "amount": 2, "trigger": "battleStart"}
  },
  "VERY_HOT_COCOA": {
    name: "烫嘴可可", nameEn: "VERY_HOT_COCOA",
    img: "relics/very_hot_cocoa.png",
    desc: "在每场战斗的第一回合额外获得4点能量。", effect: {"type": "startPower", "amount": 4}
  },
  "VEXING_PUZZLEBOX": {
    name: "烦人机关盒", nameEn: "VEXING_PUZZLEBOX",
    img: "relics/vexing_puzzlebox.png",
    desc: "在每场战斗开始时，将一张随机卡牌加入你的手牌。这张牌的耗能可免费打出。", effect: {"type": "passive", "trigger": "battleStart"}
  },
  "VITRUVIAN_MINION": {
    name: "维特鲁威仆从", nameEn: "VITRUVIAN_MINION",
    img: "relics/vitruvian_minion.png",
    desc: "名字中有“仆从”的卡牌造成双倍的伤害与格挡。", effect: {"type": "passive"}
  },
  "WAR_HAMMER": {
    name: "战锤", nameEn: "WAR_HAMMER",
    img: "relics/war_hammer.png",
    desc: "每当你击败一名精英敌人的时候，随机升级4张牌。", effect: {"type": "passive"}
  },
  "WAR_PAINT": {
    name: "战纹涂料", nameEn: "WAR_PAINT",
    img: "relics/war_paint.png",
    desc: "拾起时，随机升级2张技能牌。", effect: {"type": "passive"}
  },
  "WHETSTONE": {
    name: "磨刀石", nameEn: "WHETSTONE",
    img: "relics/whetstone.png",
    desc: "拾起时，随机升级2张攻击牌。", effect: {"type": "passive"}
  },
  "WHISPERING_EARRING": {
    name: "低语耳环", nameEn: "WHISPERING_EARRING",
    img: "relics/whispering_earring.png",
    desc: "在每个回合开始时，获得1点能量。瓦库将接管你的第一回合。", effect: {"type": "startPower", "amount": 1}
  },
  "WHITE_BEAST_STATUE": {
    name: "白兽雕像", nameEn: "WHITE_BEAST_STATUE",
    img: "relics/white_beast_statue.png",
    desc: "战斗结束后必定掉落药水。", effect: {"type": "passive"}
  },
  "WHITE_STAR": {
    name: "白星", nameEn: "WHITE_STAR",
    img: "relics/white_star.png",
    desc: "精英敌人额外掉落一组稀有卡牌奖励。", effect: {"type": "passive"}
  },
  "WINGED_GREAVES": {
    name: "羽翼之靴", nameEn: "WINGED_GREAVES",
    img: "relics/winged_greaves.png",
    desc: "你在选择下一层的房间时有3次机会可以无视当前的路线。", effect: {"type": "passive"}
  },
  "WING_CHARM": {
    name: "羽翼护符", nameEn: "WING_CHARM",
    img: "relics/wing_charm.png",
    desc: "每组卡牌奖励中，都会有随机一张牌被附魔：迅捷1。", effect: {"type": "passive"}
  },
  "WONGOS_MYSTERY_TICKET": {
    name: "旺购神秘券", nameEn: "WONGOS_MYSTERY_TICKET",
    img: "relics/wongos_mystery_ticket.png",
    desc: "在5场战斗后，获得随机3件遗物。", effect: {"type": "passive"}
  },
  "WONGO_CUSTOMER_APPRECIATION_BADGE": {
    name: "旺购客户感恩徽章", nameEn: "WONGO_CUSTOMER_APPRECIATION_BADGE",
    img: "relics/wongo_customer_appreciation_badge.png",
    desc: "没有任何作用。", effect: {"type": "passive"}
  },
  "YUMMY_COOKIE": {
    name: "美味饼干", nameEn: "YUMMY_COOKIE",
    img: "relics/yummy_cookie.png",
    desc: "拾起时，升级4张牌。", effect: {"type": "passive"}
  },
}

export default relics

export function getRelic (id) { return relics[id] || null }