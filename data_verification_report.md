# 星布谷地生物图鉴数据来源与全量核对报告

**核对日期**：2026-12-17  
**范围**：`utils/seedData.js` 中全部 317 种生物（紧凑编码 `RAW_CREATURES` → `DEFAULT_CREATURES`）  
**结论**：原数据是社区图鉴拼合数据而非官方数据；本次三方全量核对后共修正 **89 个物种、95 处字段**（星球 67、最高售价 12、体型 6、细分类别 10），另有少量来源冲突如实列在「待实机确认」中。

## 一、原数据来源追溯

1. **项目内最早的来源声明**：`utils/seedData.js` 首版（commit `95a4dfb`，2026-12-14）头部注释写的是：`数据来源：Petit Planet Wiki / Gameta / NiaMeowDB v1.0 实测核验`，每条记录的 `verified` 字段均为 `"v1_wiki"`。
2. **项目文档线索**：`project_doc_and_todo.md` 的 P1 事项提到用游戏内「万象图鉴」截图、[Petitorial](https://www.reddit.com/r/PetitPlanet/comments/1wr5eev/i_built_petitorial_a_petit_planet_database/)、[Fandom Petit Planet Wiki](https://petit-planet.fandom.com/wiki/Petit_Planet_Wiki) 校准，并计划写「截图 → JSON」提取脚本；但仓库里**没有**原始 JSON、抓取脚本、截图或抓取日志。
3. **Git 历史**：`017f1ab`（12-05 初始提交，只有 README/文档）→ `95a4dfb`（12-14 小程序首版，`utils/seedData.js` 为 7934 行展开版）→ `d32670c`（12-17 压成单行紧凑编码、补 317 个图标、拆出模拟器分包）。没有数据生成/校验脚本。
4. **数据谱系旁证**：核对中发现 `petitplanetwiki.gg` 的部分旧值与本地旧数据高度一致（例如 10 条赶海生物同样误标为 Insect，猩猩海菊蛤同样写成 60/66/48），说明旧数据很可能来自同类社区图鉴或公测前 Beta 快照的批量录入，而非逐条实机核对。巨骨舌鱼漏标星球只是其中一例。

## 二、本次全量核对使用的数据源

| 来源 | 抓取内容 | 用途 | 网址 |
| :--- | :--- | :--- | :--- |
| Petit Planet Wiki（MediaWiki API） | `Category:Creatures` 下 317 个页面，解析 `Creature Infobox`（英文名、简中名、分类、细分类型、品质、分布、栖息地、季节、时间、天气、体型、★/★★/★★★ 售价、分组） | 主对照源 | https://petitplanet.wiki/ |
| NiaMeowDB | 鱼类 139 + 赶海 82 + 昆虫 96 = 317 条列表内嵌 JSON（地区、栖息地、时间、季节、天气、品质、体型、基础售价 `sell`、细分类型） | 第二主对照源 | https://meowdb.com/db/petit-planet/ |
| PetitPlanetKit 中文图鉴 | 钓鱼赶海 224 + 昆虫 98 = 322 张卡片（317 条匹配 + 5 条编号变体/未知记录），详情页 322 页提取尺寸、栖息地、地区、季节、时间、天气 | 第三对照源（中文译名、地区、尺寸） | https://petitplanetkit.com/zh/fishing/ 、 https://petitplanetkit.com/zh/insects/ |
| petitplanetwiki.gg / petitplanetdb.com / showgamer / petitplanet.life / gameta.gg / Game8 / Gamerch / GameWith.ai | 个别条目页面 | **仅用于冲突仲裁**，不作为批量主源 | 见下文引用 |

## 三、核对结果总览

| 字段 | 核对结果 | 本次修正 | 说明 |
| :--- | :--- | :---: | :--- |
| 英文名 `nameEn` | 317/317 与 wiki、NiaMeowDB 一致 | 0 | 全部可按英文名一一匹配 |
| 中文名 `nameZh` | 316/317 与 wiki 简中一致 | 0 | 仅 `target_puffer` 本地「斑腰单孔鲀」vs wiki「斑腰单孔魨」，PetitPlanetKit 亦作「鲀」，保留本地写法 |
| 采集大类 `category` | 317/317 一致（钓鱼 139 / 捕虫 96 / 赶海 82） | 0 | — |
| 细分类别 `typeZh` | 300/317 与 wiki 非空 `type` 一致；发现 10 条赶海误标「昆虫」 | 10 | 修正后赶海类「昆虫」为 0；另有 16 条 wiki `type` 为空的赶海生物保留通用「潮间带生物」 |
| 品质 `tier` | 317/317 一致（Common 81 / Rare 151 / Stellar 85） | 0 | 与 wiki `quality`、NiaMeowDB 星级换算一致 |
| 星球归属 `planets` | 250/317 原本正确；67 条漏标为通用 | 67 | 修正后：全地区 152 / 禾夏 59 / 塔法 58 / 沐雪星域 48，与 wiki、NiaMeowDB、PetitPlanetKit 三站分布一致 |
| 栖息地 `habitat` | 317/317 与 wiki 一致 | 0 | 见「待实机确认」：兰花螳螂存在来源冲突；7 条星屿鱼 MeowDB/Kit 粗归为 River，多源支持 wiki 的 Lowland/Mountain Lake |
| 活跃时间 | 317/317 一致（全天 239 / 夜晚 42 / 白天 36） | 0 | 与 wiki、NiaMeowDB、PetitPlanetKit 一致 |
| 天气 `weather` | 317/317 一致 | 0 | 与 wiki、NiaMeowDB 一致 |
| 季节 `seasons` | 317/317 一致 | 0 | 与 wiki、NiaMeowDB、PetitPlanetKit 一致 |
| 体型 `size` | 311/317 与 wiki 一致 | 6 | 6 条经 wiki + NiaMeowDB + PetitPlanetKit 一致确认修正；另有 59 条 wiki 与 NiaMeowDB/PetitPlanetKit 存在差异（46 条 MeowDB≈Kit 反对 wiki，13 条三方互不相同），保留 wiki 值，见待实机清单 |
| 最高售价 `price`（★★★ 档） | 299/317 与 wiki 的 ★★★ 价一致 | 12 | 遵守本地既有口径：取 ★★★ 最高档（而非 ★/★★ 或焕彩 MAX）；4 条 wiki 缺价但本地与 NiaMeowDB 基础价×1.3 一致；1 条 wiki 基础价疑似录错（皇帝星斑） |

**修改后验证**：`node --check utils/seedData.js`、`node --check pages/index/index.js` 通过；重新加载 317 条，星球、售价、体型、细分类别按采用口径残留不一致为 0；星球统计 `{全地区:152, 禾夏:59, 塔法:58, 沐雪:48}`，赶海类 `typeZh=昆虫` 为 0。

## 四、具体修正清单

### 4.1 星球归属（67 条）

**规则**：直接采用 wiki `distribution`；`Islets`（星屿特产，17 条）按其图鉴分组名末尾的 `(Hexia)` / `(Taffeh)` 归属，与原有 12 条星屿种写法保持一致（9 条禾夏、8 条塔法）；`Islet Specialty from Taffeh Zone T31` → 塔法，`Islet Specialty from Hexia Zone H83` → 禾夏，`Season of Snowfall Islet Specialty` → 沐雪星域。

修正明细：`all → hexia` 35 条（wiki Hexia 27 + H83 星屿 5 + 星屿分组 Hexia 3）；`all → taffeh` 32 条（wiki Taffeh 25 + T31 星屿 5 + 星屿分组 Taffeh 2）。

**改为「禾夏专属」hexia（35 条）**：一眉道人鱼（red_line_torpedo_barb）、兰花螳螂（orchid_mantis）、升天剑凤蝶（sixbar_swordtail）、哲罗鲑（taimen）、多宝鱼（turbot）、大头蚓鳗（spaghetti_eel）、小黄鱼（small_yellow_croaker）、彩虹仙女龙鱼（orangeback_fairy_wrasse）、彩虹鲷（red_tilapia）、报喜斑粉蝶（redbase_jezebel）、断沟龙虾（red_spiny_lobster）、曙凤蝶（aurora_swallowtail）、松毬鱼（golden_pinecone_fish）、海燕海星（cushion_star）、清白招潮蟹（milky_fiddler_crab）、玫瑰鿕（rose_danio）、白云金丝鱼（white_cloud_minnow）、糖果斑点鳅（gold_leopard_dojo_loach）、红斑新岩瓷蟹（red_spotted_porcelain_crab）、红薄荷神仙鱼（peppermint_angelfish）、肥角锹甲（dark_stag_beetle）、花鮨（pink_square_anthias）、荨麻蛱蝶（small_tortoiseshell）、蓝巨海菊蛤（multicolored_spiny_oyster）、蓝带荷包鱼（bluelined_angelfish）、虎河鲀（tiger_puffer）、蜂鸟鹰蛾（hummingbird_hawkmoth）、螳螂（mantis）、豆形拳蟹（pea_pebble_crab）、银目天蚕蛾（squeaking_silkmoth）、锦绣龙虾（ornate_rock_lobster）、青蟹（black_crab）、青鱼（black_carp）、鳇鱼（kaluga）、黑丽翅蜻（butterfly_dragonfly）。

**改为「塔法专属」taffeh（32 条）**：光明女神闪蝶（helena_morpho）、六星步甲（six_spot_ground_beetle）、地图鱼（oscar）、大牙斑鲆（largetooth_flounder）、太阳蛾（sunset_moth）、女神鸟尾蛤（ribbed_cockle）、小鳞犬牙鱼（smallscale_toothfish）、弓纹刺盖鱼（gray_angelfish）、暗雷龙（obscure_snakehead）、月亮蛾（green_banded_urania）、梭子蟹（flower_crab）、水虎鱼（piranha）、油画海扇蛤（royal_cloak_scallop）、海草龙鱼（seagrass_wrasse）、海葵岩虾（magnificent_anemone_shrimp）、海角蜜蜂（cape_honey_bee）、淡黑镊丽鱼（electric_yellow_cichlid）、玫瑰龙虾（pink_spiny_lobster）、盘鲍（disk_abalone）、直升机豆娘（giant_helicopter_damselfly）、眼斑龙虾（argus_spiny_lobster）、红星蓝弄蝶（guava_skipper）、红点石斑鱼（red_hind）、红石蟹（sally_lightfoot_crab）、红绿灯鱼（neon_tetra）、萨维奇锯锹（savagei_stag_beetle）、蜣螂（dung_beetle）、长喙天蛾（morgan_s_sphinx_moth）、闪光银板（silver_pacu）、革鲹（leatherjacket_fish）、鳀鱼（anchovy）、黄金蝶鱼（bluecheek_butterflyfish）。

### 4.2 最高售价（12 条）

| 物种 | 旧价 | 新价 | ★ 基础价 | 依据 |
| :--- | ---: | ---: | ---: | :--- |
| 巨骨舌鱼（arapaima） | 168 | 199 | 153 | wiki 渲染 ★/★★/★★★ = 153/168/199，旧值误取 ★★=168 |
| 猩猩海菊蛤（regal_thorny_oyster） | 66 | 78 | 60 | wiki 渲染 = 60/66/78；旧值误取 ★★=66（wiki 原始 sell3=48 明显低于 ★★，系录入错误） |
| 翡翠斑马鱼（zebrafish） | 47 | 56 | 43 | wiki 渲染 = 43/47/56，旧值误取 ★★=47 |
| 池沼公鱼（pond_smelt） | 42 | 49 | 38 | wiki 渲染 = 38/42/49，旧值误取 ★★=42 |
| 彩虹鱥（rainbow_shiner） | 40 | 52 | 40 | wiki 渲染 = 40/44/52，旧值误取 ★=40 |
| 赤魟（red_stingray） | 40 | 47 | 36 | wiki 渲染 = 36/40/47，旧值误取 ★★=40 |
| 东星斑（leopard_coral_grouper） | 36 | 43 | 33 | wiki 渲染 = 33/36/43，旧值误取 ★★=36 |
| 闪光银板（silver_pacu） | 36 | 47 | 36 | wiki 渲染 = 36/40/47，旧值误取 ★=36 |
| 小鳞犬牙鱼（smallscale_toothfish） | 34 | 44 | 34 | wiki 渲染 = 34/37/44，旧值误取 ★=34 |
| 云纹蛇鳝（snowflake_moray） | 34 | 44 | 34 | wiki 渲染 = 34/37/44，旧值误取 ★=34 |
| 大马哈鱼（chum_salmon） | 33 | 43 | 33 | wiki 渲染 = 33/36/43，旧值误取 ★=33 |
| 鲫鱼（goldfish） | 18 | 22 | 17 | wiki 渲染 = 17/19/22，旧值 18 既非 ★ 也非 ★★★ |

**未改说明**：
- `cod` 鳕鱼 56、`ocean_sunfish` 翻车鲀 237、`orangeback_fairy_wrasse` 彩虹仙女龙鱼 268、`spaghetti_eel` 大头蚓鳗 240：wiki 售价为空或 `?`，本地值正好等于 NiaMeowDB 基础价（43/182/206/185）×1.3 取整，保留。
- `black_saddled_coral_grouper` 皇帝星斑：wiki `sell1=168` 与 NiaMeowDB 基础价 162 不一致；本地 211 等于 NiaMeowDB 162×1.3，也等于 wiki 原始 `sell3=211`，保留 211。
- `blue_dasher` 蓝额疏脉蜻 46、`army_ant` 行军蚁 41、`giant_land_snail` 白玉蜗牛 16、`cherry_salmon` 樱鳟 48、`obscure_pufferfish` 暗纹东方鲀 21 等：本地与 wiki 原始 ★★★ 价或模板展示价一致，保留。

### 4.3 体型（6 条）

| 物种 | 旧值 | 新值 | 三源确认 |
| :--- | :--- | :--- | :--- |
| 玫瑰龙虾（pink_spiny_lobster） | 51 – 63 cm | 31 – 62 cm | wiki 31–62 / NiaMeowDB 31-62 / PetitPlanetKit 31–62cm |
| 掌头海葵（bubble_tip_anemone） | 9 – 18 cm | 12 – 18 cm | wiki 12–18 / NiaMeowDB 12-18 / PetitPlanetKit 12–18cm |
| 海菠萝（sea_pineapple） | 9 – 18 cm | 12 – 18 cm | wiki 12–18 / NiaMeowDB 12-18 / PetitPlanetKit 12–18cm |
| 美味优游蟹（blue_crab） | 9 – 18 cm | 10.5 – 18 cm | wiki 10.5–18 / NiaMeowDB 10.50-18.00 / PetitPlanetKit 10.5–18cm |
| 黑蜂（dark_bee） | 1.8 – 2.6 cm | 1.6 – 2.4 cm | wiki 1.6–2.4 / NiaMeowDB 1.60-2.40 / PetitPlanetKit 1.6–2.4cm |
| 雪虫（woolly_aphid） | 1.8 – 2.6 cm | 1.6 – 2.4 cm | wiki 1.6–2.4 / NiaMeowDB 1.60-2.40 / PetitPlanetKit 1.6–2.4cm |

### 4.4 细分类别 `typeZh`（10 条，均为赶海生物误标「昆虫」）

| 物种 | 旧值 | 新值 | 依据 |
| :--- | :--- | :--- | :--- |
| 眼斑龙虾（argus_spiny_lobster） | 昆虫 | 龙虾 | NiaMeowDB Type=Lobster；同类「长矛龙虾」本地为龙虾 |
| 断沟龙虾（red_spiny_lobster） | 昆虫 | 龙虾 | NiaMeowDB Type=Lobster；同上 |
| 绿岩龙虾（green_rock_lobster） | 昆虫 | 龙虾 | NiaMeowDB Type=Lobster；同上 |
| 紫礁螯虾（purple_reef_lobster） | 昆虫 | 龙虾 | NiaMeowDB Type=Lobster；英文名 Purple Reef Lobster |
| 水晶蟹（crystal_crab） | 昆虫 | 蟹类 | NiaMeowDB Type=Crab；Wiki 类型栏空缺 |
| 清白招潮蟹（milky_fiddler_crab） | 昆虫 | 蟹类 | wiki `type=Crab`（蟹类），NiaMeowDB Type=Crab |
| 皇金鲍（green_abalone） | 昆虫 | 贝类 | NiaMeowDB Type=Shells；同类「盘鲍」本地为贝类 |
| 十三齿琴虾蛄（golden_mantis_shrimp） | 昆虫 | 虾类 | NiaMeowDB Type=Shrimp；同类螳螂虾本地为虾类 |
| 骷髅熊猫海鞘（skeleton_panda_sea_squirt） | 昆虫 | 潮间带生物 | NiaMeowDB Type=Other；无更细分类，归通用潮间带生物 |
| 博比特虫（sand_striker） | 昆虫 | 潮间带生物 | NiaMeowDB Type=Other；无更细分类，归通用潮间带生物 |

## 五、待实机确认 / 来源冲突（本次未改动）

1. **兰花螳螂 `orchid_mantis` 栖息地**：本地与 wiki 为「花丛周边 Near Flowers」（图鉴描述「喜欢待在花上」、petitplanetdb、petitplanet.life 亦支持）；但 NiaMeowDB、Game8、PetitPlanetKit 标为「灌木丛 Near Shrubs」。该条保留「花丛周边」，建议游戏内实机确认。
2. **7 条星屿鱼栖息地**：`ropefish`、`giant_snakehead`、`blue_neon_cichlid`、`golden_wonder_killifish`、`speckled_peacock_bass`、`calico_koi`、`blackfin_pearlfish` 本地与 wiki 为低地/高山湖泊；NiaMeowDB 与 PetitPlanetKit 粗归为「内陆河流」。wiki 的 Taffeh Zone T31 页面、showgamer、petitplanet.life、oslink、gamingonphone 均支持湖泊值，保留本地值。
3. **59 条体型来源冲突**：wiki（及本地）与 NiaMeowDB、PetitPlanetKit 的数值不同；其中 46 条为 MeowDB 与 Kit 彼此一致、反对 wiki，另 13 条为三方数值互不相同（另有 5 条仅 Kit 不同、MeowDB 与 wiki 一致，未列入下表）。抽查 `empress_butterfly` 等条目时，petitplanetwiki.gg（5.4–9cm）、Gamerch（5.40–9.00cm）支持 wiki；`deep_sea_coral_crab` 的 petitplanetwiki.gg 支持 wiki（5.2–9.2）而 GameWith 支持 7–9.2，未能定论。故未批量改动，清单如下：

| 物种 | wiki/本地值 (cm) | NiaMeowDB | PetitPlanetKit |
| :--- | :--- | :--- | :--- |
| 深海珊瑚蟹（deep_sea_coral_crab） | 5.2–9.2 | 7.00-9.20 | 7–9.2cm |
| 招潮蟹（fiddler_crab） | 5.2–9.2 | 5-9 | 7–9.2cm |
| 椰子螺（melo_melo） | 14–28 | 17.50-28.00 | 17.5–28cm |
| 汉堡贝（thorny_oyster） | 4–8 | 5-8 | 5–8cm |
| 火焰海胆（fire_urchin） | 10–17 | 11.50-17.00 | 11.5–17cm |
| 红斑新岩瓷蟹（red_spotted_porcelain_crab） | 5.2–9.2 | 7.00-9.20 | 7–9.2cm |
| 肥胖秃头蟹（round_bald_crab） | 5.2–9.2 | 7.00-9.20 | 7–9.2cm |
| 光明女神闪蝶（helena_morpho） | 5.4–9 | 5-9 | 10.8–18cm |
| 黑紫蛱蝶（empress_butterfly） | 5.4–9 | 10.80-18.00 | 10.8–18cm |
| 猫头鹰环蝶（owl_butterfly） | 5.4–9 | 5-9 | 10.8–18cm |
| 嘉翠蛱蝶（jade_baron） | 5.4–9 | 5-9 | 10.8–18cm |
| 电蛱蝶（constable_butterfly） | 3.75–6.3 | 3-6 | 5–8.4cm |
| 机械虾（hingebeak_shrimp） | 2.8–5 | 3.40-5.00 | 3.4–5cm |
| 红石蟹（sally_lightfoot_crab） | 5.2–9.2 | 7.00-9.20 | 7–9.2cm |
| 天使红虾（angel_red_shrimp） | 6.8–12 | 7-12 | 7–12cm |
| 水晶蟹（crystal_crab） | 9–18 | 10.50-18.00 | 10.5–18cm |
| 皇金鲍（green_abalone） | 4–8 | 5-8 | 5–8cm |
| 心鸟蛤（heart_cockle） | 4–8 | 5-8 | 5–8cm |
| 红纹寄居蟹（striped_hermit_crab） | 5.4–9 | 6.60-9.00 | 6.6–9cm |
| 美人虾（banded_coral_shrimp） | 2.8–5 | 3.40-5.00 | 3.4–5cm |
| 普通黄道蟹（brown_crab） | 9–18 | 10.50-18.00 | 10.5–18cm |
| 秀丽硬壳寄居蟹（electric_blue_hermit_crab） | 5.4–9 | 6.60-9.00 | 6.6–9cm |
| 扁趾寄居蟹（flat_clawed_hermit_crab） | 5.4–9 | 5-9 | 6.6–9cm |
| 裸掌盾牌蟹（flat_rock_crab） | 5.2–9.2 | 7.00-9.20 | 7–9.2cm |
| 海葵岩虾（magnificent_anemone_shrimp） | 2.8–5 | 2-5 | 3.4–5cm |
| 豆形拳蟹（pea_pebble_crab） | 5.2–9.2 | 5-9 | 7–9.2cm |
| 红星梭子蟹（three_spot_swimming_crab） | 9–18 | 10.50-18.00 | 10.5–18cm |
| 拟海螯虾（deep_sea_clawed_lobster） | 6.8–12 | 7-12 | 7–12cm |
| 医生虾（skunk_cleaner_shrimp） | 2.8–5 | 2-5 | 3.4–5cm |
| 草莓蟹（strawberry_crab） | 5.2–9.2 | 7.00-9.20 | 7–9.2cm |
| 清白招潮蟹（milky_fiddler_crab） | 5.2–9.2 | 7.00-9.20 | 7–9.2cm |
| 蓝礼服海胆（tuxedo_sea_urchin） | 10–17 | 11.50-17.00 | 11.5–17cm |
| 糖果条纹虾（candy_striped_shrimp） | 2.8–5 | 3.40-5.00 | 3.4–5cm |
| 蜜蜂虾（striped_bumblebee_shrimp） | 2.8–5 | 2-5 | 3.4–5cm |
| 红裙伪珍蛱蝶（red_false_acraea） | 5.4–9 | 10.80-18.00 | 10.8–18cm |
| 熊蜂（bumblebee） | 1.8–2.6 | 1.60-2.40 | 1.6–2.4cm |
| 细黄胡蜂（yellow_headed_yellowjacket） | 1.8–2.6 | 1.60-2.40 | 1.6–2.4cm |
| 蛛蜂（spider_wasp） | 1.8–2.6 | 1.60-2.40 | 1.6–2.4cm |
| 蜜蜂（honey_bee） | 1.8–2.6 | 1-2 | 1.6–2.4cm |
| 青带凤蝶（common_bluebottle） | 5.4–9 | 10.80-18.00 | 10.8–18cm |
| 虎纹剑尾凤蝶（five_bar_swordtail） | 5.4–9 | 5-9 | 10.8–18cm |
| 梭子蟹（flower_crab） | 9–18 | 10.50-18.00 | 10.5–18cm |
| 正直爱洁蟹（red_egg_crab） | 9–18 | 10.50-18.00 | 10.5–18cm |
| 丑招潮蟹（calling_fiddler_crab） | 5.2–9.2 | 7.00-9.20 | 7–9.2cm |
| 寄居蟹（hermit_crab） | 5.4–9 | 6.60-9.00 | 6.6–9cm |
| 疙瘩拳蟹（tuberculate_pebble_crab） | 5.2–9.2 | 5-9 | 7–9.2cm |
| 白对虾（whiteleg_shrimp） | 6.8–12 | 7-12 | 7–12cm |
| 盘鲍（disk_abalone） | 4–8 | 5-8 | 5–8cm |
| 海胆（sea_urchin） | 10–17 | 11.50-17.00 | 11.5–17cm |
| 海燕海星（cushion_star） | 6–12 | 7.20-12.00 | 7.2–12cm |
| 胜利黎明蟹（moon_crab） | 5.2–9.2 | 7.00-9.20 | 7–9.2cm |
| 虎纹对虾（tiger_prawn） | 6.8–12 | 7-12 | 7–12cm |
| 斑蘑海胆（stained_collector_urchin） | 10–17 | 11.50-17.00 | 11.5–17cm |
| 青蟹（black_crab） | 9–18 | 10.50-18.00 | 10.5–18cm |
| 升天剑凤蝶（sixbar_swordtail） | 5.4–9 | 10.80-18.00 | 10.8–18cm |
| 海角蜜蜂（cape_honey_bee） | 1.8–2.6 | 1.60-2.40 | 1.6–2.4cm |
| 茴香凤蝶（common_yellow_swallowtail） | 5.4–9 | 10.80-18.00 | 10.8–18cm |
| 青鱼（black_carp） | 32–72 | 36-72 | 36–72cm |
| 虎头蜂（giant_hornet） | 4–6 | 4.00-5.20 | 4–5.2cm |

（共 59 条。）

4. **16 条赶海生物细分类型**：wiki `type` 为空，本地保留通用「潮间带生物」；NiaMeowDB 可给出 Lobster/Crab/Shrimp/Shells 细类，但为避免引入单一来源推测，本次未改：`ornate_rock_lobster`、`fiddler_crab`、`painted_lobster`、`pronghorn_spiny_lobster`、`red_spotted_porcelain_crab`、`zebra_mantis_shrimp`、`ribbed_cockle`、`peacock_mantis_shrimp`、`hingebeak_shrimp`、`angel_red_shrimp`、`purple_scallop`、`candy_striped_shrimp`、`pink_spiny_lobster`、`scalloped_spiny_lobster`、`mantis_shrimp`、`black_crab`。
5. **未做真机/游戏内实测**：本次全部基于公开社区图鉴的交叉比对，不能替代游戏内「万象图鉴」实测；建议上线前按本报告「待实机确认」清单抽查。

## 六、附：文件与验证记录

- 修改文件：`utils/seedData.js`（仅修正 89 个物种条目 + 更新文件头来源说明）。
- `node --check utils/seedData.js` 通过；`node --check pages/index/index.js` 通过。
- 加载 `DEFAULT_CREATURES`：317 条；星球计数：全地区 152、禾夏 59、塔法 58、沐雪 48；赶海类 `typeZh=昆虫` 为 0。
- 示例：巨骨舌鱼 `arapaima` → `planets=["taffeh"]`、最高价 199、体型 100–190、淡水鱼；提示「使用钓竿在内陆河道垂钓，塔法星系(T31)特有；冬季、春季限定……」。


## 七、后续更新（2026-12-17 文案统一与正式版数据校准）

1. **正式版游戏数据补充核对**：从 `jesongit/planet_wiki` 的 `public/data/creatures.json`（正式版游戏文件提取，含 `habitat` / `codexHabitat.zh` / `codexSizeRange`）再次核对 317 条。

2. **棲息地中文表述统一为正式版用词**（`utils/seedData.js` `HABITATS`）：

   | 旧显示 | 新显示（正式版） |
   | :--- | :--- |
   | 海滩潮间带 | 潮间带 |
   | 海岸水域 | 海域 |
   | 空中飞行 | 空中 |
   | 花丛周边 | 花丛 |
   | 树干表面 | 树木 |
   | 内陆河道 | 内陆河流 |
   | 草坪地面 | 草地 |
   | 悬崖岩壁旁 | 崖壁 |
   | 瀑布下游 | 瀑布区域 |
   | 低地湖泊 | 平原湖泊 |
   | 矿石周边 | 矿石附近 |
   | 灌木丛周边 | 灌木丛 |
   | 农田作物旁 | 作物附近 |
   | 高山湖泊 | 高山湖泊（不变） |

3. **8 条栖息地数值按正式版修正**：
   - `orchid_mantis` 兰花螳螂：花丛 → **灌木丛**（正式版 `codexHabitat.zh=灌木丛附近`，`configKey=CHabitat_Habitat_Bushland`）
   - `ropefish` 草绳恐龙鱼、`giant_snakehead` 小盾鳢、`blue_neon_cichlid` 蓝翼蓝珍珠、`golden_wonder_killifish` 黄金鳉、`speckled_peacock_bass` 帝王三间鱼、`calico_koi` 三色锦鲤、`blackfin_pearlfish` 黑珍珠鱂：低地/高山湖泊 → **内陆河流**（正式版 `codexHabitat.zh=河流`，`configKey=CHabitat_Habitat_InlandRiver`）
   - 这解决了第五节第 1、2 项的未决冲突。修正后 317 条栖息地分布与正式版一致：潮间带 82、海域 67、内陆河流 57、空中 34、树木 19、草地 14、花丛 11、高山湖泊 10、平原湖泊 7、灌木丛 5、矿石附近 5、瀑布区域 4、作物附近 1、崖壁 1。

4. **App 其他中文表述统一**：
   - 天气：全天气 → 任意天气；仅降雪 → 雪天；仅降雨 → 雨天
   - 时间：白昼 → 白天；夜间 → 夜晚
   - 季节：全季节 → 全年；冬·春 → 冬季、春季（单季为冬季/春季/夏季/秋季）
   - 品质徽章：Common / Rare / Stellar → 普通 / 稀有 / 星耀
   - 工具：海滩赶海 → 赶海
   - 货币：金币 → 碎钱（卡片售价、速报价格、反馈模板）
   - 推荐语：万象馆 → 万象展台
   - 鱼类细分：淡水鱼 / 海水鱼 / 珊瑚鱼 → 河鱼 / 海鱼（河鱼 72、海鱼 67，与正式版 `cat` 一致）
   - 星球标签：通用星球 → 全地区

5. **仍待处理**：正式版 `codexSizeRange` 与本地体型字段共有 64 条差异（包含第五节第 3 项列出的 59 条，以及另外 5 条 MeowDB 与 wiki 一致、但 PetitPlanetKit/正式版不同的条目）。本次只统一表述与栖息地，未改体型数值，后续可按正式版 `codexSizeRange` 逐条校准。
