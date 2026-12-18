// S1 沐雪季·冬日得闲时（禾夏 H84 区星海）专题数据（独立分包）
const EVENT_META = {
  title: 'S1 沐雪季 · 冬日得闲时',
  subtitle: '禾夏 H84 区星海限定探索与收集追踪',
  startDate: '2026-12-11',
  endDate: '2027-02-22',
  zoneName: '禾夏 H84 区星海',
  unlockTip: '推进主线解锁【星海旅行】（最快开服第 2 天）后，前往码头找艾莎莎尼即可启航前往禾夏 H84 区。',
  rewardTip: '集齐 48 种沐雪季限定生物可解锁【万象之书】家具与限定称号「风雪无阻的探索者」。',
  permanentTip: '活动结束后，禾夏 H84 区的 12 座星屿与岛上生态会作为常驻内容保留，但赛季纪念礼与限定友邻建议优先在季内完成。',
  totalCreatures: 48,
  totalIslets: 12,
  totalStars: 14,
  totalNeighbors: 3
};

const SNOWFALL_ISLETS = [
  // 初始解锁的 8 座星屿（每座藏有 1 颗旅行漂流星）
  {
    id: 'snowmine',
    nameZh: '雪矿屿',
    nameEn: 'Snowmine Islet',
    phase: 'initial',
    phaseLabel: '初始 8 屿',
    starsHint: '含 1 颗漂流星',
    resources: ['矿石', '昆虫'],
    tip: '高产杉树、石英、铁矿石与流金石，顺路扫昆虫图鉴。'
  },
  {
    id: 'snowberry',
    nameZh: '雪莓屿',
    nameEn: 'Snowberry Islet',
    phase: 'initial',
    phaseLabel: '初始 8 屿',
    starsHint: '含 1 颗漂流星',
    resources: ['蓝莓/作物', '昆虫', '河鱼'],
    tip: '可采蓝莓等冬日作物，内陆水域可钓沐雪河鱼。'
  },
  {
    id: 'snowspring',
    nameZh: '雪泉屿',
    nameEn: 'Snowspring Islet',
    phase: 'initial',
    phaseLabel: '初始 8 屿',
    starsHint: '含 1 颗漂流星',
    resources: ['昆虫', '河鱼'],
    tip: '留意温泉周边拐角与灌木丛的发光提示与昆虫刷新。'
  },
  {
    id: 'islet_of_paths',
    nameZh: '路之屿',
    nameEn: 'Islet of Paths',
    phase: 'initial',
    phaseLabel: '初始 8 屿',
    starsHint: '含 1 颗漂流星',
    resources: ['海鱼'],
    tip: '专注海岸水域垂钓，优先留意大体型星耀海鱼鱼影。'
  },
  {
    id: 'countryside',
    nameZh: '田园屿',
    nameEn: 'Countryside Islet',
    phase: 'initial',
    phaseLabel: '初始 8 屿',
    starsHint: '含 1 颗漂流星',
    resources: ['昆虫'],
    tip: '空旷地貌与花草丛集中刷新冬季昆虫，建议带足捕虫网耐久。'
  },
  {
    id: 'little_pond',
    nameZh: '小湖屿',
    nameEn: 'Little Pond Islet',
    phase: 'initial',
    phaseLabel: '初始 8 屿',
    starsHint: '含 1 颗漂流星',
    resources: ['河鱼'],
    tip: '内陆湖塘地形紧凑，适合集中刷沐雪季淡水鱼图鉴。'
  },
  {
    id: 'pinespring',
    nameZh: '松泉屿',
    nameEn: 'Pinespring Islet',
    phase: 'initial',
    phaseLabel: '初始 8 屿',
    starsHint: '含 1 颗漂流星',
    resources: ['河鱼', '昆虫'],
    tip: '松林树干与溪水交错，注意观察树干表面附着的稀有甲虫。'
  },
  {
    id: 'beach',
    nameZh: '海滩屿',
    nameEn: 'Beach Islet',
    phase: 'initial',
    phaseLabel: '初始 8 屿',
    starsHint: '含 1 颗漂流星',
    resources: ['海岸赶海'],
    tip: '潮间带面积大，适合集中拾贝与捕捉蟹类、虾类等 12 种沐雪赶海生物。'
  },
  // 探完前 8 座后追加解锁的 4 座星屿（共藏剩余 6 颗旅行漂流星）
  {
    id: 'snowtide',
    nameZh: '雪涛屿',
    nameEn: 'Snowtide Islet',
    phase: 'bonus',
    phaseLabel: '进阶 4 屿',
    starsHint: '后 4 屿合计 6 颗',
    resources: ['河鱼', '海鱼'],
    tip: '探索完初始 8 座后解锁；河海双水域兼具，钓鱼收益高。'
  },
  {
    id: 'snowy_boardwalk',
    nameZh: '雪栈之屿',
    nameEn: 'Snowy Boardwalk Islet',
    phase: 'bonus',
    phaseLabel: '进阶 4 屿 · 解谜',
    starsHint: '隐藏解谜岛',
    resources: ['昆虫', '河鱼', '机关解谜'],
    tip: '卡关攻略：左转先清理路障，右转按机制丢出 3 只雪怪触发机关，随身备好「斧镐」开路拿漂流星。'
  },
  {
    id: 'snowfield',
    nameZh: '雪原屿',
    nameEn: 'Snowfield Islet',
    phase: 'bonus',
    phaseLabel: '进阶 4 屿',
    starsHint: '后 4 屿合计 6 颗',
    resources: ['昆虫'],
    tip: '开阔雪原适合寻找空中飞行与草坪地面系昆虫，留意同伴语音提示发光点。'
  },
  {
    id: 'lobster',
    nameZh: '龙虾屿',
    nameEn: 'Lobster Islet',
    phase: 'bonus',
    phaseLabel: '进阶 4 屿',
    starsHint: '后 4 屿合计 6 颗',
    resources: ['海岸赶海'],
    tip: '沐雪季赶海核心岛，高价深海龙虾与蟹类刷新集中，记得潜行贴近防受惊。'
  }
];

const SNOWFALL_NEIGHBORS = [
  {
    id: 'medowlyn',
    nameZh: '绵朵莉',
    nameEn: 'Medowlyn',
    emoji: '🐑',
    avatar: '/subpackages/snowfall/assets/neighbors/medowlyn.webp',
    role: '玩偶设计师',
    birthday: '7月5日',
    encounterIslet: 'Cloudslumber Islet（云眠专属偶遇岛）',
    loved: ['杂草（+3好感·平价神礼）', '毛绒天空玩偶', '眠月睡袍', '云朵小饼干'],
    recipe: '云朵小饼干 = 小麦 + 异色小麦 + 牛奶',
    likedTags: ['玩偶', '蓝色', '白色', '连衣裙', '含番茄食物', '花卉'],
    dislikedTags: ['鱼类', '古典', '金属制品', '海鲜/海岸生物料理'],
    perk: '零成本刷好感首选：杂草既能直接送礼，也能制作礼物纸包装其他礼物额外 +1 亲密度。'
  },
  {
    id: 'rebella',
    nameZh: '热贝尔',
    nameEn: 'Rebella',
    emoji: '🐆',
    avatar: '/subpackages/snowfall/assets/neighbors/rebella.webp',
    role: '宝石小匠',
    birthday: '2月9日',
    encounterIslet: 'Mineral Maze Islet（矿迷专属偶遇岛）',
    loved: ['流金石', '煎炸大块肉 / 轰炸大菇肉'],
    recipe: '煎炸大块肉 = 任意蘑菇 + 任意海鲜',
    likedTags: ['绿色', '青色', '石制品', '荤菜', '冰箱'],
    dislikedTags: ['素菜', '古典', '塑料'],
    perk: '亲密度升至 Lv.4 解锁「帮忙猜石」功能，日常挖矿选石收益大幅提升。'
  },
  {
    id: 'heyu',
    nameZh: '鹤玉',
    nameEn: 'Heyu',
    emoji: '🦩',
    avatar: '/subpackages/snowfall/assets/neighbors/heyu.webp',
    role: '温泉馆主',
    birthday: '2月15日',
    encounterIslet: 'Home of Yesteryear Islet（故园温泉偶遇岛）',
    loved: ['鹤长生书法组', '地三鲜', '得闲茶炉', '迎客松种子'],
    recipe: '无特殊限定配方，日常送地三鲜、甜点或黑白色雅致摆件最稳妥',
    likedTags: ['白色', '黑色', '甜点', '浴缸', '水景'],
    dislikedTags: ['荤菜'],
    perk: '丹顶鹤温泉馆主，切忌误送荤菜；提升亲密度可解锁国风温泉/雅致装饰与动作。'
  }
];

const VOYAGE_GUIDES = [
  {
    id: 'anchor',
    icon: '⚓',
    title: '每日必囤 3 枚星锚（船票）',
    desc: '航行本身不消耗船票，每次正式登岛消耗 1 枚星锚。每日 06:00 后先去络米电视购 / 艾莎莎尼买满限购 3 枚，避免刷岛断票。'
  },
  {
    id: 'cap12',
    icon: '🧭',
    title: '地图显示 12/12 仍可刷限定友邻',
    desc: '12/12 仅统计基础图鉴星屿；重登 H84 任意已探索星屿仍会随机触发或转化为 3 位限定友邻的偶遇岛。邀请入住需偶遇 2 次且亲密度 ≥ Lv.2。'
  },
  {
    id: 'teleport',
    icon: '⚡',
    title: '「友呼」一键瞬移回码头',
    desc: '自家跑到码头太远？点开手机里的「友呼」拜访任意好友后再点「回家」，即可瞬间传送回自家码头。'
  },
  {
    id: 'museum3',
    icon: '🏛️',
    title: '万象馆 3 星防误卖预警',
    desc: '抓到 3 星、最大尺寸或焕彩的沐雪生物请先留 1 只在缸里或背包！万象馆星级替换只识别背包现货，不认图鉴历史最高记录。'
  }
];

module.exports = {
  EVENT_META,
  SNOWFALL_ISLETS,
  SNOWFALL_NEIGHBORS,
  VOYAGE_GUIDES
};
