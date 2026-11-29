// 原作关卡敌人布局：按幕 + 层数安排遭遇，剔除事件/召唤物等不应作为普通战斗的敌人。
// 每个数组是一场遭遇，内含 1~3 个敌人 id（对应 enemies_generated.js）。
export const ACT_LAYOUT = {
  1: {
    bg: 'map_top_overgrowth.png',
    early: [
      ['AXE_RUBY_RAIDER'], ['BOWLBUG_EGG'], ['EXOSKELETON'], ['GUARDBOT'],
      ['NOISEBOT'], ['STABBOT'], ['TOUGH_EGG'], ['TWIG_SLIME_S'], ['ZAPBOT'],
      ['EYE_WITH_TEETH'], ['BOWLBUG_EGG', 'TWIG_SLIME_S'], ['GUARDBOT', 'NOISEBOT']
    ],
    mid: [
      ['DAMP_CULTIST'], ['FOSSIL_STALKER'], ['FUZZY_WURM_CRAWLER'], ['MYTE'],
      ['NIBBIT'], ['SCROLL_OF_BITING'], ['FOGMOG'], ['LIVING_FOG'], ['MAWLER'],
      ['THE_LOST'], ['DAMP_CULTIST', 'EXOSKELETON'], ['MYTE', 'NIBBIT']
    ],
    late: [
      ['MYSTERIOUS_KNIGHT'], ['OVICOPTER'], ['SLUMBERING_BEETLE'], ['THE_OBSCURA'],
      ['TUNNELER'], ['DOOR'], ['DEVOTED_SCULPTOR'], ['MAWLER', 'NIBBIT'],
      ['THE_LOST', 'SCROLL_OF_BITING']
    ],
    elite: [['FLAIL_KNIGHT'], ['MAGI_KNIGHT'], ['SPECTRAL_KNIGHT'], ['TERROR_EEL']],
    boss: ['CEREMONIAL_BEAST', 'ROCKET', 'THE_INSATIABLE']
  },
  2: {
    bg: 'map_top_underdocks.png',
    early: [
      ['ASSASSIN_RUBY_RAIDER'], ['AXEBOT'], ['BOWLBUG_ROCK'], ['BRUTE_RUBY_RAIDER'],
      ['CORPSE_SLUG'], ['CUBEX_CONSTRUCT'], ['INKLET'], ['LEAF_SLIME_S'],
      ['SHRINKER_BEETLE'], ['SNEAKY_GREMLIN'], ['CORPSE_SLUG', 'SNEAKY_GREMLIN']
    ],
    mid: [
      ['CHOMPER'], ['KIN_FOLLOWER'], ['SEAPUNK'], ['SEWER_CLAM'], ['SPINY_TOAD'],
      ['TURRET_OPERATOR'], ['THE_FORGOTTEN'], ['GLOBE_HEAD'],
      ['BRUTE_RUBY_RAIDER', 'INKLET'], ['SEAPUNK', 'SEWER_CLAM']
    ],
    late: [
      ['FROG_KNIGHT'], ['HUNTER_KILLER'], ['LOUSE_PROGENITOR'], ['THE_FORGOTTEN'],
      ['GLOBE_HEAD'], ['CHOMPER', 'CUBEX_CONSTRUCT'], ['HUNTER_KILLER', 'INKLET']
    ],
    elite: [['BYGONE_EFFIGY'], ['BYRDONIS'], ['ENTOMANCER'], ['PHANTASMAL_GARDENER'], ['WRIGGLER']],
    boss: ['DOORMAKER', 'KNOWLEDGE_DEMON', 'SOUL_FYSH', 'WATERFALL_GIANT']
  },
  3: {
    bg: 'map_top_hive.png',
    early: [
      ['BOWLBUG_NECTAR'], ['BOWLBUG_SILK'], ['CALCIFIED_CULTIST'],
      ['CROSSBOW_RUBY_RAIDER'], ['FAT_GREMLIN'], ['FLYCONID'], ['GREMLIN_MERC'],
      ['PARAFRIGHT'], ['SNAPPING_JAXFRUIT'], ['TOADPOLE'], ['TWIG_SLIME_M'],
      ['TWO_TAILED_RAT'], ['FAT_GREMLIN', 'TWIG_SLIME_M']
    ],
    mid: [
      ['HAUNTED_SHIP'], ['LIVING_SHIELD'], ['PUNCH_CONSTRUCT'],
      ['SLITHERING_STRANGLER'], ['SLUDGE_SPINNER'], ['THIEVING_HOPPER'],
      ['VINE_SHAMBLER'], ['CALCIFIED_CULTIST', 'TOADPOLE']
    ],
    late: [
      ['FABRICATOR'], ['FAKE_MERCHANT_MONSTER'], ['OWL_MAGISTRATE'],
      ['TORCH_HEAD_AMALGAM'], ['TRACKER_RUBY_RAIDER'],
      ['SLUDGE_SPINNER', 'SNAPPING_JAXFRUIT'], ['FLYCONID', 'GREMLIN_MERC']
    ],
    elite: [['INFESTED_PRISM'], ['MECHA_KNIGHT'], ['PHROG_PARASITE'], ['SKULKING_COLONY'], ['SOUL_NEXUS']],
    boss: ['CRUSHER', 'KIN_PRIEST', 'LAGAVULIN_MATRIARCH', 'QUEEN', 'VANTOM']
  }
}

export default ACT_LAYOUT
