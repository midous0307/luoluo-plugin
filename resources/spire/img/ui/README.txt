杀戮尖塔 2（Slay the Spire 2）真实游戏 UI 素材清单
================================================================

【来源】
全部 61 个素材均来自 GitHub 仓库 ptrlrd/spire-codex（StS2 数据库/资料站，
素材由其从游戏本体解包/抓取并随仓库公开）：
  仓库主页：https://github.com/ptrlrd/spire-codex
  下载根路径：https://raw.githubusercontent.com/ptrlrd/spire-codex/main/backend/static/images/

分支：main。下载时间：2026-11-29。

【补充素材（2026-11-29，同仓库）】
map_monster.png / map_elite.png / map_rest.png / map_shop.png / map_chest.png /
map_unknown*.png / map_node_background.png / map_ping.png
  来源：backend/static/images/ui/map_nodes/
map_top_overgrowth.png / map_top_underdocks.png / map_top_hive.png / map_top_glory.png
  来源：backend/static/images/ui/map_backgrounds/
regent_energy_icon.png / necrobinder_energy_icon.png
  来源：backend/static/images/ui/energy/
同批还补充了 cards/ 下储君、亡灵契约师的新卡图和 relics/ 下两件初始遗物图
（卡图/遗物图来自 image.gamersky.com/webimg13/db/sts2wiki）。

【角色立绘（2026-11-29 修订）】
heroes/<id>.png            512x512   战斗中使用的原作全身建模立绘
heroes/select_<id>.png    2048x2048  选人画面使用的原作大图
  来源：backend/static/images/characters/combat_<id>.png 与 select_<id>.png
  id 取值：ironclad / silent / defect / regent / necrobinder
早期版本误把 120x120 的 character_icon_<id>.png 当成战斗立绘，
现已全部用 combat_<id>.png 覆盖替换，选人画面也升级为原版 select_<id>.png。

【校验】
- 每个文件均已验证为真实 PNG：文件头 89 50 4E 47 0D 0A 1A 0A，且大小 > 50 字节。
- 没有下载 HTML 错误页；无 GIF/JPG，全部为 PNG。
- 部分文件很小（如 hp_bar.png 233 字节）是原作 9-slice / 单色小图，属正常现象。

【使用提示】
- hp_bar*.png 是 12x10 ~ 22x16 的九宫格切片小图，需 CSS 拉伸/平铺后使用，不要按原始尺寸显示。
- battle_bg.png、battle_bg_bottom.png 是半透明 VFX 层（不是完整房间背景），
  需叠加在纯色/渐变底色上才有战斗场景效果。
- main_menu_bg.png 是 1920x1080 官方原画（高塔与火烧城市），是目前公开仓库里
  唯一真正的 16:9 原作场景大图，最适合作为战斗底图。
- end_turn_button.png 是无文字的六边形按钮底板，文字请用 CSS 叠加。
- 能量球：energy_orb.png（铁甲战士/红）、energy_orb_silent.png（猎手/绿）、
  energy_orb_defect.png（机器人/蓝），均为卡牌费用圆 icon；energy_orb_star.png
  是战斗界面能量星。

================================================================
一、场景 / 背景（优先级 1）
----------------------------------------------------------------
battle_bg.png                512x512   博斯战斗背景 VFX 上层（半透明烟雾/裂纹）
  来源：https://raw.githubusercontent.com/ptrlrd/spire-codex/main/backend/static/images/renders/backgrounds/ceremonial_beast/ceremonial_beast_bg_animation_top.png
battle_bg_bottom.png         512x512   博斯战斗背景 VFX 下层（半透明蓝色纹路）
  来源：https://raw.githubusercontent.com/ptrlrd/spire-codex/main/backend/static/images/renders/backgrounds/ceremonial_beast/ceremonial_beast_bg_animation_bottom.png
main_menu_bg.png            1920x1080  官方主菜单原画，16:9，推荐作战斗底图 ★
  来源：https://raw.githubusercontent.com/ptrlrd/spire-codex/main/backend/static/images/misc/main_menu_bg.png
main_menu_top.png            512x512   主菜单背景上层（半透明）
  来源：https://raw.githubusercontent.com/ptrlrd/spire-codex/main/backend/static/images/renders/backgrounds/mainmenu/top/main_menu_top.png
main_menu_bottom.png         512x512   主菜单背景下层（半透明）
  来源：https://raw.githubusercontent.com/ptrlrd/spire-codex/main/backend/static/images/renders/backgrounds/mainmenu/bottom/main_menu_bottom.png
treasure_room_bg.png         512x512   第三幕宝箱房背景（近乎纯黑，仅作补全）
  来源：https://raw.githubusercontent.com/ptrlrd/spire-codex/main/backend/static/images/renders/backgrounds/treasure_room/chest_room_act_3.png

二、能量球 / 费用图标（优先级 2）
----------------------------------------------------------------
energy_orb.png                74x74    铁甲战士费用球（红）
  来源：https://raw.githubusercontent.com/ptrlrd/spire-codex/main/backend/static/images/card-frames/energy_ironclad.png
energy_orb_silent.png         74x74    猎手费用球（绿）
  来源：https://raw.githubusercontent.com/ptrlrd/spire-codex/main/backend/static/images/card-frames/energy_silent.png
energy_orb_defect.png         75x75    机器人费用球（蓝）
  来源：https://raw.githubusercontent.com/ptrlrd/spire-codex/main/backend/static/images/card-frames/energy_defect.png
energy_orb_star.png          256x256   战斗界面能量星（完整）
  来源：https://raw.githubusercontent.com/ptrlrd/spire-codex/main/backend/static/images/beta/v0.107.0/ui/combat/energy_star.png
energy_orb_ironclad_layer1.png 256x256 铁甲战士能量球分层贴图 1
  来源：https://raw.githubusercontent.com/ptrlrd/spire-codex/main/backend/static/images/beta/v0.107.0/ui/combat/energy_counters/ironclad/ironclad_orb_layer_1.png
energy_orb_burst.png         512x512   能量爆发特效
  来源：https://raw.githubusercontent.com/ptrlrd/spire-codex/main/backend/static/images/beta/v0.107.0/ui/combat/energy_counters/energy_burst/energy_orb_burst.png

三、血条 / 格挡盾牌（优先级 3）
----------------------------------------------------------------
hp_bar.png                    12x10    血条切片（九宫格）
  来源：https://raw.githubusercontent.com/ptrlrd/spire-codex/main/backend/static/images/beta/v0.107.0/ui/combat/health_bar.png
hp_bar_bg.png                 20x16    血条背景切片
  来源：https://raw.githubusercontent.com/ptrlrd/spire-codex/main/backend/static/images/beta/v0.107.0/ui/combat/health_bar_bg.png
hp_bar_fill.png               15x16    血条填充切片
  来源：https://raw.githubusercontent.com/ptrlrd/spire-codex/main/backend/static/images/beta/v0.107.0/ui/combat/health_bar_fill.png
hp_bar_stroke.png             22x16    血条描边切片
  来源：https://raw.githubusercontent.com/ptrlrd/spire-codex/main/backend/static/images/beta/v0.107.0/ui/combat/health_bar_stroke.png
block_shield.png             128x128   格挡盾牌图标
  来源：https://raw.githubusercontent.com/ptrlrd/spire-codex/main/backend/static/images/beta/v0.107.0/ui/combat/block.png
combat_nameplate_bg.png     1000x260   敌人/玩家血条铭牌底板
  来源：https://raw.githubusercontent.com/ptrlrd/spire-codex/main/backend/static/images/beta/v0.107.0/ui/combat/combat_nameplate_background.png
hp_infinity.png              100x56    无限生命标记
  来源：https://raw.githubusercontent.com/ptrlrd/spire-codex/main/backend/static/images/beta/v0.107.0/ui/combat/combat_infinity_hp.png

四、敌人意图图标（优先级 4，全部 16 个）
----------------------------------------------------------------
来源目录（统一前缀）：
https://raw.githubusercontent.com/ptrlrd/spire-codex/main/backend/static/images/intents/

intent_attack.png            144x144   攻击（剑）
intent_defend.png            144x144   防御（盾）
intent_buff.png              144x144   强化
intent_debuff.png            144x144   弱化
intent_debuff_strong.png     144x144   强弱化
intent_status.png            144x144   状态
intent_status_card.png       144x144   卡牌状态
intent_card_debuff.png       144x144   卡牌弱化
intent_heal.png              144x144   治疗
intent_summon.png            144x144   召唤
intent_stun.png              144x144   眩晕
intent_sleep.png             144x144   睡眠
intent_escape.png            101x89    逃跑
intent_hidden.png            101x89    隐藏意图（极简单色图）
intent_death_blow.png        144x144   致命一击
intent_unknown.png           144x144   未知意图

五、卡牌边框 / 卡背（优先级 5）
----------------------------------------------------------------
card_border_attack_rare.png   551x420  攻击卡稀有边框
  来源：https://raw.githubusercontent.com/ptrlrd/spire-codex/main/backend/static/images/card-frames/border_attack_rare.png
card_frame_attack_ironclad.png 598x844 铁甲战士攻击卡完整卡框
  来源：https://raw.githubusercontent.com/ptrlrd/spire-codex/main/backend/static/images/card-frames/frame_attack_ironclad.png
card_banner_rare.png          656x193  稀有卡横幅
  来源：https://raw.githubusercontent.com/ptrlrd/spire-codex/main/backend/static/images/card-frames/banner_rare.png
card_plaque_rare.png          123x75   稀有卡徽牌
  来源：https://raw.githubusercontent.com/ptrlrd/spire-codex/main/backend/static/images/card-frames/plaque_rare.png
card_back.png                 242x229  卡背（水晶球小游戏版）★
  来源：https://raw.githubusercontent.com/ptrlrd/spire-codex/main/backend/static/images/ui/crystal_sphere/crystal_sphere_card_back.png
card_back_alt.png             128x128  卡背（运行历史版）
  来源：https://raw.githubusercontent.com/ptrlrd/spire-codex/main/backend/static/images/ui/run_history_card/card_back.png

六、状态图标（优先级 6）
----------------------------------------------------------------
来源目录（统一前缀）：
https://raw.githubusercontent.com/ptrlrd/spire-codex/main/backend/static/images/powers/

status_strength.png          256x256   力量
status_dexterity.png         256x256   敏捷
status_weak.png              256x256   虚弱
status_vulnerable.png        256x256   易伤
status_frail.png             256x256   脆弱
status_poison.png            256x256   中毒
status_artifact.png          256x256   人工制品
status_regen.png             256x256   再生
status_thorns.png            256x256   荆棘
status_focus.png             256x256   集中
status_ritual.png            256x256   仪式

七、金币 / 牌堆图标（优先级 7）
----------------------------------------------------------------
gold_icon.png                 88x88    金币徽章
  来源：https://raw.githubusercontent.com/ptrlrd/spire-codex/main/backend/static/images/badges/badge_gold.png
gold_score.png                48x48    结算金币图标
  来源：https://raw.githubusercontent.com/ptrlrd/spire-codex/main/backend/static/images/beta/v0.107.0/ui/game_over_screen/score_gold.png
draw_pile.png                151x158   抽牌堆
  来源：https://raw.githubusercontent.com/ptrlrd/spire-codex/main/backend/static/images/ui/combat/draw_pile.png
discard_pile.png             151x158   弃牌堆
  来源：https://raw.githubusercontent.com/ptrlrd/spire-codex/main/backend/static/images/ui/combat/discard_pile.png
exhaust_pile.png             159x156   消耗牌堆
  来源：https://raw.githubusercontent.com/ptrlrd/spire-codex/main/backend/static/images/ui/combat/exhaust_pile.png
pile_count.png                95x80    牌堆计数底板
  来源：https://raw.githubusercontent.com/ptrlrd/spire-codex/main/backend/static/images/ui/combat/pile_button_count.png
deck_icon.png                114x98    顶栏牌组图标
  来源：https://raw.githubusercontent.com/ptrlrd/spire-codex/main/backend/static/images/ui/top_bar/top_bar_deck.png

八、结束回合按钮（优先级 8）
----------------------------------------------------------------
end_turn_button.png          512x256   结束回合按钮底板（无文字）
  来源：https://raw.githubusercontent.com/ptrlrd/spire-codex/main/backend/static/images/ui/combat/end_turn_button.png
end_turn_button_glow.png     512x256   结束回合按钮发光版
  来源：https://raw.githubusercontent.com/ptrlrd/spire-codex/main/backend/static/images/ui/combat/end_turn_button_glow.png

================================================================
【没找到 / 替代说明】
1. 通用的"地牢战斗房间"完整 16:9 背景：检查过的公开仓库
   （ptrlrd/spire-codex、TuTouPower/sts2-wiki、funkchi/wiki.sts2.app、
   Saiyohh/Slay-the-Spire-2-Asset-Browser）都没有独立的战斗房间整图；
   spire-codex 只有博斯房半透明 VFX 层、商店/宝箱房/主菜单背景。
   建议用 main_menu_bg.png 作底图 + battle_bg*.png 叠加，最接近原作氛围。
   如需 StS1 风格战斗背景可另行用 StS1 官方素材替代（本次未下载）。
2. "中毒"意图：原作 intents 目录没有独立 poison 意图，用 intent_debuff.png
   或 intent_status.png 表现。
3. 蓝/红能量球：原作没有单独命名的"蓝球/红球"资源，
   用 energy_orb_defect.png（蓝）/ energy_orb.png（红）代替。
4. 其他角色（necrobinder、regent）费用球/能量球层贴图仓库里也有，
   但本次只下载了最常用的三种 + 能量星；如需可再按同样 URL 规律补下。

【版权声明】
Slay the Spire 2 由 Mega Crit 开发，所有游戏美术版权归 Mega Crit 所有。
本目录素材来自非官方粉丝项目 ptrlrd/spire-codex，仅供个人/社区非商业用途参考。
