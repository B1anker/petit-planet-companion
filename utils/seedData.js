// 《星布谷地》(Petit Planet) v1.0 公测实测生物图鉴与农田机制数据包
// 数据来源：Petit Planet Wiki / Gameta / NiaMeowDB v1.0 实测核验
// 包含 317 种生物（官方简中名 + 星球/星域归属 + 真实品质 + 细分类别图标）、17 种农作物、露卡树 30-90 格农田上限
// 个人主体免服务器纯本地数据包

const DEFAULT_CREATURES = [
  {
    "id": "ornate_rock_lobster",
    "nameZh": "锦绣龙虾",
    "nameEn": "Ornate Rock Lobster",
    "icon": "🦞",
    "category": "sea",
    "typeZh": "潮间带生物",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "31 – 62",
    "price": 360,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "neptune_lobster",
    "nameZh": "海神后海螯虾",
    "nameEn": "Neptune Lobster",
    "icon": "🦞",
    "category": "sea",
    "typeZh": "螯虾",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "14.4 – 21.6",
    "price": 342,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "deep_sea_coral_crab",
    "nameZh": "深海珊瑚蟹",
    "nameEn": "Deep-Sea Coral Crab",
    "icon": "🦀",
    "category": "sea",
    "typeZh": "蟹类",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "5.2 – 9.2",
    "price": 325,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，仅夜间活跃，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "argus_spiny_lobster",
    "nameZh": "眼斑龙虾",
    "nameEn": "Argus Spiny Lobster",
    "icon": "🦞",
    "category": "sea",
    "typeZh": "昆虫",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter",
      "spring"
    ],
    "weather": "all",
    "size": "31 – 62",
    "price": 296,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，冬季、春季限定，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "multicolored_spiny_oyster",
    "nameZh": "蓝巨海菊蛤",
    "nameEn": "Multicolored Spiny Oyster",
    "icon": "🦪",
    "category": "sea",
    "typeZh": "贝类",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "20 – 35",
    "price": 292,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，春季、夏季限定，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "fiddler_crab",
    "nameZh": "招潮蟹",
    "nameEn": "Fiddler Crab",
    "icon": "🦀",
    "category": "sea",
    "typeZh": "潮间带生物",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 6,
    "endHour": 18,
    "timeSlot": "day",
    "seasons": [
      "all"
    ],
    "weather": "rain",
    "size": "5.2 – 9.2",
    "price": 291,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，仅降雨天出现（露卡树 Lv.5 解锁天气）；仅白昼活跃，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "giant_isopod",
    "nameZh": "大王具足虫",
    "nameEn": "Giant Isopod",
    "icon": "🦐",
    "category": "sea",
    "typeZh": "深海等足类",
    "tier": "Stellar",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "28.8 – 45.6",
    "price": 289,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，沐雪星域(H84)特有，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "bluefin_tuna",
    "nameZh": "黑鲔",
    "nameEn": "Bluefin Tuna",
    "icon": "🦈",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Stellar",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "100 – 190",
    "price": 286,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，沐雪星域(H84)特有，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "taimen",
    "nameZh": "哲罗鲑",
    "nameEn": "Taimen",
    "icon": "🦈",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "100 – 190",
    "price": 286,
    "habitat": "高山湖泊",
    "tip": "使用钓竿在高山湖泊垂钓，春季、夏季限定，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "melo_melo",
    "nameZh": "椰子螺",
    "nameEn": "Melo Melo",
    "icon": "🐚",
    "category": "sea",
    "typeZh": "蜗牛",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter"
    ],
    "weather": "all",
    "size": "14 – 28",
    "price": 286,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，冬季限定，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "painted_lobster",
    "nameZh": "杂色龙虾",
    "nameEn": "Painted Lobster",
    "icon": "🦞",
    "category": "sea",
    "typeZh": "潮间带生物",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "spring"
    ],
    "weather": "all",
    "size": "31 – 62",
    "price": 286,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，春季限定，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "red_spiny_lobster",
    "nameZh": "断沟龙虾",
    "nameEn": "Red Spiny Lobster",
    "icon": "🦞",
    "category": "sea",
    "typeZh": "昆虫",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter",
      "spring"
    ],
    "weather": "all",
    "size": "31 – 62",
    "price": 286,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，冬季、春季限定，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "skeleton_panda_sea_squirt",
    "nameZh": "骷髅熊猫海鞘",
    "nameEn": "Skeleton Panda Sea Squirt",
    "icon": "🪸",
    "category": "sea",
    "typeZh": "昆虫",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "3 – 6",
    "price": 286,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，春季、夏季限定，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "spiny_blind_lobster",
    "nameZh": "密刺盲龙虾",
    "nameEn": "Spiny Blind Lobster",
    "icon": "🦞",
    "category": "sea",
    "typeZh": "螯虾",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "14.4 – 21.6",
    "price": 286,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "thorny_oyster",
    "nameZh": "汉堡贝",
    "nameEn": "Thorny Oyster",
    "icon": "🦪",
    "category": "sea",
    "typeZh": "贝类",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "4 – 8",
    "price": 286,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "rainbow_mantis_shrimp",
    "nameZh": "彩虹螳螂虾",
    "nameEn": "Rainbow Mantis Shrimp",
    "icon": "🦐",
    "category": "sea",
    "typeZh": "虾类",
    "tier": "Stellar",
    "planets": [
      "hexia"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "13 – 21",
    "price": 282,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，禾夏星系(H83)特有，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "fire_urchin",
    "nameZh": "火焰海胆",
    "nameEn": "Fire Urchin",
    "icon": "🪸",
    "category": "sea",
    "typeZh": "海胆",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 6,
    "endHour": 18,
    "timeSlot": "day",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "10 – 17",
    "price": 278,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，仅白昼活跃，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "pronghorn_spiny_lobster",
    "nameZh": "密毛龙虾",
    "nameEn": "Pronghorn Spiny Lobster",
    "icon": "🦞",
    "category": "sea",
    "typeZh": "潮间带生物",
    "tier": "Stellar",
    "planets": [
      "hexia"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "31 – 62",
    "price": 277,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，禾夏星系(H83)特有；仅夜间活跃，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "red_spotted_porcelain_crab",
    "nameZh": "红斑新岩瓷蟹",
    "nameEn": "Red Spotted Porcelain Crab",
    "icon": "🦀",
    "category": "sea",
    "typeZh": "潮间带生物",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "5.2 – 9.2",
    "price": 264,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "zebra_mantis_shrimp",
    "nameZh": "斑马螳螂虾",
    "nameEn": "Zebra Mantis Shrimp",
    "icon": "🦐",
    "category": "sea",
    "typeZh": "潮间带生物",
    "tier": "Stellar",
    "planets": [
      "taffeh"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "13 – 21",
    "price": 264,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，塔法星系(T31)特有，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "stinky_giant_mountain_ant",
    "nameZh": "臭巨山蚁",
    "nameEn": "Stinky Giant Mountain Ant",
    "icon": "🐜",
    "category": "bug",
    "typeZh": "昆虫",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter",
      "spring"
    ],
    "weather": "all",
    "size": "2 – 3.6",
    "price": 259,
    "habitat": "空中飞行",
    "tip": "使用捕虫网在空中飞行捕捉，冬季、春季限定，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "round_bald_crab",
    "nameZh": "肥胖秃头蟹",
    "nameEn": "Round Bald Crab",
    "icon": "🦀",
    "category": "sea",
    "typeZh": "蟹类",
    "tier": "Stellar",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "5.2 – 9.2",
    "price": 257,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，沐雪星域(H84)特有，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "blackspot_tuskfish",
    "nameZh": "青衣鱼",
    "nameEn": "Blackspot Tuskfish",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "36 – 72",
    "price": 256,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "green_rock_lobster",
    "nameZh": "绿岩龙虾",
    "nameEn": "Green Rock Lobster",
    "icon": "🦞",
    "category": "sea",
    "typeZh": "昆虫",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter"
    ],
    "weather": "all",
    "size": "31 – 62",
    "price": 256,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，冬季限定，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "orchid_mantis",
    "nameZh": "兰花螳螂",
    "nameEn": "Orchid Mantis",
    "icon": "🦗",
    "category": "bug",
    "typeZh": "螳螂",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "3.2 – 4.8",
    "price": 252,
    "habitat": "花丛周边",
    "tip": "使用捕虫网在花丛周边捕捉，春季、夏季限定，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "rosalia_longhorn_beetle",
    "nameZh": "姬蓝星天牛",
    "nameEn": "Rosalia Longhorn Beetle",
    "icon": "🪲",
    "category": "bug",
    "typeZh": "甲虫",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter"
    ],
    "weather": "snow",
    "size": "2.7 – 3.6",
    "price": 252,
    "habitat": "树干表面",
    "tip": "使用捕虫网在树干表面捕捉，仅降雪天出现（露卡树 Lv.5 解锁天气）；冬季限定，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "ribbed_cockle",
    "nameZh": "女神鸟尾蛤",
    "nameEn": "Ribbed Cockle",
    "icon": "🦪",
    "category": "sea",
    "typeZh": "潮间带生物",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "12 – 24",
    "price": 252,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，仅夜间活跃；春季、夏季限定，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "sheepshead_wrasse",
    "nameZh": "金黄突额隆头鱼",
    "nameEn": "Sheepshead Wrasse",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Stellar",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "110 – 209",
    "price": 250,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，沐雪星域(H84)特有，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "blackspotted_pike",
    "nameZh": "黑斑狗鱼",
    "nameEn": "Blackspotted Pike",
    "icon": "🦈",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Stellar",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "100 – 190",
    "price": 248,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓，沐雪星域(H84)特有，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "sand_striker",
    "nameZh": "博比特虫",
    "nameEn": "Sand Striker",
    "icon": "🪸",
    "category": "sea",
    "typeZh": "昆虫",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "60 – 80",
    "price": 248,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，仅夜间活跃；春季、夏季限定，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "peppermint_angelfish",
    "nameZh": "红薄荷神仙鱼",
    "nameEn": "Peppermint Angelfish",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 6,
    "endHour": 18,
    "timeSlot": "day",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "6 – 10",
    "price": 247,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，仅白昼活跃；春季、夏季限定，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "round_ribbontail_ray",
    "nameZh": "黑斑条尾魟",
    "nameEn": "Round Ribbontail Ray",
    "icon": "🦈",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Stellar",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "75 – 150",
    "price": 247,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，沐雪星域(H84)特有，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "moonfish",
    "nameZh": "月亮鱼",
    "nameEn": "Moonfish",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "110 – 209",
    "price": 246,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，仅夜间活跃，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "ornate_angelfish",
    "nameZh": "美丽月蝶鱼",
    "nameEn": "Ornate Angelfish",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 6,
    "endHour": 18,
    "timeSlot": "day",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "8 – 16",
    "price": 246,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，仅白昼活跃，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "helena_morpho",
    "nameZh": "光明女神闪蝶",
    "nameEn": "Helena Morpho",
    "icon": "🦋",
    "category": "bug",
    "typeZh": "蝴蝶",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "5.4 – 9",
    "price": 240,
    "habitat": "空中飞行",
    "tip": "使用捕虫网在空中飞行捕捉，春季、夏季限定，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "giant_bluefin_tuna",
    "nameZh": "蓝鳍金枪鱼",
    "nameEn": "Giant Bluefin Tuna",
    "icon": "🦈",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Stellar",
    "planets": [
      "hexia"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "100 – 190",
    "price": 240,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，禾夏星系(H83)特有；仅夜间活跃，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "guava_skipper",
    "nameZh": "红星蓝弄蝶",
    "nameEn": "Guava Skipper",
    "icon": "🦋",
    "category": "bug",
    "typeZh": "昆虫",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter"
    ],
    "weather": "all",
    "size": "4.6 – 7.6",
    "price": 239,
    "habitat": "草坪地面",
    "tip": "使用捕虫网在草坪地面捕捉，冬季限定，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "seagrass_wrasse",
    "nameZh": "海草龙鱼",
    "nameEn": "Seagrass Wrasse",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "winter",
      "spring"
    ],
    "weather": "all",
    "size": "3 – 5",
    "price": 239,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，仅夜间活跃；冬季、春季限定，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "orange_blotched_pacu",
    "nameZh": "暴君银板",
    "nameEn": "Orange-Blotched Pacu",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Stellar",
    "planets": [
      "taffeh"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "60 – 120",
    "price": 238,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓，塔法星系(T31)特有，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "leopard_gecko",
    "nameZh": "豹纹守宫",
    "nameEn": "Leopard Gecko",
    "icon": "🦎",
    "category": "bug",
    "typeZh": "守宫",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "15 – 25",
    "price": 237,
    "habitat": "草坪地面",
    "tip": "使用捕虫网在草坪地面捕捉，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "aurora_swallowtail",
    "nameZh": "曙凤蝶",
    "nameEn": "Aurora Swallowtail",
    "icon": "🦋",
    "category": "bug",
    "typeZh": "蝴蝶",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "4.6 – 7.6",
    "price": 234,
    "habitat": "空中飞行",
    "tip": "使用捕虫网在空中飞行捕捉，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "blizzard_leopard_gecko",
    "nameZh": "暴风雪豹纹守宫",
    "nameEn": "Blizzard Leopard Gecko",
    "icon": "🦎",
    "category": "bug",
    "typeZh": "昆虫",
    "tier": "Stellar",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "15 – 25",
    "price": 234,
    "habitat": "悬崖岩壁旁",
    "tip": "使用捕虫网在悬崖岩壁旁捕捉，沐雪星域(H84)特有，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "empress_butterfly",
    "nameZh": "黑紫蛱蝶",
    "nameEn": "Empress Butterfly",
    "icon": "🦋",
    "category": "bug",
    "typeZh": "花园昆虫",
    "tier": "Stellar",
    "planets": [
      "hexia"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "5.4 – 9",
    "price": 234,
    "habitat": "空中飞行",
    "tip": "使用捕虫网在空中飞行捕捉，禾夏星系(H83)特有，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "great_purple_hairstreak",
    "nameZh": "宝绿灰蝶",
    "nameEn": "Great Purple Hairstreak",
    "icon": "🪲",
    "category": "bug",
    "typeZh": "昆虫",
    "tier": "Stellar",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "4.6 – 7.6",
    "price": 234,
    "habitat": "空中飞行",
    "tip": "使用捕虫网在空中飞行捕捉，沐雪星域(H84)特有，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "metallic_comb_clawed_beetle",
    "nameZh": "亮朽木甲",
    "nameEn": "Metallic Comb-Clawed Beetle",
    "icon": "🪲",
    "category": "bug",
    "typeZh": "甲虫",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter"
    ],
    "weather": "all",
    "size": "2 – 3.4",
    "price": 234,
    "habitat": "草坪地面",
    "tip": "使用捕虫网在草坪地面捕捉，冬季限定，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "fairy_basslet",
    "nameZh": "香拟花鮨",
    "nameEn": "Fairy Basslet",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Stellar",
    "planets": [
      "hexia"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "3 – 5",
    "price": 234,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，禾夏星系(H83)特有，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "golden_rainbow_trout",
    "nameZh": "金鳟",
    "nameEn": "Golden Rainbow Trout",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "36 – 72",
    "price": 234,
    "habitat": "高山湖泊",
    "tip": "使用钓竿在高山湖泊垂钓，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "obscure_snakehead",
    "nameZh": "暗雷龙",
    "nameEn": "Obscure Snakehead",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "30 – 60",
    "price": 234,
    "habitat": "高山湖泊",
    "tip": "使用钓竿在高山湖泊垂钓，春季、夏季限定，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "redmoon_snakehead",
    "nameZh": "红月雷龙",
    "nameEn": "Redmoon Snakehead",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "30 – 60",
    "price": 234,
    "habitat": "瀑布下游",
    "tip": "使用钓竿在瀑布下游垂钓，仅夜间活跃，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "whiptail_stingray",
    "nameZh": "鞭尾魟",
    "nameEn": "Whiptail Stingray",
    "icon": "🦈",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Stellar",
    "planets": [
      "taffeh"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "75 – 150",
    "price": 234,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，塔法星系(T31)特有，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "yellowfin_tuna",
    "nameZh": "黄鳍金枪鱼",
    "nameEn": "Yellowfin Tuna",
    "icon": "🦈",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Stellar",
    "planets": [
      "taffeh"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "60 – 120",
    "price": 234,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，塔法星系(T31)特有，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "forest_caterpillar_hunter",
    "nameZh": "疆星步甲",
    "nameEn": "Forest Caterpillar Hunter",
    "icon": "🪲",
    "category": "bug",
    "typeZh": "步甲",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "2 – 3.4",
    "price": 231,
    "habitat": "草坪地面",
    "tip": "使用捕虫网在草坪地面捕捉，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "longtail_butterfly_ray",
    "nameZh": "花尾燕魟",
    "nameEn": "Longtail Butterfly Ray",
    "icon": "🦈",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "75 – 150",
    "price": 230,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "whitespotted_pike",
    "nameZh": "白斑狗鱼",
    "nameEn": "Whitespotted Pike",
    "icon": "🦈",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Stellar",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "100 – 190",
    "price": 226,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓，沐雪星域(H84)特有，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "giant_freshwater_stingray",
    "nameZh": "多鳞沙粒魟",
    "nameEn": "Giant Freshwater Stingray",
    "icon": "🦈",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Stellar",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "75 – 150",
    "price": 225,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓，沐雪星域(H84)特有，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "ropefish",
    "nameZh": "草绳恐龙鱼",
    "nameEn": "Ropefish",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Stellar",
    "planets": [
      "taffeh"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "20 – 40",
    "price": 225,
    "habitat": "低地湖泊",
    "tip": "使用钓竿在低地湖泊垂钓，塔法星系(T31)特有；仅夜间活跃，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "purple_reef_lobster",
    "nameZh": "紫礁螯虾",
    "nameEn": "Purple Reef Lobster",
    "icon": "🦞",
    "category": "sea",
    "typeZh": "昆虫",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter"
    ],
    "weather": "all",
    "size": "14.4 – 21.6",
    "price": 225,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，冬季限定，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "peacock_mantis_shrimp",
    "nameZh": "雀尾螳螂虾",
    "nameEn": "Peacock Mantis Shrimp",
    "icon": "🦐",
    "category": "sea",
    "typeZh": "潮间带生物",
    "tier": "Stellar",
    "planets": [
      "taffeh"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "13 – 21",
    "price": 222,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，塔法星系(T31)特有；仅夜间活跃，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "river_trout",
    "nameZh": "亚东鲑",
    "nameEn": "River Trout",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "36 – 72",
    "price": 221,
    "habitat": "瀑布下游",
    "tip": "使用钓竿在瀑布下游垂钓，春季、夏季限定，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "savagei_stag_beetle",
    "nameZh": "萨维奇锯锹",
    "nameEn": "Savagei Stag Beetle",
    "icon": "🪲",
    "category": "bug",
    "typeZh": "甲虫",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "6.3 – 10.5",
    "price": 220,
    "habitat": "空中飞行",
    "tip": "使用捕虫网在空中飞行捕捉，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "rainbow_parrotfish",
    "nameZh": "虹彩鹦嘴鱼",
    "nameEn": "Rainbow Parrotfish",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "珊瑚鱼",
    "tier": "Stellar",
    "planets": [
      "taffeh"
    ],
    "startHour": 6,
    "endHour": 18,
    "timeSlot": "day",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "36 – 72",
    "price": 218,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，塔法星系(T31)特有；仅白昼活跃，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "giant_snakehead",
    "nameZh": "小盾鳢",
    "nameEn": "Giant Snakehead",
    "icon": "🦈",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Stellar",
    "planets": [
      "hexia"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "100 – 190",
    "price": 217,
    "habitat": "低地湖泊",
    "tip": "使用钓竿在低地湖泊垂钓，禾夏星系(H83)特有，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "peacock_flounder",
    "nameZh": "孔雀鲆",
    "nameEn": "Peacock Flounder",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Stellar",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "30 – 60",
    "price": 216,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，沐雪星域(H84)特有，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "owl_butterfly",
    "nameZh": "猫头鹰环蝶",
    "nameEn": "Owl Butterfly",
    "icon": "🦋",
    "category": "bug",
    "typeZh": "蝴蝶",
    "tier": "Stellar",
    "planets": [
      "taffeh"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "5.4 – 9",
    "price": 213,
    "habitat": "空中飞行",
    "tip": "使用捕虫网在空中飞行捕捉，塔法星系(T31)特有；仅夜间活跃，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "black_saddled_coral_grouper",
    "nameZh": "皇帝星斑",
    "nameEn": "Black-Saddled Coral Grouper",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "8 – 16",
    "price": 211,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，春季、夏季限定，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "royal_tetra",
    "nameZh": "电光毒药灯",
    "nameEn": "Royal Tetra",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Stellar",
    "planets": [
      "taffeh"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "1.5 – 2.5",
    "price": 209,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓，塔法星系(T31)特有，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "dwarf_snakehead",
    "nameZh": "彩虹雷龙",
    "nameEn": "Dwarf Snakehead",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Stellar",
    "planets": [
      "hexia"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "30 – 60",
    "price": 208,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓，禾夏星系(H83)特有，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "hummingbird_hawkmoth",
    "nameZh": "蜂鸟鹰蛾",
    "nameEn": "Hummingbird Hawkmoth",
    "icon": "🪲",
    "category": "bug",
    "typeZh": "昆虫",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 6,
    "endHour": 18,
    "timeSlot": "day",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "10.2 – 18",
    "price": 207,
    "habitat": "空中飞行",
    "tip": "使用捕虫网在空中飞行捕捉，仅白昼活跃，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "candy_red_pill_millipede",
    "nameZh": "红翡翠球马陆",
    "nameEn": "Candy Red Pill Millipede",
    "icon": "🐛",
    "category": "bug",
    "typeZh": "鼠妇/马陆",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter",
      "spring"
    ],
    "weather": "all",
    "size": "4 – 6.8",
    "price": 204,
    "habitat": "矿石周边",
    "tip": "使用捕虫网在矿石周边捕捉，冬季、春季限定，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "bluecheek_butterflyfish",
    "nameZh": "黄金蝶鱼",
    "nameEn": "Bluecheek Butterflyfish",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "20 – 40",
    "price": 203,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，春季、夏季限定，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "moon_moth",
    "nameZh": "长尾大蚕蛾",
    "nameEn": "Moon Moth",
    "icon": "🦋",
    "category": "bug",
    "typeZh": "洞穴昆虫",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "10.2 – 18",
    "price": 199,
    "habitat": "树干表面",
    "tip": "使用捕虫网在树干表面捕捉，仅夜间活跃；春季、夏季限定，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "alligator_gar",
    "nameZh": "鳄雀鳝",
    "nameEn": "Alligator Gar",
    "icon": "🦈",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter"
    ],
    "weather": "all",
    "size": "100 – 190",
    "price": 198,
    "habitat": "高山湖泊",
    "tip": "使用钓竿在高山湖泊垂钓，冬季限定，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "silver_arowana",
    "nameZh": "银龙鱼",
    "nameEn": "Silver Arowana",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Stellar",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "100 – 190",
    "price": 198,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓，沐雪星域(H84)特有，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "veil_hook_moth",
    "nameZh": "纱钩蛾",
    "nameEn": "Veil Hook Moth",
    "icon": "🦋",
    "category": "bug",
    "typeZh": "蛾类",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "10.2 – 18",
    "price": 190,
    "habitat": "树干表面",
    "tip": "使用捕虫网在树干表面捕捉，仅夜间活跃，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "river_tonguesole",
    "nameZh": "费氏舌鳎",
    "nameEn": "River Tonguesole",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Stellar",
    "planets": [
      "hexia"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "16 – 32",
    "price": 190,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓，禾夏星系(H83)特有；仅夜间活跃，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "blue_neon_cichlid",
    "nameZh": "蓝翼蓝珍珠",
    "nameEn": "Blue Neon Cichlid",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Stellar",
    "planets": [
      "taffeh"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "3 – 5",
    "price": 183,
    "habitat": "高山湖泊",
    "tip": "使用钓竿在高山湖泊垂钓，塔法星系(T31)特有，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "jade_baron",
    "nameZh": "嘉翠蛱蝶",
    "nameEn": "Jade Baron",
    "icon": "🦋",
    "category": "bug",
    "typeZh": "蝴蝶",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 6,
    "endHour": 18,
    "timeSlot": "day",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "5.4 – 9",
    "price": 173,
    "habitat": "空中飞行",
    "tip": "使用捕虫网在空中飞行捕捉，仅白昼活跃；春季、夏季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "sockeye_salmon",
    "nameZh": "红鲑",
    "nameEn": "Sockeye Salmon",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 6,
    "endHour": 18,
    "timeSlot": "day",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "36 – 72",
    "price": 169,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓，仅白昼活跃。",
    "verified": "v1_wiki"
  },
  {
    "id": "arapaima",
    "nameZh": "巨骨舌鱼",
    "nameEn": "Arapaima",
    "icon": "🦈",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter",
      "spring"
    ],
    "weather": "all",
    "size": "100 – 190",
    "price": 168,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓，冬季、春季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "constable_butterfly",
    "nameZh": "电蛱蝶",
    "nameEn": "Constable Butterfly",
    "icon": "🦋",
    "category": "bug",
    "typeZh": "蝴蝶",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "3.75 – 6.3",
    "price": 159,
    "habitat": "空中飞行",
    "tip": "使用捕虫网在空中飞行捕捉，春季、夏季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "leopard_whipray",
    "nameZh": "豹纹魟",
    "nameEn": "Leopard Whipray",
    "icon": "🦈",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Stellar",
    "planets": [
      "hexia"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "75 – 150",
    "price": 159,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，禾夏星系(H83)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "hingebeak_shrimp",
    "nameZh": "机械虾",
    "nameEn": "Hingebeak Shrimp",
    "icon": "🦐",
    "category": "sea",
    "typeZh": "潮间带生物",
    "tier": "Rare",
    "planets": [
      "taffeh"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "2.8 – 5",
    "price": 91,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，塔法星系(T31)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "sally_lightfoot_crab",
    "nameZh": "红石蟹",
    "nameEn": "Sally Lightfoot Crab",
    "icon": "🦀",
    "category": "sea",
    "typeZh": "蟹类",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "5.2 – 9.2",
    "price": 90,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集。",
    "verified": "v1_wiki"
  },
  {
    "id": "angel_red_shrimp",
    "nameZh": "天使红虾",
    "nameEn": "Angel Red Shrimp",
    "icon": "🦐",
    "category": "sea",
    "typeZh": "潮间带生物",
    "tier": "Rare",
    "planets": [
      "taffeh"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "6.8 – 12",
    "price": 88,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，塔法星系(T31)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "crystal_crab",
    "nameZh": "水晶蟹",
    "nameEn": "Crystal Crab",
    "icon": "🦀",
    "category": "sea",
    "typeZh": "昆虫",
    "tier": "Rare",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "9 – 18",
    "price": 88,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，沐雪星域(H84)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "green_abalone",
    "nameZh": "皇金鲍",
    "nameEn": "Green Abalone",
    "icon": "🦪",
    "category": "sea",
    "typeZh": "昆虫",
    "tier": "Rare",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "4 – 8",
    "price": 88,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，沐雪星域(H84)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "keeltail_mantis_shrimp",
    "nameZh": "脊尾齿指虾蛄",
    "nameEn": "Keeltail Mantis Shrimp",
    "icon": "🦐",
    "category": "sea",
    "typeZh": "虾类",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "winter"
    ],
    "weather": "snow",
    "size": "13 – 21",
    "price": 84,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，仅降雪天出现（露卡树 Lv.5 解锁天气）；仅夜间活跃；冬季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "royal_cloak_scallop",
    "nameZh": "油画海扇蛤",
    "nameEn": "Royal Cloak Scallop",
    "icon": "🦪",
    "category": "sea",
    "typeZh": "贝类",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter",
      "spring"
    ],
    "weather": "all",
    "size": "12 – 24",
    "price": 84,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，冬季、春季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "heart_cockle",
    "nameZh": "心鸟蛤",
    "nameEn": "Heart Cockle",
    "icon": "🦪",
    "category": "sea",
    "typeZh": "贝类",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "4 – 8",
    "price": 83,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集。",
    "verified": "v1_wiki"
  },
  {
    "id": "striped_hermit_crab",
    "nameZh": "红纹寄居蟹",
    "nameEn": "Striped Hermit Crab",
    "icon": "🐚",
    "category": "sea",
    "typeZh": "寄居蟹",
    "tier": "Rare",
    "planets": [
      "hexia"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "5.4 – 9",
    "price": 79,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，禾夏星系(H83)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "banded_coral_shrimp",
    "nameZh": "美人虾",
    "nameEn": "Banded Coral Shrimp",
    "icon": "🦐",
    "category": "sea",
    "typeZh": "虾类",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "2.8 – 5",
    "price": 78,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集。",
    "verified": "v1_wiki"
  },
  {
    "id": "blue_lobster",
    "nameZh": "蓝龙虾",
    "nameEn": "Blue Lobster",
    "icon": "🦞",
    "category": "sea",
    "typeZh": "螯虾",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "46 – 66",
    "price": 78,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，仅夜间活跃；春季、夏季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "brown_crab",
    "nameZh": "普通黄道蟹",
    "nameEn": "Brown Crab",
    "icon": "🦀",
    "category": "sea",
    "typeZh": "蟹类",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter"
    ],
    "weather": "all",
    "size": "9 – 18",
    "price": 78,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，冬季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "calico_box_crab",
    "nameZh": "花斑箱蟹",
    "nameEn": "Calico Box Crab",
    "icon": "🦀",
    "category": "sea",
    "typeZh": "蟹类",
    "tier": "Rare",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "9 – 18",
    "price": 78,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，沐雪星域(H84)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "electric_blue_hermit_crab",
    "nameZh": "秀丽硬壳寄居蟹",
    "nameEn": "Electric Blue Hermit Crab",
    "icon": "🐚",
    "category": "sea",
    "typeZh": "寄居蟹",
    "tier": "Rare",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "5.4 – 9",
    "price": 78,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，沐雪星域(H84)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "flat_clawed_hermit_crab",
    "nameZh": "扁趾寄居蟹",
    "nameEn": "Flat-Clawed Hermit Crab",
    "icon": "🐚",
    "category": "sea",
    "typeZh": "寄居蟹",
    "tier": "Rare",
    "planets": [
      "taffeh"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "5.4 – 9",
    "price": 78,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，塔法星系(T31)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "flat_rock_crab",
    "nameZh": "裸掌盾牌蟹",
    "nameEn": "Flat Rock Crab",
    "icon": "🦀",
    "category": "sea",
    "typeZh": "蟹类",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 6,
    "endHour": 18,
    "timeSlot": "day",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "5.2 – 9.2",
    "price": 78,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，仅白昼活跃。",
    "verified": "v1_wiki"
  },
  {
    "id": "golden_mantis_shrimp",
    "nameZh": "十三齿琴虾蛄",
    "nameEn": "Golden Mantis Shrimp",
    "icon": "🦐",
    "category": "sea",
    "typeZh": "昆虫",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 6,
    "endHour": 18,
    "timeSlot": "day",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "13 – 21",
    "price": 78,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，仅白昼活跃；春季、夏季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "green_sea_urchin",
    "nameZh": "绿海胆",
    "nameEn": "Green Sea Urchin",
    "icon": "🪸",
    "category": "sea",
    "typeZh": "海胆",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "spring"
    ],
    "weather": "all",
    "size": "10 – 17",
    "price": 78,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，仅夜间活跃；春季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "langoustine",
    "nameZh": "海螯虾",
    "nameEn": "Langoustine",
    "icon": "🦞",
    "category": "sea",
    "typeZh": "螯虾",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter"
    ],
    "weather": "all",
    "size": "14.4 – 21.6",
    "price": 78,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，冬季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "magnificent_anemone_shrimp",
    "nameZh": "海葵岩虾",
    "nameEn": "Magnificent Anemone Shrimp",
    "icon": "🦐",
    "category": "sea",
    "typeZh": "虾类",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 6,
    "endHour": 18,
    "timeSlot": "day",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "2.8 – 5",
    "price": 78,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，仅白昼活跃；春季、夏季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "morning_sun_star",
    "nameZh": "太阳海星",
    "nameEn": "Morning Sun Star",
    "icon": "⭐",
    "category": "sea",
    "typeZh": "海星",
    "tier": "Rare",
    "planets": [
      "hexia"
    ],
    "startHour": 6,
    "endHour": 18,
    "timeSlot": "day",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "20 – 40",
    "price": 78,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，禾夏星系(H83)特有；仅白昼活跃。",
    "verified": "v1_wiki"
  },
  {
    "id": "pea_pebble_crab",
    "nameZh": "豆形拳蟹",
    "nameEn": "Pea Pebble Crab",
    "icon": "🦀",
    "category": "sea",
    "typeZh": "蟹类",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "5.2 – 9.2",
    "price": 78,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，春季、夏季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "purple_scallop",
    "nameZh": "紫海扇蛤",
    "nameEn": "Purple Scallop",
    "icon": "🦪",
    "category": "sea",
    "typeZh": "潮间带生物",
    "tier": "Rare",
    "planets": [
      "taffeh"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "12 – 24",
    "price": 78,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，塔法星系(T31)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "red_swimming_crab",
    "nameZh": "拥剑梭子蟹",
    "nameEn": "Red Swimming Crab",
    "icon": "🦀",
    "category": "sea",
    "typeZh": "蟹类",
    "tier": "Rare",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "9 – 18",
    "price": 78,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，沐雪星域(H84)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "spear_lobster",
    "nameZh": "长矛龙虾",
    "nameEn": "Spear Lobster",
    "icon": "🦞",
    "category": "sea",
    "typeZh": "龙虾",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter"
    ],
    "weather": "all",
    "size": "31 – 62",
    "price": 78,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，冬季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "three_spot_swimming_crab",
    "nameZh": "红星梭子蟹",
    "nameEn": "Three-Spot Swimming Crab",
    "icon": "🦀",
    "category": "sea",
    "typeZh": "蟹类",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 6,
    "endHour": 18,
    "timeSlot": "day",
    "seasons": [
      "winter",
      "spring"
    ],
    "weather": "all",
    "size": "9 – 18",
    "price": 78,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，仅白昼活跃；冬季、春季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "true_lobster",
    "nameZh": "螯龙虾",
    "nameEn": "True Lobster",
    "icon": "🦞",
    "category": "sea",
    "typeZh": "螯虾",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "46 – 66",
    "price": 78,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集。",
    "verified": "v1_wiki"
  },
  {
    "id": "deep_sea_clawed_lobster",
    "nameZh": "拟海螯虾",
    "nameEn": "Deep-Sea Clawed Lobster",
    "icon": "🦞",
    "category": "sea",
    "typeZh": "虾类",
    "tier": "Rare",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "6.8 – 12",
    "price": 77,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，沐雪星域(H84)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "skunk_cleaner_shrimp",
    "nameZh": "医生虾",
    "nameEn": "Skunk Cleaner Shrimp",
    "icon": "🦐",
    "category": "sea",
    "typeZh": "虾类",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "2.8 – 5",
    "price": 77,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，春季、夏季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "strawberry_crab",
    "nameZh": "草莓蟹",
    "nameEn": "Strawberry Crab",
    "icon": "🦀",
    "category": "sea",
    "typeZh": "蟹类",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "winter"
    ],
    "weather": "all",
    "size": "5.2 – 9.2",
    "price": 77,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，仅夜间活跃；冬季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "milky_fiddler_crab",
    "nameZh": "清白招潮蟹",
    "nameEn": "Milky Fiddler Crab",
    "icon": "🦀",
    "category": "sea",
    "typeZh": "昆虫",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter",
      "spring"
    ],
    "weather": "all",
    "size": "5.2 – 9.2",
    "price": 75,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，冬季、春季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "tuxedo_sea_urchin",
    "nameZh": "蓝礼服海胆",
    "nameEn": "Tuxedo Sea Urchin",
    "icon": "🪸",
    "category": "sea",
    "typeZh": "海胆",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "10 – 17",
    "price": 75,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，仅夜间活跃。",
    "verified": "v1_wiki"
  },
  {
    "id": "candy_striped_shrimp",
    "nameZh": "糖果条纹虾",
    "nameEn": "Candy-Striped Shrimp",
    "icon": "🦐",
    "category": "sea",
    "typeZh": "潮间带生物",
    "tier": "Rare",
    "planets": [
      "hexia"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "2.8 – 5",
    "price": 74,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，禾夏星系(H83)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "six_rayed_star",
    "nameZh": "六腕辐射海星",
    "nameEn": "Six-Rayed Star",
    "icon": "⭐",
    "category": "sea",
    "typeZh": "海星",
    "tier": "Rare",
    "planets": [
      "hexia"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "20 – 40",
    "price": 73,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，禾夏星系(H83)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "sea_cactus",
    "nameZh": "海仙人掌",
    "nameEn": "Sea Cactus",
    "icon": "🪸",
    "category": "sea",
    "typeZh": "软体海产",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "rain",
    "size": "9 – 18",
    "price": 68,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，仅降雨天出现（露卡树 Lv.5 解锁天气）。",
    "verified": "v1_wiki"
  },
  {
    "id": "pink_spiny_lobster",
    "nameZh": "玫瑰龙虾",
    "nameEn": "Pink Spiny Lobster",
    "icon": "🦞",
    "category": "sea",
    "typeZh": "潮间带生物",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "51 – 63",
    "price": 66,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集。",
    "verified": "v1_wiki"
  },
  {
    "id": "regal_thorny_oyster",
    "nameZh": "猩猩海菊蛤",
    "nameEn": "Regal Thorny Oyster",
    "icon": "🦪",
    "category": "sea",
    "typeZh": "贝类",
    "tier": "Rare",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "12 – 24",
    "price": 66,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，沐雪星域(H84)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "striped_bumblebee_shrimp",
    "nameZh": "蜜蜂虾",
    "nameEn": "Striped Bumblebee Shrimp",
    "icon": "🦐",
    "category": "sea",
    "typeZh": "虾类",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 6,
    "endHour": 18,
    "timeSlot": "day",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "2.8 – 5",
    "price": 66,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，仅白昼活跃；春季、夏季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "coffee_clearwing_moth",
    "nameZh": "咖啡透翅天蛾",
    "nameEn": "Coffee Clearwing Moth",
    "icon": "🦋",
    "category": "bug",
    "typeZh": "蛾类",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 6,
    "endHour": 18,
    "timeSlot": "day",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "6 – 9.6",
    "price": 58,
    "habitat": "花丛周边",
    "tip": "使用捕虫网在花丛周边捕捉，仅白昼活跃；春季、夏季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "red_false_acraea",
    "nameZh": "红裙伪珍蛱蝶",
    "nameEn": "Red False Acraea",
    "icon": "🦋",
    "category": "bug",
    "typeZh": "蝴蝶",
    "tier": "Rare",
    "planets": [
      "taffeh"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "5.4 – 9",
    "price": 58,
    "habitat": "空中飞行",
    "tip": "使用捕虫网在空中飞行捕捉，塔法星系(T31)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "mint_tetra",
    "nameZh": "薄荷炫彩灯鱼",
    "nameEn": "Mint Tetra",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Rare",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "1.5 – 2.5",
    "price": 58,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓，沐雪星域(H84)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "pink_square_anthias",
    "nameZh": "花鮨",
    "nameEn": "Pink Square Anthias",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "8 – 16",
    "price": 58,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，仅夜间活跃。",
    "verified": "v1_wiki"
  },
  {
    "id": "goliath_beetle",
    "nameZh": "大王花金龟",
    "nameEn": "Goliath Beetle",
    "icon": "🪲",
    "category": "bug",
    "typeZh": "飞行甲虫",
    "tier": "Rare",
    "planets": [
      "taffeh"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "6.3 – 10.5",
    "price": 57,
    "habitat": "树干表面",
    "tip": "使用捕虫网在树干表面捕捉，塔法星系(T31)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "blue_tang",
    "nameZh": "蓝刺尾鱼",
    "nameEn": "Blue Tang",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Rare",
    "planets": [
      "taffeh"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "8 – 16",
    "price": 57,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，塔法星系(T31)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "regal_tang",
    "nameZh": "蓝唐王鱼",
    "nameEn": "Regal Tang",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "8 – 16",
    "price": 57,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓。",
    "verified": "v1_wiki"
  },
  {
    "id": "spiny_hatchetfish",
    "nameZh": "烛光鱼",
    "nameEn": "Spiny Hatchetfish",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "3 – 5",
    "price": 57,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，仅夜间活跃；春季、夏季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "red_line_torpedo_barb",
    "nameZh": "一眉道人鱼",
    "nameEn": "Red-Line Torpedo Barb",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "1.5 – 2.5",
    "price": 56,
    "habitat": "低地湖泊",
    "tip": "使用钓竿在低地湖泊垂钓。",
    "verified": "v1_wiki"
  },
  {
    "id": "butterfly_dragonfly",
    "nameZh": "黑丽翅蜻",
    "nameEn": "Butterfly Dragonfly",
    "icon": "🦋",
    "category": "bug",
    "typeZh": "蜻蜓/豆娘",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter",
      "spring"
    ],
    "weather": "all",
    "size": "5.25 – 10.5",
    "price": 55,
    "habitat": "内陆河道",
    "tip": "使用捕虫网在内陆河道捕捉，冬季、春季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "green_flat_horned_leaf_beetle",
    "nameZh": "绿缘扁角叶甲",
    "nameEn": "Green Flat-Horned Leaf Beetle",
    "icon": "🐞",
    "category": "bug",
    "typeZh": "飞行甲虫",
    "tier": "Rare",
    "planets": [
      "hexia"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "2.7 – 3.6",
    "price": 55,
    "habitat": "树干表面",
    "tip": "使用捕虫网在树干表面捕捉，禾夏星系(H83)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "snowy_window_firefly",
    "nameZh": "锯角雪萤",
    "nameEn": "Snowy Window Firefly",
    "icon": "✨",
    "category": "bug",
    "typeZh": "甲虫",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter"
    ],
    "weather": "snow",
    "size": "2.7 – 3.6",
    "price": 55,
    "habitat": "空中飞行",
    "tip": "使用捕虫网在空中飞行捕捉，仅降雪天出现（露卡树 Lv.5 解锁天气）；冬季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "redfin_pickerel",
    "nameZh": "带纹狗鱼",
    "nameEn": "Redfin Pickerel",
    "icon": "🦈",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Rare",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "12 – 24",
    "price": 55,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓，沐雪星域(H84)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "common_flangetail",
    "nameZh": "霸王叶春蜓",
    "nameEn": "Common Flangetail",
    "icon": "🦗",
    "category": "bug",
    "typeZh": "蜻蜓/豆娘",
    "tier": "Rare",
    "planets": [
      "hexia"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "rain",
    "size": "5.25 – 10.5",
    "price": 53,
    "habitat": "空中飞行",
    "tip": "使用捕虫网在空中飞行捕捉，禾夏星系(H83)特有；仅降雨天出现（露卡树 Lv.5 解锁天气）。",
    "verified": "v1_wiki"
  },
  {
    "id": "yeti_isopod",
    "nameZh": "雪人鼠妇",
    "nameEn": "Yeti Isopod",
    "icon": "🐛",
    "category": "bug",
    "typeZh": "鼠妇/马陆",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter"
    ],
    "weather": "snow",
    "size": "0.18 – 0.3",
    "price": 53,
    "habitat": "矿石周边",
    "tip": "使用捕虫网在矿石周边捕捉，仅降雪天出现（露卡树 Lv.5 解锁天气）；冬季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "peacock_sole",
    "nameZh": "豹鳎",
    "nameEn": "Peacock Sole",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Rare",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "16 – 32",
    "price": 53,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，沐雪星域(H84)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "phoenix_barb",
    "nameZh": "青竹鱼",
    "nameEn": "Phoenix Barb",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Rare",
    "planets": [
      "hexia"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "36 – 72",
    "price": 53,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓，禾夏星系(H83)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "milu_stag_beetle",
    "nameZh": "麋鹿鬼艳锹",
    "nameEn": "Milu Stag Beetle",
    "icon": "🪲",
    "category": "bug",
    "typeZh": "甲虫",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "6.3 – 10.5",
    "price": 52,
    "habitat": "树干表面",
    "tip": "使用捕虫网在树干表面捕捉，春季、夏季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "argus_snakehead",
    "nameZh": "黑鱼",
    "nameEn": "Argus Snakehead",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Rare",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "30 – 60",
    "price": 52,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓，沐雪星域(H84)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "barred_spinefoot",
    "nameZh": "双带狐狸鱼",
    "nameEn": "Barred Spinefoot",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "20 – 40",
    "price": 52,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓。",
    "verified": "v1_wiki"
  },
  {
    "id": "oscar",
    "nameZh": "地图鱼",
    "nameEn": "Oscar",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 6,
    "endHour": 18,
    "timeSlot": "day",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "20 – 40",
    "price": 52,
    "habitat": "低地湖泊",
    "tip": "使用钓竿在低地湖泊垂钓，仅白昼活跃。",
    "verified": "v1_wiki"
  },
  {
    "id": "red_breasted_wrasse",
    "nameZh": "横带唇鱼",
    "nameEn": "Red-Breasted Wrasse",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Rare",
    "planets": [
      "hexia"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "16 – 32",
    "price": 52,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，禾夏星系(H83)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "banded_skimmer",
    "nameZh": "玉带蜻",
    "nameEn": "Banded Skimmer",
    "icon": "🦗",
    "category": "bug",
    "typeZh": "蜻蜓/豆娘",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 6,
    "endHour": 18,
    "timeSlot": "day",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "rain",
    "size": "5.25 – 10.5",
    "price": 51,
    "habitat": "内陆河道",
    "tip": "使用捕虫网在内陆河道捕捉，仅降雨天出现（露卡树 Lv.5 解锁天气）；仅白昼活跃；春季、夏季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "gold_leopard_dojo_loach",
    "nameZh": "糖果斑点鳅",
    "nameEn": "Gold Leopard Dojo Loach",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "winter",
      "spring"
    ],
    "weather": "all",
    "size": "20 – 40",
    "price": 51,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓，仅夜间活跃；冬季、春季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "golden_wonder_killifish",
    "nameZh": "黄金鳉",
    "nameEn": "Golden Wonder Killifish",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Rare",
    "planets": [
      "hexia"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "1.5 – 2.5",
    "price": 51,
    "habitat": "低地湖泊",
    "tip": "使用钓竿在低地湖泊垂钓，禾夏星系(H83)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "orangeside_triggerfish",
    "nameZh": "真多棘鳞鲀",
    "nameEn": "Orangeside Triggerfish",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Rare",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "8 – 16",
    "price": 51,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，沐雪星域(H84)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "shadow_bass",
    "nameZh": "阴影钝鲈",
    "nameEn": "Shadow Bass",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "8 – 16",
    "price": 51,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓，仅夜间活跃。",
    "verified": "v1_wiki"
  },
  {
    "id": "bumblebee",
    "nameZh": "熊蜂",
    "nameEn": "Bumblebee",
    "icon": "🐝",
    "category": "bug",
    "typeZh": "蜜蜂/胡蜂",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 6,
    "endHour": 18,
    "timeSlot": "day",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "1.8 – 2.6",
    "price": 49,
    "habitat": "花丛周边",
    "tip": "使用捕虫网在花丛周边捕捉，仅白昼活跃。",
    "verified": "v1_wiki"
  },
  {
    "id": "giant_flower_beetle",
    "nameZh": "蓝大角花金龟",
    "nameEn": "Giant Flower Beetle",
    "icon": "🪲",
    "category": "bug",
    "typeZh": "甲虫",
    "tier": "Rare",
    "planets": [
      "taffeh"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "6.3 – 10.5",
    "price": 49,
    "habitat": "空中飞行",
    "tip": "使用捕虫网在空中飞行捕捉，塔法星系(T31)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "metallic_wood_boring_beetle",
    "nameZh": "帝王彩吉丁",
    "nameEn": "Metallic Wood-Boring Beetle",
    "icon": "🪲",
    "category": "bug",
    "typeZh": "甲虫",
    "tier": "Rare",
    "planets": [
      "taffeh"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "6.3 – 10.5",
    "price": 49,
    "habitat": "树干表面",
    "tip": "使用捕虫网在树干表面捕捉，塔法星系(T31)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "spotless_ladybug",
    "nameZh": "血红环瓢虫",
    "nameEn": "Spotless Ladybug",
    "icon": "🐞",
    "category": "bug",
    "typeZh": "甲虫",
    "tier": "Rare",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "2.7 – 3.6",
    "price": 49,
    "habitat": "灌木丛周边",
    "tip": "使用捕虫网在灌木丛周边捕捉，沐雪星域(H84)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "yellow_headed_yellowjacket",
    "nameZh": "细黄胡蜂",
    "nameEn": "Yellow-Headed Yellowjacket",
    "icon": "🐝",
    "category": "bug",
    "typeZh": "蜜蜂/胡蜂",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter"
    ],
    "weather": "all",
    "size": "1.8 – 2.6",
    "price": 49,
    "habitat": "花丛周边",
    "tip": "使用捕虫网在花丛周边捕捉，冬季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "bluespotted_ribbontail_ray",
    "nameZh": "蓝斑条尾魟",
    "nameEn": "Bluespotted Ribbontail Ray",
    "icon": "🦈",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Rare",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "60 – 95",
    "price": 49,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，沐雪星域(H84)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "canary_wrasse",
    "nameZh": "黄身海猪鱼",
    "nameEn": "Canary Wrasse",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "1.5 – 2.5",
    "price": 49,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，春季、夏季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "four_line_wrasse",
    "nameZh": "四线拉隆鱼",
    "nameEn": "Four-Line Wrasse",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Rare",
    "planets": [
      "taffeh"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "3 – 5",
    "price": 49,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，塔法星系(T31)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "hummingbird_tetra",
    "nameZh": "七彩水晶旗",
    "nameEn": "Hummingbird Tetra",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Rare",
    "planets": [
      "taffeh"
    ],
    "startHour": 6,
    "endHour": 18,
    "timeSlot": "day",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "1.5 – 2.5",
    "price": 49,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓，塔法星系(T31)特有；仅白昼活跃。",
    "verified": "v1_wiki"
  },
  {
    "id": "king_salmon",
    "nameZh": "帝王鲑",
    "nameEn": "King Salmon",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Rare",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "36 – 72",
    "price": 49,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，沐雪星域(H84)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "large_yellow_croaker",
    "nameZh": "大黄鱼",
    "nameEn": "Large Yellow Croaker",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "36 – 72",
    "price": 49,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓。",
    "verified": "v1_wiki"
  },
  {
    "id": "leatherjacket_fish",
    "nameZh": "革鲹",
    "nameEn": "Leatherjacket Fish",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "36 – 72",
    "price": 49,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，春季、夏季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "rainbow_trout",
    "nameZh": "虹鳟",
    "nameEn": "Rainbow Trout",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 6,
    "endHour": 18,
    "timeSlot": "day",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "36 – 72",
    "price": 49,
    "habitat": "高山湖泊",
    "tip": "使用钓竿在高山湖泊垂钓，仅白昼活跃。",
    "verified": "v1_wiki"
  },
  {
    "id": "red_striped_perch",
    "nameZh": "红纹鳜",
    "nameEn": "Red-Striped Perch",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "8 – 16",
    "price": 49,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓。",
    "verified": "v1_wiki"
  },
  {
    "id": "rice_fish",
    "nameZh": "青鳉",
    "nameEn": "Rice Fish",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "1.5 – 2.5",
    "price": 49,
    "habitat": "低地湖泊",
    "tip": "使用钓竿在低地湖泊垂钓。",
    "verified": "v1_wiki"
  },
  {
    "id": "whitetail_dascyllus",
    "nameZh": "宅泥鱼",
    "nameEn": "Whitetail Dascyllus",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 6,
    "endHour": 18,
    "timeSlot": "day",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "6 – 10",
    "price": 49,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，仅白昼活跃；春季、夏季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "yellow_boxfish",
    "nameZh": "箱鲀",
    "nameEn": "Yellow Boxfish",
    "icon": "🐡",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 6,
    "endHour": 18,
    "timeSlot": "day",
    "seasons": [
      "all"
    ],
    "weather": "rain",
    "size": "6 – 10",
    "price": 49,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，仅降雨天出现（露卡树 Lv.5 解锁天气）；仅白昼活跃。",
    "verified": "v1_wiki"
  },
  {
    "id": "azure_metallic_hedge_blue",
    "nameZh": "琉璃小灰蝶",
    "nameEn": "Azure Metallic Hedge Blue",
    "icon": "🦋",
    "category": "bug",
    "typeZh": "蝴蝶",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "4.6 – 7.6",
    "price": 48,
    "habitat": "空中飞行",
    "tip": "使用捕虫网在空中飞行捕捉。",
    "verified": "v1_wiki"
  },
  {
    "id": "blue_riverdamselfly",
    "nameZh": "天蓝豆娘",
    "nameEn": "Blue Riverdamselfly",
    "icon": "🦗",
    "category": "bug",
    "typeZh": "蜻蜓/豆娘",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "all"
    ],
    "weather": "rain",
    "size": "3.75 – 7.5",
    "price": 48,
    "habitat": "空中飞行",
    "tip": "使用捕虫网在空中飞行捕捉，仅降雨天出现（露卡树 Lv.5 解锁天气）；仅夜间活跃。",
    "verified": "v1_wiki"
  },
  {
    "id": "blushing_snail",
    "nameZh": "青山蜗牛",
    "nameEn": "Blushing Snail",
    "icon": "🐌",
    "category": "bug",
    "typeZh": "蜗牛",
    "tier": "Rare",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "2 – 3",
    "price": 48,
    "habitat": "花丛周边",
    "tip": "使用捕虫网在花丛周边捕捉，沐雪星域(H84)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "bombardier_beetle",
    "nameZh": "气步甲",
    "nameEn": "Bombardier Beetle",
    "icon": "🪲",
    "category": "bug",
    "typeZh": "甲虫",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "2 – 3.4",
    "price": 48,
    "habitat": "草坪地面",
    "tip": "使用捕虫网在草坪地面捕捉。",
    "verified": "v1_wiki"
  },
  {
    "id": "common_mapwing",
    "nameZh": "网丝蛱蝶",
    "nameEn": "Common Mapwing",
    "icon": "🦋",
    "category": "bug",
    "typeZh": "蝴蝶",
    "tier": "Rare",
    "planets": [
      "hexia"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "4.6 – 7.6",
    "price": 48,
    "habitat": "花丛周边",
    "tip": "使用捕虫网在花丛周边捕捉，禾夏星系(H83)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "common_red_stag_beetle",
    "nameZh": "两点赤锯锹",
    "nameEn": "Common Red Stag Beetle",
    "icon": "🪲",
    "category": "bug",
    "typeZh": "昆虫",
    "tier": "Rare",
    "planets": [
      "hexia"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "6.3 – 10.5",
    "price": 48,
    "habitat": "空中飞行",
    "tip": "使用捕虫网在空中飞行捕捉，禾夏星系(H83)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "ghostly_silkmoth",
    "nameZh": "幽灵蛾",
    "nameEn": "Ghostly Silkmoth",
    "icon": "🪲",
    "category": "bug",
    "typeZh": "昆虫",
    "tier": "Rare",
    "planets": [
      "taffeh"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "10.2 – 18",
    "price": 48,
    "habitat": "空中飞行",
    "tip": "使用捕虫网在空中飞行捕捉，塔法星系(T31)特有；仅夜间活跃。",
    "verified": "v1_wiki"
  },
  {
    "id": "gold_spotted_flower_chafer",
    "nameZh": "金斑黑花金龟",
    "nameEn": "Gold-Spotted Flower Chafer",
    "icon": "🪲",
    "category": "bug",
    "typeZh": "甲虫",
    "tier": "Rare",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "6.3 – 10.5",
    "price": 48,
    "habitat": "树干表面",
    "tip": "使用捕虫网在树干表面捕捉，沐雪星域(H84)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "green_tortoise_beetle",
    "nameZh": "甘薯龟花金虫",
    "nameEn": "Green Tortoise Beetle",
    "icon": "🐞",
    "category": "bug",
    "typeZh": "甲虫",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "2.7 – 3.6",
    "price": 48,
    "habitat": "树干表面",
    "tip": "使用捕虫网在树干表面捕捉。",
    "verified": "v1_wiki"
  },
  {
    "id": "jupiter_isopod",
    "nameZh": "木星鼠妇",
    "nameEn": "Jupiter Isopod",
    "icon": "🐛",
    "category": "bug",
    "typeZh": "鼠妇/马陆",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter",
      "spring"
    ],
    "weather": "all",
    "size": "0.18 – 0.3",
    "price": 48,
    "habitat": "矿石周边",
    "tip": "使用捕虫网在矿石周边捕捉，冬季、春季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "odorous_house_ant",
    "nameZh": "矮酸臭蚁",
    "nameEn": "Odorous House Ant",
    "icon": "🐜",
    "category": "bug",
    "typeZh": "蚁类",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter"
    ],
    "weather": "all",
    "size": "1.8 – 3",
    "price": 48,
    "habitat": "草坪地面",
    "tip": "使用捕虫网在草坪地面捕捉，冬季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "satin_moth",
    "nameZh": "染雪毒蛾",
    "nameEn": "Satin Moth",
    "icon": "🦋",
    "category": "bug",
    "typeZh": "蛾类",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter"
    ],
    "weather": "all",
    "size": "6 – 9.6",
    "price": 48,
    "habitat": "树干表面",
    "tip": "使用捕虫网在树干表面捕捉，冬季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "spider_wasp",
    "nameZh": "蛛蜂",
    "nameEn": "Spider Wasp",
    "icon": "🐝",
    "category": "bug",
    "typeZh": "昆虫",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter"
    ],
    "weather": "all",
    "size": "1.8 – 2.6",
    "price": 48,
    "habitat": "空中飞行",
    "tip": "使用捕虫网在空中飞行捕捉，冬季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "blue_trim_parrotfish",
    "nameZh": "青点鹦嘴鱼",
    "nameEn": "Blue Trim Parrotfish",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Rare",
    "planets": [
      "hexia"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "36 – 72",
    "price": 48,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，禾夏星系(H83)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "burton_s_mouthbrooder",
    "nameZh": "伯氏妊丽鱼",
    "nameEn": "Burton's Mouthbrooder",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Rare",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "16 – 32",
    "price": 48,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓，沐雪星域(H84)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "emperor_angelfish",
    "nameZh": "主刺盖鱼",
    "nameEn": "Emperor Angelfish",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "20 – 40",
    "price": 48,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓。",
    "verified": "v1_wiki"
  },
  {
    "id": "golden_puffer",
    "nameZh": "金球鲀",
    "nameEn": "Golden Puffer",
    "icon": "🐡",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "6 – 10",
    "price": 48,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓，春季、夏季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "half_and_half_chromis",
    "nameZh": "半光密光鳃鱼",
    "nameEn": "Half-And-Half Chromis",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Rare",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "3 – 5",
    "price": 48,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，沐雪星域(H84)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "neon_tetra",
    "nameZh": "红绿灯鱼",
    "nameEn": "Neon Tetra",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "1.5 – 2.5",
    "price": 48,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓，春季、夏季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "rose_danio",
    "nameZh": "玫瑰鿕",
    "nameEn": "Rose Danio",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "1.5 – 2.5",
    "price": 48,
    "habitat": "低地湖泊",
    "tip": "使用钓竿在低地湖泊垂钓，春季、夏季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "royal_angelfish",
    "nameZh": "甲尻鱼",
    "nameEn": "Royal Angelfish",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Rare",
    "planets": [
      "hexia"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "20 – 40",
    "price": 48,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，禾夏星系(H83)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "shiro_utsuri_koi",
    "nameZh": "写鲤",
    "nameEn": "Shiro Utsuri Koi",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Rare",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "36 – 72",
    "price": 48,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓，沐雪星域(H84)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "speckled_peacock_bass",
    "nameZh": "帝王三间鱼",
    "nameEn": "Speckled Peacock Bass",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Rare",
    "planets": [
      "taffeh"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "36 – 72",
    "price": 48,
    "habitat": "高山湖泊",
    "tip": "使用钓竿在高山湖泊垂钓，塔法星系(T31)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "target_puffer",
    "nameZh": "斑腰单孔鲀",
    "nameEn": "Target Puffer",
    "icon": "🐡",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 6,
    "endHour": 18,
    "timeSlot": "day",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "8 – 16",
    "price": 48,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓，仅白昼活跃；春季、夏季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "green_banded_urania",
    "nameZh": "月亮蛾",
    "nameEn": "Green-Banded Urania",
    "icon": "🦋",
    "category": "bug",
    "typeZh": "蛾类",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 6,
    "endHour": 18,
    "timeSlot": "day",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "10.2 – 18",
    "price": 47,
    "habitat": "花丛周边",
    "tip": "使用捕虫网在花丛周边捕捉，仅白昼活跃；春季、夏季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "honey_bee",
    "nameZh": "蜜蜂",
    "nameEn": "Honey Bee",
    "icon": "🐝",
    "category": "bug",
    "typeZh": "蜜蜂/胡蜂",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 6,
    "endHour": 18,
    "timeSlot": "day",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "1.8 – 2.6",
    "price": 47,
    "habitat": "花丛周边",
    "tip": "使用捕虫网在花丛周边捕捉，仅白昼活跃；春季、夏季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "kabuto_beetle",
    "nameZh": "独角仙",
    "nameEn": "Kabuto Beetle",
    "icon": "🪲",
    "category": "bug",
    "typeZh": "甲虫",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "6.3 – 10.5",
    "price": 47,
    "habitat": "树干表面",
    "tip": "使用捕虫网在树干表面捕捉。",
    "verified": "v1_wiki"
  },
  {
    "id": "rimmed_window_firefly",
    "nameZh": "宽缘窗萤",
    "nameEn": "Rimmed Window Firefly",
    "icon": "✨",
    "category": "bug",
    "typeZh": "甲虫",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "2.7 – 3.6",
    "price": 47,
    "habitat": "树干表面",
    "tip": "使用捕虫网在树干表面捕捉，仅夜间活跃；春季、夏季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "bluegill",
    "nameZh": "太阳鱼",
    "nameEn": "Bluegill",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 6,
    "endHour": 18,
    "timeSlot": "day",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "8 – 16",
    "price": 47,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓，仅白昼活跃。",
    "verified": "v1_wiki"
  },
  {
    "id": "clownfish",
    "nameZh": "小丑鱼",
    "nameEn": "Clownfish",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "1.5 – 2.5",
    "price": 47,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓。",
    "verified": "v1_wiki"
  },
  {
    "id": "leopard_flounder",
    "nameZh": "狮鲆",
    "nameEn": "Leopard Flounder",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Rare",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "16 – 32",
    "price": 47,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，沐雪星域(H84)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "light_s_bitterling",
    "nameZh": "彩石鳑鲏",
    "nameEn": "Light's Bitterling",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "8 – 16",
    "price": 47,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓。",
    "verified": "v1_wiki"
  },
  {
    "id": "red_hind",
    "nameZh": "红点石斑鱼",
    "nameEn": "Red Hind",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "36 – 72",
    "price": 47,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，仅夜间活跃。",
    "verified": "v1_wiki"
  },
  {
    "id": "red_spotted_loach",
    "nameZh": "红钻吸鳅",
    "nameEn": "Red-Spotted Loach",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "all"
    ],
    "weather": "rain",
    "size": "20 – 40",
    "price": 47,
    "habitat": "高山湖泊",
    "tip": "使用钓竿在高山湖泊垂钓，仅降雨天出现（露卡树 Lv.5 解锁天气）；仅夜间活跃。",
    "verified": "v1_wiki"
  },
  {
    "id": "zebrafish",
    "nameZh": "翡翠斑马鱼",
    "nameEn": "Zebrafish",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter"
    ],
    "weather": "all",
    "size": "1.5 – 2.5",
    "price": 47,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓，冬季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "blue_dasher",
    "nameZh": "蓝额疏脉蜻",
    "nameEn": "Blue Dasher",
    "icon": "🦗",
    "category": "bug",
    "typeZh": "蜻蜓/豆娘",
    "tier": "Rare",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "5.25 – 10.5",
    "price": 46,
    "habitat": "内陆河道",
    "tip": "使用捕虫网在内陆河道捕捉，沐雪星域(H84)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "common_bluebottle",
    "nameZh": "青带凤蝶",
    "nameEn": "Common Bluebottle",
    "icon": "🦋",
    "category": "bug",
    "typeZh": "蝴蝶",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "5.4 – 9",
    "price": 45,
    "habitat": "空中飞行",
    "tip": "使用捕虫网在空中飞行捕捉。",
    "verified": "v1_wiki"
  },
  {
    "id": "corrugated_leaf_beetle",
    "nameZh": "波纹扁角叶甲",
    "nameEn": "Corrugated Leaf Beetle",
    "icon": "🐞",
    "category": "bug",
    "typeZh": "甲虫",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter",
      "spring"
    ],
    "weather": "all",
    "size": "2.7 – 3.6",
    "price": 45,
    "habitat": "灌木丛周边",
    "tip": "使用捕虫网在灌木丛周边捕捉，冬季、春季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "golden_emperor_moth",
    "nameZh": "藤豹大蚕蛾",
    "nameEn": "Golden Emperor Moth",
    "icon": "🦋",
    "category": "bug",
    "typeZh": "昆虫",
    "tier": "Rare",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "10.2 – 18",
    "price": 45,
    "habitat": "空中飞行",
    "tip": "使用捕虫网在空中飞行捕捉，沐雪星域(H84)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "jewel_beetle",
    "nameZh": "彩艳吉丁虫",
    "nameEn": "Jewel Beetle",
    "icon": "🪲",
    "category": "bug",
    "typeZh": "甲虫",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "2.7 – 3.6",
    "price": 45,
    "habitat": "树干表面",
    "tip": "使用捕虫网在树干表面捕捉，春季、夏季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "squeaking_silkmoth",
    "nameZh": "银目天蚕蛾",
    "nameEn": "Squeaking Silkmoth",
    "icon": "🦋",
    "category": "bug",
    "typeZh": "蛾类",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter"
    ],
    "weather": "all",
    "size": "6 – 9.6",
    "price": 45,
    "habitat": "空中飞行",
    "tip": "使用捕虫网在空中飞行捕捉，冬季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "calico_koi",
    "nameZh": "三色锦鲤",
    "nameEn": "Calico Koi",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Rare",
    "planets": [
      "hexia"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "36 – 72",
    "price": 45,
    "habitat": "低地湖泊",
    "tip": "使用钓竿在低地湖泊垂钓，禾夏星系(H83)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "fire_eel",
    "nameZh": "红纹刺鳅",
    "nameEn": "Fire Eel",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "42 – 84",
    "price": 45,
    "habitat": "低地湖泊",
    "tip": "使用钓竿在低地湖泊垂钓，仅夜间活跃；春季、夏季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "lyretail_killifish",
    "nameZh": "雪丽旗鳉",
    "nameEn": "Lyretail Killifish",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Rare",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "4 – 8",
    "price": 45,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓，沐雪星域(H84)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "oleander_hawk_moth",
    "nameZh": "夹竹桃天蛾",
    "nameEn": "Oleander Hawk Moth",
    "icon": "🦋",
    "category": "bug",
    "typeZh": "蛾类",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "6 – 9.6",
    "price": 44,
    "habitat": "树干表面",
    "tip": "使用捕虫网在树干表面捕捉，仅夜间活跃；春季、夏季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "yellow_dappled_koi",
    "nameZh": "鹿斑浅黄锦鲤",
    "nameEn": "Yellow Dappled Koi",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "rain",
    "size": "36 – 72",
    "price": 44,
    "habitat": "高山湖泊",
    "tip": "使用钓竿在高山湖泊垂钓，仅降雨天出现（露卡树 Lv.5 解锁天气）。",
    "verified": "v1_wiki"
  },
  {
    "id": "clown_isopod",
    "nameZh": "小丑鼠妇",
    "nameEn": "Clown Isopod",
    "icon": "🐛",
    "category": "bug",
    "typeZh": "鼠妇/马陆",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter"
    ],
    "weather": "all",
    "size": "0.18 – 0.3",
    "price": 43,
    "habitat": "矿石周边",
    "tip": "使用捕虫网在矿石周边捕捉，冬季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "crimson_marsh_glider",
    "nameZh": "晓褐蜻",
    "nameEn": "Crimson Marsh Glider",
    "icon": "🦗",
    "category": "bug",
    "typeZh": "蜻蜓/豆娘",
    "tier": "Rare",
    "planets": [
      "hexia"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "5.25 – 10.5",
    "price": 43,
    "habitat": "内陆河道",
    "tip": "使用捕虫网在内陆河道捕捉，禾夏星系(H83)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "elephant_hawk_moth",
    "nameZh": "红天蛾",
    "nameEn": "Elephant Hawk Moth",
    "icon": "🦋",
    "category": "bug",
    "typeZh": "蛾类",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "6 – 9.6",
    "price": 43,
    "habitat": "树干表面",
    "tip": "使用捕虫网在树干表面捕捉，仅夜间活跃。",
    "verified": "v1_wiki"
  },
  {
    "id": "five_bar_swordtail",
    "nameZh": "虎纹剑尾凤蝶",
    "nameEn": "Five-Bar Swordtail",
    "icon": "🦋",
    "category": "bug",
    "typeZh": "蝴蝶",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "5.4 – 9",
    "price": 43,
    "habitat": "空中飞行",
    "tip": "使用捕虫网在空中飞行捕捉，春季、夏季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "blackfin_pearlfish",
    "nameZh": "黑珍珠鱂",
    "nameEn": "Blackfin Pearlfish",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Rare",
    "planets": [
      "taffeh"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "3 – 5",
    "price": 43,
    "habitat": "低地湖泊",
    "tip": "使用钓竿在低地湖泊垂钓，塔法星系(T31)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "spined_loach",
    "nameZh": "花鳅",
    "nameEn": "Spined Loach",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "3 – 5",
    "price": 43,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓，仅夜间活跃。",
    "verified": "v1_wiki"
  },
  {
    "id": "unicorn_sole",
    "nameZh": "角鳎",
    "nameEn": "Unicorn Sole",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Rare",
    "planets": [
      "taffeh"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "16 – 32",
    "price": 43,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，塔法星系(T31)特有；仅夜间活跃。",
    "verified": "v1_wiki"
  },
  {
    "id": "sunset_moth",
    "nameZh": "太阳蛾",
    "nameEn": "Sunset Moth",
    "icon": "🦋",
    "category": "bug",
    "typeZh": "蛾类",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 6,
    "endHour": 18,
    "timeSlot": "day",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "10.2 – 18",
    "price": 42,
    "habitat": "花丛周边",
    "tip": "使用捕虫网在花丛周边捕捉，仅白昼活跃。",
    "verified": "v1_wiki"
  },
  {
    "id": "pond_smelt",
    "nameZh": "池沼公鱼",
    "nameEn": "Pond Smelt",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter"
    ],
    "weather": "snow",
    "size": "3 – 5",
    "price": 42,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓，仅降雪天出现（露卡树 Lv.5 解锁天气）；冬季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "army_ant",
    "nameZh": "行军蚁",
    "nameEn": "Army Ant",
    "icon": "🐜",
    "category": "bug",
    "typeZh": "昆虫",
    "tier": "Rare",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "1.8 – 3",
    "price": 41,
    "habitat": "草坪地面",
    "tip": "使用捕虫网在草坪地面捕捉，沐雪星域(H84)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "blue_blanquillo",
    "nameZh": "黑带软棘鱼",
    "nameEn": "Blue Blanquillo",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "20 – 40",
    "price": 40,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，仅夜间活跃。",
    "verified": "v1_wiki"
  },
  {
    "id": "rainbow_shiner",
    "nameZh": "彩虹鱥",
    "nameEn": "Rainbow Shiner",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter"
    ],
    "weather": "all",
    "size": "1.5 – 2.5",
    "price": 40,
    "habitat": "高山湖泊",
    "tip": "使用钓竿在高山湖泊垂钓，冬季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "red_stingray",
    "nameZh": "赤魟",
    "nameEn": "Red Stingray",
    "icon": "🦈",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "60 – 95",
    "price": 40,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓。",
    "verified": "v1_wiki"
  },
  {
    "id": "white_cloud_minnow",
    "nameZh": "白云金丝鱼",
    "nameEn": "White Cloud Minnow",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "1.5 – 2.5",
    "price": 40,
    "habitat": "低地湖泊",
    "tip": "使用钓竿在低地湖泊垂钓。",
    "verified": "v1_wiki"
  },
  {
    "id": "golden_pinecone_fish",
    "nameZh": "松毬鱼",
    "nameEn": "Golden Pinecone Fish",
    "icon": "🐡",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "3 – 5",
    "price": 39,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，春季、夏季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "scalloped_spiny_lobster",
    "nameZh": "波纹龙虾",
    "nameEn": "Scalloped Spiny Lobster",
    "icon": "🦞",
    "category": "sea",
    "typeZh": "潮间带生物",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "31 – 62",
    "price": 38,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集。",
    "verified": "v1_wiki"
  },
  {
    "id": "leopard_coral_grouper",
    "nameZh": "东星斑",
    "nameEn": "Leopard Coral Grouper",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "8 – 16",
    "price": 36,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓。",
    "verified": "v1_wiki"
  },
  {
    "id": "silver_pacu",
    "nameZh": "闪光银板",
    "nameEn": "Silver Pacu",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 6,
    "endHour": 18,
    "timeSlot": "day",
    "seasons": [
      "winter",
      "spring"
    ],
    "weather": "all",
    "size": "8 – 16",
    "price": 36,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓，仅白昼活跃；冬季、春季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "flower_crab",
    "nameZh": "梭子蟹",
    "nameEn": "Flower Crab",
    "icon": "🦀",
    "category": "sea",
    "typeZh": "蟹类",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "9 – 18",
    "price": 36,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集。",
    "verified": "v1_wiki"
  },
  {
    "id": "smallscale_toothfish",
    "nameZh": "小鳞犬牙鱼",
    "nameEn": "Smallscale Toothfish",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 6,
    "endHour": 18,
    "timeSlot": "day",
    "seasons": [
      "winter",
      "spring"
    ],
    "weather": "all",
    "size": "36 – 72",
    "price": 34,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，仅白昼活跃；冬季、春季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "snowflake_moray",
    "nameZh": "云纹蛇鳝",
    "nameEn": "Snowflake Moray",
    "icon": "🦈",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "winter"
    ],
    "weather": "all",
    "size": "60 – 120",
    "price": 34,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，仅夜间活跃；冬季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "red_egg_crab",
    "nameZh": "正直爱洁蟹",
    "nameEn": "Red Egg Crab",
    "icon": "🦀",
    "category": "sea",
    "typeZh": "蟹类",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "9 – 18",
    "price": 34,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集。",
    "verified": "v1_wiki"
  },
  {
    "id": "chum_salmon",
    "nameZh": "大马哈鱼",
    "nameEn": "Chum Salmon",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter"
    ],
    "weather": "snow",
    "size": "36 – 72",
    "price": 33,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓，仅降雪天出现（露卡树 Lv.5 解锁天气）；冬季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "bubble_tip_anemone",
    "nameZh": "掌头海葵",
    "nameEn": "Bubble-Tip Anemone",
    "icon": "🪸",
    "category": "sea",
    "typeZh": "软体海产",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 6,
    "endHour": 18,
    "timeSlot": "day",
    "seasons": [
      "winter"
    ],
    "weather": "snow",
    "size": "9 – 18",
    "price": 32,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，仅降雪天出现（露卡树 Lv.5 解锁天气）；仅白昼活跃；冬季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "calling_fiddler_crab",
    "nameZh": "丑招潮蟹",
    "nameEn": "Calling Fiddler Crab",
    "icon": "🦀",
    "category": "sea",
    "typeZh": "蟹类",
    "tier": "Common",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "5.2 – 9.2",
    "price": 32,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，沐雪星域(H84)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "hermit_crab",
    "nameZh": "寄居蟹",
    "nameEn": "Hermit Crab",
    "icon": "🐚",
    "category": "sea",
    "typeZh": "寄居蟹",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "5.4 – 9",
    "price": 32,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集。",
    "verified": "v1_wiki"
  },
  {
    "id": "mantis_shrimp",
    "nameZh": "皮皮虾",
    "nameEn": "Mantis Shrimp",
    "icon": "🦐",
    "category": "sea",
    "typeZh": "潮间带生物",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "spring"
    ],
    "weather": "all",
    "size": "13 – 21",
    "price": 32,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，仅夜间活跃；春季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "pearl_oyster",
    "nameZh": "珠贝",
    "nameEn": "Pearl Oyster",
    "icon": "🦪",
    "category": "sea",
    "typeZh": "贝类",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "12 – 24",
    "price": 32,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集。",
    "verified": "v1_wiki"
  },
  {
    "id": "razor_clam",
    "nameZh": "竹蛏",
    "nameEn": "Razor Clam",
    "icon": "🐚",
    "category": "sea",
    "typeZh": "软体海产",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "15 – 21",
    "price": 32,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，春季、夏季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "sea_pineapple",
    "nameZh": "海菠萝",
    "nameEn": "Sea Pineapple",
    "icon": "🪸",
    "category": "sea",
    "typeZh": "软体海产",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 6,
    "endHour": 18,
    "timeSlot": "day",
    "seasons": [
      "winter",
      "spring"
    ],
    "weather": "all",
    "size": "9 – 18",
    "price": 32,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，仅白昼活跃；冬季、春季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "tuberculate_pebble_crab",
    "nameZh": "疙瘩拳蟹",
    "nameEn": "Tuberculate Pebble Crab",
    "icon": "🦀",
    "category": "sea",
    "typeZh": "蟹类",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "rain",
    "size": "5.2 – 9.2",
    "price": 32,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，仅降雨天出现（露卡树 Lv.5 解锁天气）。",
    "verified": "v1_wiki"
  },
  {
    "id": "whiteleg_shrimp",
    "nameZh": "白对虾",
    "nameEn": "Whiteleg Shrimp",
    "icon": "🦐",
    "category": "sea",
    "typeZh": "虾类",
    "tier": "Common",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "6.8 – 12",
    "price": 32,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，沐雪星域(H84)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "disk_abalone",
    "nameZh": "盘鲍",
    "nameEn": "Disk Abalone",
    "icon": "🦪",
    "category": "sea",
    "typeZh": "贝类",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 6,
    "endHour": 18,
    "timeSlot": "day",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "4 – 8",
    "price": 31,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，仅白昼活跃。",
    "verified": "v1_wiki"
  },
  {
    "id": "sea_urchin",
    "nameZh": "海胆",
    "nameEn": "Sea Urchin",
    "icon": "🪸",
    "category": "sea",
    "typeZh": "海胆",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "10 – 17",
    "price": 31,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集。",
    "verified": "v1_wiki"
  },
  {
    "id": "blue_crab",
    "nameZh": "美味优游蟹",
    "nameEn": "Blue Crab",
    "icon": "🦀",
    "category": "sea",
    "typeZh": "蟹类",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "winter"
    ],
    "weather": "all",
    "size": "9 – 18",
    "price": 30,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，仅夜间活跃；冬季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "cushion_star",
    "nameZh": "海燕海星",
    "nameEn": "Cushion Star",
    "icon": "⭐",
    "category": "sea",
    "typeZh": "海星",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "6 – 12",
    "price": 30,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集。",
    "verified": "v1_wiki"
  },
  {
    "id": "moon_crab",
    "nameZh": "胜利黎明蟹",
    "nameEn": "Moon Crab",
    "icon": "🦀",
    "category": "sea",
    "typeZh": "蟹类",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "5.2 – 9.2",
    "price": 29,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集。",
    "verified": "v1_wiki"
  },
  {
    "id": "tiger_prawn",
    "nameZh": "虎纹对虾",
    "nameEn": "Tiger Prawn",
    "icon": "🦐",
    "category": "sea",
    "typeZh": "虾类",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "6.8 – 12",
    "price": 29,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集。",
    "verified": "v1_wiki"
  },
  {
    "id": "stained_collector_urchin",
    "nameZh": "斑蘑海胆",
    "nameEn": "Stained Collector Urchin",
    "icon": "🪸",
    "category": "sea",
    "typeZh": "海胆",
    "tier": "Common",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "10 – 17",
    "price": 27,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集，沐雪星域(H84)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "white_scarab_beetle",
    "nameZh": "白金龟",
    "nameEn": "White Scarab Beetle",
    "icon": "🪲",
    "category": "bug",
    "typeZh": "甲虫",
    "tier": "Common",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "summer"
    ],
    "weather": "all",
    "size": "2.7 – 3.6",
    "price": 26,
    "habitat": "灌木丛周边",
    "tip": "使用捕虫网在灌木丛周边捕捉，沐雪星域(H84)特有；夏季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "brown_marbled_grouper",
    "nameZh": "老虎斑",
    "nameEn": "Brown-Marbled Grouper",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Common",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "60 – 120",
    "price": 26,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，沐雪星域(H84)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "red_garra",
    "nameZh": "淡红墨头鱼",
    "nameEn": "Red Garra",
    "icon": "🦈",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Common",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "1.5 – 2.5",
    "price": 26,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓，沐雪星域(H84)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "black_crab",
    "nameZh": "青蟹",
    "nameEn": "Black Crab",
    "icon": "🦀",
    "category": "sea",
    "typeZh": "潮间带生物",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "9 – 18",
    "price": 26,
    "habitat": "海滩潮间带",
    "tip": "使用拾贝夹在海滩潮间带采集。",
    "verified": "v1_wiki"
  },
  {
    "id": "black_chafer_beetle",
    "nameZh": "大黑鳃金龟",
    "nameEn": "Black Chafer Beetle",
    "icon": "🪲",
    "category": "bug",
    "typeZh": "甲虫",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "2 – 3.4",
    "price": 23,
    "habitat": "农田作物旁",
    "tip": "使用捕虫网在农田作物旁捕捉。",
    "verified": "v1_wiki"
  },
  {
    "id": "mantis",
    "nameZh": "螳螂",
    "nameEn": "Mantis",
    "icon": "🦗",
    "category": "bug",
    "typeZh": "螳螂",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "5.4 – 7.8",
    "price": 23,
    "habitat": "灌木丛周边",
    "tip": "使用捕虫网在灌木丛周边捕捉。",
    "verified": "v1_wiki"
  },
  {
    "id": "sixbar_swordtail",
    "nameZh": "升天剑凤蝶",
    "nameEn": "Sixbar Swordtail",
    "icon": "🦋",
    "category": "bug",
    "typeZh": "蝴蝶",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "5.4 – 9",
    "price": 23,
    "habitat": "空中飞行",
    "tip": "使用捕虫网在空中飞行捕捉。",
    "verified": "v1_wiki"
  },
  {
    "id": "cape_honey_bee",
    "nameZh": "海角蜜蜂",
    "nameEn": "Cape Honey Bee",
    "icon": "🐝",
    "category": "bug",
    "typeZh": "蜜蜂/胡蜂",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "1.8 – 2.6",
    "price": 22,
    "habitat": "花丛周边",
    "tip": "使用捕虫网在花丛周边捕捉。",
    "verified": "v1_wiki"
  },
  {
    "id": "small_tortoiseshell",
    "nameZh": "荨麻蛱蝶",
    "nameEn": "Small Tortoiseshell",
    "icon": "🦋",
    "category": "bug",
    "typeZh": "蝴蝶",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 6,
    "endHour": 18,
    "timeSlot": "day",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "4.6 – 7.6",
    "price": 22,
    "habitat": "空中飞行",
    "tip": "使用捕虫网在空中飞行捕捉，仅白昼活跃；春季、夏季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "gray_angelfish",
    "nameZh": "弓纹刺盖鱼",
    "nameEn": "Gray Angelfish",
    "icon": "🦈",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "20 – 40",
    "price": 22,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，仅夜间活跃。",
    "verified": "v1_wiki"
  },
  {
    "id": "common_tiger",
    "nameZh": "虎斑蝶",
    "nameEn": "Common Tiger",
    "icon": "🦋",
    "category": "bug",
    "typeZh": "蝴蝶",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "4.6 – 7.6",
    "price": 21,
    "habitat": "空中飞行",
    "tip": "使用捕虫网在空中飞行捕捉。",
    "verified": "v1_wiki"
  },
  {
    "id": "common_yellow_swallowtail",
    "nameZh": "茴香凤蝶",
    "nameEn": "Common Yellow Swallowtail",
    "icon": "🦋",
    "category": "bug",
    "typeZh": "蝴蝶",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "5.4 – 9",
    "price": 21,
    "habitat": "花丛周边",
    "tip": "使用捕虫网在花丛周边捕捉。",
    "verified": "v1_wiki"
  },
  {
    "id": "crimson_tip",
    "nameZh": "鹤顶粉蝶",
    "nameEn": "Crimson Tip",
    "icon": "🦋",
    "category": "bug",
    "typeZh": "蝴蝶",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "4.6 – 7.6",
    "price": 21,
    "habitat": "空中飞行",
    "tip": "使用捕虫网在空中飞行捕捉，春季、夏季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "dark_bee",
    "nameZh": "黑蜂",
    "nameEn": "Dark Bee",
    "icon": "🐝",
    "category": "bug",
    "typeZh": "蜜蜂/胡蜂",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter",
      "spring"
    ],
    "weather": "all",
    "size": "1.8 – 2.6",
    "price": 21,
    "habitat": "花丛周边",
    "tip": "使用捕虫网在花丛周边捕捉，冬季、春季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "dark_stag_beetle",
    "nameZh": "肥角锹甲",
    "nameEn": "Dark Stag Beetle",
    "icon": "🪲",
    "category": "bug",
    "typeZh": "昆虫",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "6.3 – 10.5",
    "price": 21,
    "habitat": "草坪地面",
    "tip": "使用捕虫网在草坪地面捕捉。",
    "verified": "v1_wiki"
  },
  {
    "id": "dung_beetle",
    "nameZh": "蜣螂",
    "nameEn": "Dung Beetle",
    "icon": "🪲",
    "category": "bug",
    "typeZh": "甲虫",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 6,
    "endHour": 18,
    "timeSlot": "day",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "2 – 3.4",
    "price": 21,
    "habitat": "草坪地面",
    "tip": "使用捕虫网在草坪地面捕捉，仅白昼活跃。",
    "verified": "v1_wiki"
  },
  {
    "id": "firefly",
    "nameZh": "萤火虫",
    "nameEn": "Firefly",
    "icon": "✨",
    "category": "bug",
    "typeZh": "萤火虫",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "2.7 – 3.6",
    "price": 21,
    "habitat": "空中飞行",
    "tip": "使用捕虫网在空中飞行捕捉，仅夜间活跃。",
    "verified": "v1_wiki"
  },
  {
    "id": "giant_helicopter_damselfly",
    "nameZh": "直升机豆娘",
    "nameEn": "Giant Helicopter Damselfly",
    "icon": "🦗",
    "category": "bug",
    "typeZh": "蜻蜓/豆娘",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "rain",
    "size": "5.25 – 10.5",
    "price": 21,
    "habitat": "空中飞行",
    "tip": "使用捕虫网在空中飞行捕捉，仅降雨天出现（露卡树 Lv.5 解锁天气）。",
    "verified": "v1_wiki"
  },
  {
    "id": "honeypot_ant",
    "nameZh": "蜜罐蚁",
    "nameEn": "Honeypot Ant",
    "icon": "🐜",
    "category": "bug",
    "typeZh": "蚁类",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "1.8 – 3",
    "price": 21,
    "habitat": "草坪地面",
    "tip": "使用捕虫网在草坪地面捕捉。",
    "verified": "v1_wiki"
  },
  {
    "id": "morgan_s_sphinx_moth",
    "nameZh": "长喙天蛾",
    "nameEn": "Morgan's Sphinx Moth",
    "icon": "🦋",
    "category": "bug",
    "typeZh": "蛾类",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter",
      "spring"
    ],
    "weather": "all",
    "size": "6 – 9.6",
    "price": 21,
    "habitat": "空中飞行",
    "tip": "使用捕虫网在空中飞行捕捉，冬季、春季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "red_necked_longhorn_beetle",
    "nameZh": "桃红颈天牛",
    "nameEn": "Red-Necked Longhorn Beetle",
    "icon": "🪲",
    "category": "bug",
    "typeZh": "飞行甲虫",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "rain",
    "size": "2.7 – 3.6",
    "price": 21,
    "habitat": "空中飞行",
    "tip": "使用捕虫网在空中飞行捕捉，仅降雨天出现（露卡树 Lv.5 解锁天气）。",
    "verified": "v1_wiki"
  },
  {
    "id": "scarlet_skimmer",
    "nameZh": "猩红蜻蜓",
    "nameEn": "Scarlet Skimmer",
    "icon": "🦗",
    "category": "bug",
    "typeZh": "蜻蜓/豆娘",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter",
      "spring"
    ],
    "weather": "all",
    "size": "5.25 – 10.5",
    "price": 21,
    "habitat": "内陆河道",
    "tip": "使用捕虫网在内陆河道捕捉，冬季、春季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "six_spot_ground_beetle",
    "nameZh": "六星步甲",
    "nameEn": "Six-Spot Ground Beetle",
    "icon": "🪲",
    "category": "bug",
    "typeZh": "甲虫",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "2 – 3.4",
    "price": 21,
    "habitat": "草坪地面",
    "tip": "使用捕虫网在草坪地面捕捉。",
    "verified": "v1_wiki"
  },
  {
    "id": "unicolored_scarab_beetle",
    "nameZh": "绿罗花金龟",
    "nameEn": "Unicolored Scarab Beetle",
    "icon": "🪲",
    "category": "bug",
    "typeZh": "甲虫",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "spring"
    ],
    "weather": "all",
    "size": "2.7 – 3.6",
    "price": 21,
    "habitat": "树干表面",
    "tip": "使用捕虫网在树干表面捕捉，春季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "wandering_glider",
    "nameZh": "黄蜻",
    "nameEn": "Wandering Glider",
    "icon": "🦗",
    "category": "bug",
    "typeZh": "滑翔蜻蜓",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "5.25 – 10.5",
    "price": 21,
    "habitat": "内陆河道",
    "tip": "使用捕虫网在内陆河道捕捉。",
    "verified": "v1_wiki"
  },
  {
    "id": "anchovy",
    "nameZh": "鳀鱼",
    "nameEn": "Anchovy",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 6,
    "endHour": 18,
    "timeSlot": "day",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "3 – 5",
    "price": 21,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，仅白昼活跃。",
    "verified": "v1_wiki"
  },
  {
    "id": "black_carp",
    "nameZh": "青鱼",
    "nameEn": "Black Carp",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "32 – 72",
    "price": 21,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓。",
    "verified": "v1_wiki"
  },
  {
    "id": "bluelined_angelfish",
    "nameZh": "蓝带荷包鱼",
    "nameEn": "Bluelined Angelfish",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "20 – 40",
    "price": 21,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓。",
    "verified": "v1_wiki"
  },
  {
    "id": "eel_loach",
    "nameZh": "蛇仔鱼",
    "nameEn": "Eel Loach",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "3 – 5",
    "price": 21,
    "habitat": "瀑布下游",
    "tip": "使用钓竿在瀑布下游垂钓。",
    "verified": "v1_wiki"
  },
  {
    "id": "electric_yellow_cichlid",
    "nameZh": "淡黑镊丽鱼",
    "nameEn": "Electric Yellow Cichlid",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 6,
    "endHour": 18,
    "timeSlot": "day",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "1.5 – 2.5",
    "price": 21,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓，仅白昼活跃。",
    "verified": "v1_wiki"
  },
  {
    "id": "golden_threadfin_bream",
    "nameZh": "红衫鱼",
    "nameEn": "Golden Threadfin Bream",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "16 – 32",
    "price": 21,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓。",
    "verified": "v1_wiki"
  },
  {
    "id": "hooksnout_carp",
    "nameZh": "马口鱼",
    "nameEn": "Hooksnout Carp",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "12 – 24",
    "price": 21,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓。",
    "verified": "v1_wiki"
  },
  {
    "id": "milkfish",
    "nameZh": "遮目鱼",
    "nameEn": "Milkfish",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "12 – 24",
    "price": 21,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓。",
    "verified": "v1_wiki"
  },
  {
    "id": "noodlefish",
    "nameZh": "银鱼",
    "nameEn": "Noodlefish",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Common",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "3 – 5",
    "price": 21,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓，沐雪星域(H84)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "pinktail_triggerfish",
    "nameZh": "角扳机鲀",
    "nameEn": "Pinktail Triggerfish",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Common",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "8 – 16",
    "price": 21,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，沐雪星域(H84)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "piranha",
    "nameZh": "水虎鱼",
    "nameEn": "Piranha",
    "icon": "🦈",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "8 – 16",
    "price": 21,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓。",
    "verified": "v1_wiki"
  },
  {
    "id": "red_tilapia",
    "nameZh": "彩虹鲷",
    "nameEn": "Red Tilapia",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "8 – 16",
    "price": 21,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓。",
    "verified": "v1_wiki"
  },
  {
    "id": "sharpbelly",
    "nameZh": "蓝刀鱼",
    "nameEn": "Sharpbelly",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "3 – 5",
    "price": 21,
    "habitat": "高山湖泊",
    "tip": "使用钓竿在高山湖泊垂钓，春季、夏季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "silver_pomfret",
    "nameZh": "银鲳",
    "nameEn": "Silver Pomfret",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "20 – 40",
    "price": 21,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓。",
    "verified": "v1_wiki"
  },
  {
    "id": "small_yellow_croaker",
    "nameZh": "小黄鱼",
    "nameEn": "Small Yellow Croaker",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "12 – 24",
    "price": 21,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓。",
    "verified": "v1_wiki"
  },
  {
    "id": "sweetfish",
    "nameZh": "香鱼",
    "nameEn": "Sweetfish",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "12 – 24",
    "price": 21,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓，春季、夏季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "yellowback_demoiselle",
    "nameZh": "金翅雀鲷",
    "nameEn": "Yellowback Demoiselle",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "spring",
      "summer"
    ],
    "weather": "all",
    "size": "3 – 5",
    "price": 21,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，春季、夏季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "ground_beetle",
    "nameZh": "步甲虫",
    "nameEn": "Ground Beetle",
    "icon": "🪲",
    "category": "bug",
    "typeZh": "甲虫",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "2 – 3.4",
    "price": 19,
    "habitat": "草坪地面",
    "tip": "使用捕虫网在草坪地面捕捉。",
    "verified": "v1_wiki"
  },
  {
    "id": "mosquitofish",
    "nameZh": "食蚊鱼",
    "nameEn": "Mosquitofish",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "1.5 – 2.5",
    "price": 19,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓。",
    "verified": "v1_wiki"
  },
  {
    "id": "sardine",
    "nameZh": "沙丁鱼",
    "nameEn": "Sardine",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "3 – 5",
    "price": 19,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓。",
    "verified": "v1_wiki"
  },
  {
    "id": "yellowfin_seabream",
    "nameZh": "黄脚立",
    "nameEn": "Yellowfin Seabream",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter"
    ],
    "weather": "all",
    "size": "8 – 16",
    "price": 19,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，冬季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "harvester_ant",
    "nameZh": "收获蚁",
    "nameEn": "Harvester Ant",
    "icon": "🐜",
    "category": "bug",
    "typeZh": "蚁类",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "1.8 – 3",
    "price": 18,
    "habitat": "草坪地面",
    "tip": "使用捕虫网在草坪地面捕捉。",
    "verified": "v1_wiki"
  },
  {
    "id": "silk_moth",
    "nameZh": "蚕蛾",
    "nameEn": "Silk Moth",
    "icon": "🦋",
    "category": "bug",
    "typeZh": "蛾类",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "10.2 – 18",
    "price": 18,
    "habitat": "树干表面",
    "tip": "使用捕虫网在树干表面捕捉，仅夜间活跃。",
    "verified": "v1_wiki"
  },
  {
    "id": "bay_salmon",
    "nameZh": "鲑鱼",
    "nameEn": "Bay Salmon",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "36 – 72",
    "price": 18,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓。",
    "verified": "v1_wiki"
  },
  {
    "id": "black_tilapia",
    "nameZh": "罗非鱼",
    "nameEn": "Black Tilapia",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "8 – 16",
    "price": 18,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓。",
    "verified": "v1_wiki"
  },
  {
    "id": "goldfish",
    "nameZh": "鲫鱼",
    "nameEn": "Goldfish",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter"
    ],
    "weather": "all",
    "size": "8 – 16",
    "price": 18,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓，冬季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "grass_carp",
    "nameZh": "草鱼",
    "nameEn": "Grass Carp",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "36 – 72",
    "price": 18,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓。",
    "verified": "v1_wiki"
  },
  {
    "id": "largetooth_flounder",
    "nameZh": "大牙斑鲆",
    "nameEn": "Largetooth Flounder",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "16 – 32",
    "price": 18,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓。",
    "verified": "v1_wiki"
  },
  {
    "id": "turbot",
    "nameZh": "多宝鱼",
    "nameEn": "Turbot",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "16 – 32",
    "price": 18,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，仅夜间活跃。",
    "verified": "v1_wiki"
  },
  {
    "id": "giant_hornet",
    "nameZh": "虎头蜂",
    "nameEn": "Giant Hornet",
    "icon": "🐝",
    "category": "bug",
    "typeZh": "昆虫",
    "tier": "Common",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "4 – 6",
    "price": 17,
    "habitat": "树干表面",
    "tip": "使用捕虫网在树干表面捕捉，沐雪星域(H84)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "redbase_jezebel",
    "nameZh": "报喜斑粉蝶",
    "nameEn": "Redbase Jezebel",
    "icon": "🦋",
    "category": "bug",
    "typeZh": "蝴蝶",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "4.6 – 7.6",
    "price": 17,
    "habitat": "空中飞行",
    "tip": "使用捕虫网在空中飞行捕捉。",
    "verified": "v1_wiki"
  },
  {
    "id": "giant_land_snail",
    "nameZh": "白玉蜗牛",
    "nameEn": "Giant Land Snail",
    "icon": "🐌",
    "category": "bug",
    "typeZh": "蜗牛",
    "tier": "Common",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "11 – 17",
    "price": 16,
    "habitat": "矿石周边",
    "tip": "使用捕虫网在矿石周边捕捉，沐雪星域(H84)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "indigo_beetle",
    "nameZh": "弧丽金龟",
    "nameEn": "Indigo Beetle",
    "icon": "🪲",
    "category": "bug",
    "typeZh": "甲虫",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "2.7 – 3.6",
    "price": 16,
    "habitat": "树干表面",
    "tip": "使用捕虫网在树干表面捕捉。",
    "verified": "v1_wiki"
  },
  {
    "id": "pale_grass_blue",
    "nameZh": "酢漿灰蝶",
    "nameEn": "Pale Grass Blue",
    "icon": "🦋",
    "category": "bug",
    "typeZh": "蝴蝶",
    "tier": "Common",
    "planets": [
      "snowfall"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "4.6 – 7.6",
    "price": 16,
    "habitat": "空中飞行",
    "tip": "使用捕虫网在空中飞行捕捉，沐雪星域(H84)特有。",
    "verified": "v1_wiki"
  },
  {
    "id": "white_lipped_snail",
    "nameZh": "花园葱蜗牛",
    "nameEn": "White-Lipped Snail",
    "icon": "🐌",
    "category": "bug",
    "typeZh": "蜗牛",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "rain",
    "size": "2 – 3",
    "price": 16,
    "habitat": "草坪地面",
    "tip": "使用捕虫网在草坪地面捕捉，仅降雨天出现（露卡树 Lv.5 解锁天气）。",
    "verified": "v1_wiki"
  },
  {
    "id": "woolly_aphid",
    "nameZh": "雪虫",
    "nameEn": "Woolly Aphid",
    "icon": "🐝",
    "category": "bug",
    "typeZh": "蜜蜂/胡蜂",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter"
    ],
    "weather": "snow",
    "size": "1.8 – 2.6",
    "price": 16,
    "habitat": "空中飞行",
    "tip": "使用捕虫网在空中飞行捕捉，仅降雪天出现（露卡树 Lv.5 解锁天气）；冬季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "cherry_salmon",
    "nameZh": "樱鳟",
    "nameEn": "Cherry Salmon",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter"
    ],
    "weather": "all",
    "size": "36 – 72",
    "price": 48,
    "habitat": "瀑布下游",
    "tip": "使用钓竿在瀑布下游垂钓，冬季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "cod",
    "nameZh": "鳕鱼",
    "nameEn": "Cod",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter"
    ],
    "weather": "snow",
    "size": "36 – 72",
    "price": 56,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，仅降雪天出现（露卡树 Lv.5 解锁天气）；冬季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "kaluga",
    "nameZh": "鳇鱼",
    "nameEn": "Kaluga",
    "icon": "🦈",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter",
      "spring"
    ],
    "weather": "all",
    "size": "100 – 190",
    "price": 256,
    "habitat": "低地湖泊",
    "tip": "使用钓竿在低地湖泊垂钓，冬季、春季限定，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "obscure_pufferfish",
    "nameZh": "暗纹东方鲀",
    "nameEn": "Obscure Pufferfish",
    "icon": "🐡",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Common",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter"
    ],
    "weather": "all",
    "size": "16 – 32",
    "price": 21,
    "habitat": "高山湖泊",
    "tip": "使用钓竿在高山湖泊垂钓，冬季限定。",
    "verified": "v1_wiki"
  },
  {
    "id": "ocean_sunfish",
    "nameZh": "翻车鲀",
    "nameEn": "Ocean Sunfish",
    "icon": "🐡",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter"
    ],
    "weather": "snow",
    "size": "120 – 216",
    "price": 237,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，仅降雪天出现（露卡树 Lv.5 解锁天气）；冬季限定，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "orangeback_fairy_wrasse",
    "nameZh": "彩虹仙女龙鱼",
    "nameEn": "Orangeback Fairy-Wrasse",
    "icon": "🐠",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "winter",
      "spring"
    ],
    "weather": "all",
    "size": "3 – 5",
    "price": 268,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，冬季、春季限定，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "spaghetti_eel",
    "nameZh": "大头蚓鳗",
    "nameEn": "Spaghetti Eel",
    "icon": "🐟",
    "category": "fish",
    "typeZh": "淡水鱼",
    "tier": "Stellar",
    "planets": [
      "all"
    ],
    "startHour": 0,
    "endHour": 24,
    "timeSlot": "all",
    "seasons": [
      "all"
    ],
    "weather": "all",
    "size": "42 – 84",
    "price": 240,
    "habitat": "内陆河道",
    "tip": "使用钓竿在内陆河道垂钓，高价稀有物种，建议先入万象馆再出售。",
    "verified": "v1_wiki"
  },
  {
    "id": "tiger_puffer",
    "nameZh": "虎河鲀",
    "nameEn": "Tiger Puffer",
    "icon": "🐡",
    "category": "fish",
    "typeZh": "海水鱼",
    "tier": "Rare",
    "planets": [
      "all"
    ],
    "startHour": 18,
    "endHour": 6,
    "timeSlot": "night",
    "seasons": [
      "winter",
      "spring"
    ],
    "weather": "all",
    "size": "16 – 32",
    "price": 43,
    "habitat": "海岸水域",
    "tip": "使用钓竿在海岸水域垂钓，仅夜间活跃；冬季、春季限定。",
    "verified": "v1_wiki"
  }
];

const CROP_OPTIONS = [
  {
    "key": "strawberry",
    "label": "🍓 草莓 · 水果 (耕种Lv.6商店)",
    "name": "草莓",
    "nameEn": "Strawberry",
    "icon": "🍓",
    "cropType": "水果",
    "unlock": "耕种 Lv.6 格伦商店",
    "otherName": "辣椒",
    "otherIcon": "🌶️"
  },
  {
    "key": "cucumber",
    "label": "🥒 黄瓜 · 蔬菜 (耕种Lv.6商店)",
    "name": "黄瓜",
    "nameEn": "Cucumber",
    "icon": "🥒",
    "cropType": "蔬菜",
    "unlock": "耕种 Lv.6 格伦商店",
    "otherName": "草莓",
    "otherIcon": "🍓"
  },
  {
    "key": "tomato",
    "label": "🍅 番茄 · 蔬菜 (耕种Lv.2商店)",
    "name": "番茄",
    "nameEn": "Tomato",
    "icon": "🍅",
    "cropType": "蔬菜",
    "unlock": "耕种 Lv.2 格伦商店",
    "otherName": "小麦",
    "otherIcon": "🌾"
  },
  {
    "key": "wheat",
    "label": "🌾 小麦 · 谷物 (耕种Lv.2商店)",
    "name": "小麦",
    "nameEn": "Wheat",
    "icon": "🌾",
    "cropType": "谷物",
    "unlock": "耕种 Lv.2 格伦商店",
    "otherName": "玉米",
    "otherIcon": "🌽"
  },
  {
    "key": "potato",
    "label": "🥔 土豆 · 蔬菜 (耕种Lv.3商店)",
    "name": "土豆",
    "nameEn": "Potato",
    "icon": "🥔",
    "cropType": "蔬菜",
    "unlock": "耕种 Lv.3 格伦商店",
    "otherName": "胡萝卜",
    "otherIcon": "🥕"
  },
  {
    "key": "carrot",
    "label": "🥕 胡萝卜 · 蔬菜 (耕种Lv.3商店)",
    "name": "胡萝卜",
    "nameEn": "Carrot",
    "icon": "🥕",
    "cropType": "蔬菜",
    "unlock": "耕种 Lv.3 格伦商店",
    "otherName": "土豆",
    "otherIcon": "🥔"
  },
  {
    "key": "pineapple",
    "label": "🍍 菠萝 · 水果 (耕种Lv.3商店)",
    "name": "菠萝",
    "nameEn": "Pineapple",
    "icon": "🍍",
    "cropType": "水果",
    "unlock": "耕种 Lv.3 格伦商店",
    "otherName": "甜瓜",
    "otherIcon": "🍈"
  },
  {
    "key": "melon",
    "label": "🍈 甜瓜 · 水果 (耕种Lv.4商店)",
    "name": "甜瓜",
    "nameEn": "Melon",
    "icon": "🍈",
    "cropType": "水果",
    "unlock": "耕种 Lv.4 格伦商店",
    "otherName": "玉米",
    "otherIcon": "🌽"
  },
  {
    "key": "corn",
    "label": "🌽 玉米 · 谷物 (耕种Lv.4商店)",
    "name": "玉米",
    "nameEn": "Corn",
    "icon": "🌽",
    "cropType": "谷物",
    "unlock": "耕种 Lv.4 格伦商店",
    "otherName": "小麦",
    "otherIcon": "🌾"
  },
  {
    "key": "cabbage",
    "label": "🥬 卷心菜 · 蔬菜 (耕种Lv.5商店)",
    "name": "卷心菜",
    "nameEn": "Cabbage",
    "icon": "🥬",
    "cropType": "蔬菜",
    "unlock": "耕种 Lv.5 格伦商店",
    "otherName": "茄子",
    "otherIcon": "🍆"
  },
  {
    "key": "eggplant",
    "label": "🍆 茄子 · 蔬菜 (耕种Lv.5商店)",
    "name": "茄子",
    "nameEn": "Eggplant",
    "icon": "🍆",
    "cropType": "蔬菜",
    "unlock": "耕种 Lv.5 格伦商店",
    "otherName": "卷心菜",
    "otherIcon": "🥬"
  },
  {
    "key": "pepper",
    "label": "🌶️ 辣椒 · 蔬菜 (星屿/商店)",
    "name": "辣椒",
    "nameEn": "Pepper",
    "icon": "🌶️",
    "cropType": "蔬菜",
    "unlock": "星屿探索 / 商店刷新",
    "otherName": "番茄",
    "otherIcon": "🍅"
  },
  {
    "key": "garlic",
    "label": "🧄 大蒜 · 蔬菜 (星屿/商店)",
    "name": "大蒜",
    "nameEn": "Garlic",
    "icon": "🧄",
    "cropType": "蔬菜",
    "unlock": "星屿探索 / 商店刷新",
    "otherName": "土豆",
    "otherIcon": "🥔"
  },
  {
    "key": "rice",
    "label": "🌾 水稻 · 谷物 (星屿/商店)",
    "name": "水稻",
    "nameEn": "Rice",
    "icon": "🌾",
    "cropType": "谷物",
    "unlock": "星屿探索 / 商店刷新",
    "otherName": "小麦",
    "otherIcon": "🌾"
  },
  {
    "key": "blueberry",
    "label": "🫐 蓝莓 · 水果 (星屿/商店)",
    "name": "蓝莓",
    "nameEn": "Blueberry",
    "icon": "🫐",
    "cropType": "水果",
    "unlock": "星屿探索 / 商店刷新",
    "otherName": "草莓",
    "otherIcon": "🍓"
  },
  {
    "key": "dragon_fruit",
    "label": "🐉 火龙果 · 水果 (星屿/商店)",
    "name": "火龙果",
    "nameEn": "Dragon Fruit",
    "icon": "🐉",
    "cropType": "水果",
    "unlock": "星屿探索 / 商店刷新",
    "otherName": "百香果",
    "otherIcon": "🟣"
  },
  {
    "key": "passion_fruit",
    "label": "🟣 百香果 · 水果 (星屿/商店)",
    "name": "百香果",
    "nameEn": "Passion Fruit",
    "icon": "🟣",
    "cropType": "水果",
    "unlock": "星屿探索 / 商店刷新",
    "otherName": "火龙果",
    "otherIcon": "🐉"
  }
];

const LUCA_PLOT_STEPS = [
  {
    "lv": 31,
    "plots": 90
  },
  {
    "lv": 29,
    "plots": 85
  },
  {
    "lv": 27,
    "plots": 80
  },
  {
    "lv": 26,
    "plots": 75
  },
  {
    "lv": 22,
    "plots": 70
  },
  {
    "lv": 21,
    "plots": 65
  },
  {
    "lv": 18,
    "plots": 60
  },
  {
    "lv": 16,
    "plots": 55
  },
  {
    "lv": 11,
    "plots": 50
  },
  {
    "lv": 8,
    "plots": 45
  },
  {
    "lv": 6,
    "plots": 40
  },
  {
    "lv": 3,
    "plots": 35
  },
  {
    "lv": 2,
    "plots": 30
  }
];

module.exports = {
  DEFAULT_CREATURES,
  CROP_OPTIONS,
  LUCA_PLOT_STEPS
};
