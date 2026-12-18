// 10 大花种完整杂交有向图、目标色反推引擎与 3×3 实操摆法生成器
// 数据核对源：NiaMeowDB / HoYoLAB / 社区实测攻略（基础≈2 / 一阶≈12 / 稀有≈48 / 星耀≈240 碎钱）

const FLOWER_TIERS = {
  Base: { label: '基础色', sell: 2, cls: 'ft-base' },
  Uncommon: { label: '一阶杂交', sell: 12, cls: 'ft-uncommon' },
  Rare: { label: '稀有异色', sell: 48, cls: 'ft-rare' },
  Stellar: { label: '星耀顶阶', sell: 240, cls: 'ft-stellar' }
};

const FLOWER_SPECIES = [
  {
    key: 'rose',
    nameZh: '月季',
    nameEn: 'Mooncycle Rose',
    icon: '🌹',
    planetTag: '🌿 禾夏',
    colors: [
      { id: 'pink', nameZh: '粉色月季', hex: '#f472b6', tier: 'Base', sell: 2, source: '格连商店', lucaLvReq: 2, parents: null },
      { id: 'blue', nameZh: '蓝色月季', hex: '#60a5fa', tier: 'Base', sell: 2, source: '格连商店', lucaLvReq: 2, parents: null },
      { id: 'teal', nameZh: '青色月季', hex: '#14b8a6', tier: 'Base', sell: 2, source: '高山区域 (露卡Lv.13)', lucaLvReq: 13, parents: null },
      { id: 'cream', nameZh: '奶黄月季', hex: '#fef08a', tier: 'Uncommon', sell: 12, source: '杂交培育', lucaLvReq: 13, parents: ['teal', 'teal'] },
      { id: 'mauve', nameZh: '紫霞月季', hex: '#a855f7', tier: 'Uncommon', sell: 12, source: '杂交培育', lucaLvReq: 2, parents: ['pink', 'blue'] },
      { id: 'black_velvet', nameZh: '黑绒月季', hex: '#1e1b4b', tier: 'Rare', sell: 48, source: '二阶自交', lucaLvReq: 2, parents: ['mauve', 'mauve'] }
    ]
  },
  {
    key: 'lily',
    nameZh: '百合',
    nameEn: 'Lily',
    icon: '⚜️',
    planetTag: '🌿 禾夏',
    colors: [
      { id: 'white', nameZh: '白色百合', hex: '#e2e8f0', tier: 'Base', sell: 2, source: '格连商店', lucaLvReq: 2, parents: null },
      { id: 'yellow', nameZh: '黄色百合', hex: '#facc15', tier: 'Base', sell: 2, source: '格连商店', lucaLvReq: 2, parents: null },
      { id: 'teal', nameZh: '青色百合', hex: '#14b8a6', tier: 'Base', sell: 2, source: '高山区域 (露卡Lv.13)', lucaLvReq: 13, parents: null },
      { id: 'golden', nameZh: '灿黄百合', hex: '#f59e0b', tier: 'Uncommon', sell: 12, source: '杂交培育', lucaLvReq: 2, parents: ['white', 'yellow'] },
      { id: 'mauve', nameZh: '紫霞百合', hex: '#a855f7', tier: 'Uncommon', sell: 12, source: '杂交培育', lucaLvReq: 13, parents: ['teal', 'teal'] },
      { id: 'black_velvet', nameZh: '黑绒百合', hex: '#1e1b4b', tier: 'Rare', sell: 48, source: '二阶自交', lucaLvReq: 13, parents: ['mauve', 'mauve'] }
    ]
  },
  {
    key: 'daisy',
    nameZh: '雏菊',
    nameEn: 'Daisy',
    icon: '🌼',
    planetTag: '🌿 禾夏',
    colors: [
      { id: 'white', nameZh: '白色雏菊', hex: '#e2e8f0', tier: 'Base', sell: 2, source: '格连商店', lucaLvReq: 2, parents: null },
      { id: 'yellow', nameZh: '黄色雏菊', hex: '#facc15', tier: 'Base', sell: 2, source: '格连商店', lucaLvReq: 2, parents: null },
      { id: 'teal', nameZh: '青色雏菊', hex: '#14b8a6', tier: 'Base', sell: 2, source: '高山区域 (露卡Lv.13)', lucaLvReq: 13, parents: null },
      { id: 'champagne', nameZh: '香槟雏菊', hex: '#fbcfe8', tier: 'Uncommon', sell: 12, source: '杂交培育', lucaLvReq: 2, parents: ['white', 'yellow'] },
      { id: 'lime', nameZh: '青夏雏菊', hex: '#84cc16', tier: 'Uncommon', sell: 12, source: '杂交培育', lucaLvReq: 13, parents: ['teal', 'teal'] },
      { id: 'violet', nameZh: '堇紫雏菊', hex: '#7c3aed', tier: 'Rare', sell: 48, source: '二阶杂交', lucaLvReq: 13, parents: ['champagne', 'lime'] }
    ]
  },
  {
    key: 'sunflower',
    nameZh: '向日葵',
    nameEn: 'Sunflower',
    icon: '🌻',
    planetTag: '🏜️ 塔法',
    colors: [
      { id: 'red', nameZh: '红色向日葵', hex: '#ef4444', tier: 'Base', sell: 2, source: '格连商店', lucaLvReq: 2, parents: null },
      { id: 'yellow', nameZh: '黄色向日葵', hex: '#facc15', tier: 'Base', sell: 2, source: '格连商店', lucaLvReq: 2, parents: null },
      { id: 'green', nameZh: '绿色向日葵', hex: '#22c55e', tier: 'Base', sell: 2, source: '高山区域 (露卡Lv.13)', lucaLvReq: 13, parents: null },
      { id: 'tangerine', nameZh: '炽橙向日葵', hex: '#f97316', tier: 'Uncommon', sell: 12, source: '杂交培育', lucaLvReq: 2, parents: ['red', 'yellow'] },
      { id: 'cream', nameZh: '奶黄向日葵', hex: '#fef08a', tier: 'Uncommon', sell: 12, source: '杂交培育', lucaLvReq: 13, parents: ['green', 'green'] },
      { id: 'pastel_pink', nameZh: '淡粉向日葵', hex: '#f9a8d4', tier: 'Rare', sell: 48, source: '二阶杂交', lucaLvReq: 13, parents: ['tangerine', 'cream'] }
    ]
  },
  {
    key: 'protea',
    nameZh: '帝王花',
    nameEn: 'King Protea',
    icon: '🌺',
    planetTag: '🏜️ 塔法',
    colors: [
      { id: 'white', nameZh: '白色帝王花', hex: '#e2e8f0', tier: 'Base', sell: 2, source: '格连商店', lucaLvReq: 2, parents: null },
      { id: 'purple', nameZh: '紫色帝王花', hex: '#9333ea', tier: 'Base', sell: 2, source: '格连商店', lucaLvReq: 2, parents: null },
      { id: 'red', nameZh: '红色帝王花', hex: '#dc2626', tier: 'Base', sell: 2, source: '高山区域 (露卡Lv.13)', lucaLvReq: 13, parents: null },
      { id: 'blush', nameZh: '奶桃帝王花', hex: '#fda4af', tier: 'Uncommon', sell: 12, source: '杂交培育', lucaLvReq: 2, parents: ['white', 'purple'] },
      { id: 'russet', nameZh: '瑰茶帝王花', hex: '#b45309', tier: 'Uncommon', sell: 12, source: '杂交培育', lucaLvReq: 13, parents: ['red', 'red'] },
      { id: 'sunset', nameZh: '炽霞帝王花', hex: '#ea580c', tier: 'Rare', sell: 48, source: '二阶自交', lucaLvReq: 13, parents: ['russet', 'russet'] }
    ]
  },
  {
    key: 'winter_adonis',
    nameZh: '冰凌花',
    nameEn: 'Winter Adonis',
    icon: '❄️',
    planetTag: '❄️ 沐雪H84',
    colors: [
      { id: 'white', nameZh: '白色冰凌花', hex: '#f1f5f9', tier: 'Base', sell: 2, source: '沐雪星屿 (禾夏H84)', lucaLvReq: 2, parents: null },
      { id: 'orange', nameZh: '橙色冰凌花', hex: '#fb923c', tier: 'Base', sell: 2, source: '沐雪星屿 (禾夏H84)', lucaLvReq: 2, parents: null },
      { id: 'red', nameZh: '红色冰凌花', hex: '#f87171', tier: 'Base', sell: 2, source: '沐雪星屿 (禾夏H84)', lucaLvReq: 2, parents: null },
      { id: 'peach', nameZh: '奶桃冰凌花', hex: '#fda4af', tier: 'Uncommon', sell: 12, source: '杂交培育', lucaLvReq: 2, parents: ['white', 'red'] },
      { id: 'cream', nameZh: '奶黄冰凌花', hex: '#fef08a', tier: 'Uncommon', sell: 12, source: '杂交培育', lucaLvReq: 2, parents: ['white', 'orange'] },
      { id: 'sky_blue', nameZh: '浅蓝冰凌花', hex: '#7dd3fc', tier: 'Rare', sell: 48, source: '二阶杂交', lucaLvReq: 2, parents: ['white', 'cream'] },
      { id: 'frostwhite', nameZh: '寒霜冰凌花', hex: '#bae6fd', tier: 'Rare', sell: 48, source: '三阶限定', lucaLvReq: 2, parents: ['white', 'sky_blue'] }
    ]
  },
  {
    key: 'bellflower',
    nameZh: '风铃草',
    nameEn: 'Bellflower',
    icon: '🔔',
    planetTag: '🌌 星海高价',
    colors: [
      { id: 'white', nameZh: '白色风铃草', hex: '#e2e8f0', tier: 'Base', sell: 2, source: '星屿 / 商店', lucaLvReq: 2, parents: null },
      { id: 'teal', nameZh: '青色风铃草', hex: '#14b8a6', tier: 'Base', sell: 2, source: '星屿探索', lucaLvReq: 2, parents: null },
      { id: 'yellow', nameZh: '黄色风铃草', hex: '#facc15', tier: 'Base', sell: 2, source: '星屿 / 商店', lucaLvReq: 2, parents: null },
      { id: 'coral', nameZh: '珊瑚风铃草', hex: '#fb7185', tier: 'Uncommon', sell: 12, source: '一阶自交', lucaLvReq: 2, parents: ['white', 'white'] },
      { id: 'sky_blue', nameZh: '天蓝风铃草', hex: '#38bdf8', tier: 'Uncommon', sell: 12, source: '一阶杂交', lucaLvReq: 2, parents: ['teal', 'yellow'] },
      { id: 'rose_pink', nameZh: '玫粉风铃草', hex: '#ec4899', tier: 'Rare', sell: 48, source: '二阶杂交', lucaLvReq: 2, parents: ['coral', 'yellow'] },
      { id: 'starlace', nameZh: '星漫风铃草', hex: '#6366f1', tier: 'Stellar', sell: 240, source: '三阶星耀', lucaLvReq: 2, parents: ['rose_pink', 'sky_blue'] }
    ]
  },
  {
    key: 'agapanthus',
    nameZh: '百子莲',
    nameEn: 'Agapanthus',
    icon: '💠',
    planetTag: '🌌 星海进阶',
    colors: [
      { id: 'blue', nameZh: '蓝色百子莲', hex: '#3b82f6', tier: 'Base', sell: 2, source: '星屿探索', lucaLvReq: 2, parents: null },
      { id: 'white', nameZh: '白色百子莲', hex: '#e2e8f0', tier: 'Base', sell: 2, source: '星屿探索', lucaLvReq: 2, parents: null },
      { id: 'purple', nameZh: '紫色百子莲', hex: '#9333ea', tier: 'Base', sell: 2, source: '星屿探索', lucaLvReq: 2, parents: null },
      { id: 'blue_ice', nameZh: '冰蓝百子莲', hex: '#7dd3fc', tier: 'Uncommon', sell: 12, source: '一阶杂交', lucaLvReq: 2, parents: ['blue', 'white'] },
      { id: 'baby_blue', nameZh: '晴空百子莲', hex: '#93c5fd', tier: 'Rare', sell: 48, source: '二阶杂交', lucaLvReq: 2, parents: ['blue_ice', 'white'] },
      { id: 'blush', nameZh: '绯红百子莲', hex: '#f472b6', tier: 'Uncommon', sell: 12, source: '一阶杂交', lucaLvReq: 2, parents: ['purple', 'white'] },
      { id: 'black_velvet', nameZh: '黑绒百子莲', hex: '#1e1b4b', tier: 'Rare', sell: 48, source: '二阶杂交', lucaLvReq: 2, parents: ['blush', 'purple'] }
    ]
  },
  {
    key: 'amaryllis',
    nameZh: '朱顶红',
    nameEn: 'Amaryllis',
    icon: '🌷',
    planetTag: '🌌 星海进阶',
    colors: [
      { id: 'red', nameZh: '红色朱顶红', hex: '#ef4444', tier: 'Base', sell: 2, source: '星屿探索', lucaLvReq: 2, parents: null },
      { id: 'white', nameZh: '白色朱顶红', hex: '#e2e8f0', tier: 'Base', sell: 2, source: '星屿探索', lucaLvReq: 2, parents: null },
      { id: 'orange', nameZh: '橙色朱顶红', hex: '#f97316', tier: 'Base', sell: 2, source: '星屿探索', lucaLvReq: 2, parents: null },
      { id: 'blush', nameZh: '柔粉朱顶红', hex: '#fda4af', tier: 'Uncommon', sell: 12, source: '一阶杂交', lucaLvReq: 2, parents: ['red', 'white'] },
      { id: 'canary', nameZh: '明黄朱顶红', hex: '#fde047', tier: 'Uncommon', sell: 12, source: '一阶杂交', lucaLvReq: 2, parents: ['orange', 'white'] },
      { id: 'lime', nameZh: '青柠朱顶红', hex: '#84cc16', tier: 'Rare', sell: 48, source: '二阶自交', lucaLvReq: 2, parents: ['canary', 'canary'] }
    ]
  },
  {
    key: 'canna',
    nameZh: '美人蕉',
    nameEn: 'Canna',
    icon: '🪷',
    planetTag: '🌌 星海进阶',
    colors: [
      { id: 'orange', nameZh: '橙色美人蕉', hex: '#f97316', tier: 'Base', sell: 2, source: '星屿探索', lucaLvReq: 2, parents: null },
      { id: 'red', nameZh: '红色美人蕉', hex: '#ef4444', tier: 'Base', sell: 2, source: '星屿探索', lucaLvReq: 2, parents: null },
      { id: 'yellow', nameZh: '黄色美人蕉', hex: '#facc15', tier: 'Base', sell: 2, source: '星屿探索', lucaLvReq: 2, parents: null },
      { id: 'blush', nameZh: '桃粉美人蕉', hex: '#fb7185', tier: 'Uncommon', sell: 12, source: '一阶杂交', lucaLvReq: 2, parents: ['orange', 'red'] },
      { id: 'saffron', nameZh: '藏红美人蕉', hex: '#f59e0b', tier: 'Uncommon', sell: 12, source: '一阶自交', lucaLvReq: 2, parents: ['yellow', 'yellow'] }
    ]
  }
];

// 自动为 10 大花种及其全部 62 个色阶注入真实游戏 WebP 图标路径（分包内资源，主包 0 增量）
FLOWER_SPECIES.forEach((sp) => {
  let repColor = sp.colors[sp.colors.length - 1];
  sp.colors.forEach((c) => {
    c.iconImg = '/subpackages/simulator/assets/flowers/' + sp.key + '_' + c.id + '.webp';
    if ((c.sell || 0) >= (repColor.sell || 0)) repColor = c;
  });
  sp.iconImg = repColor ? repColor.iconImg : '';
});

function getSpeciesByKey(speciesKey) {
  for (let i = 0; i < FLOWER_SPECIES.length; i++) {
    if (FLOWER_SPECIES[i].key === speciesKey) return FLOWER_SPECIES[i];
  }
  return FLOWER_SPECIES[0];
}

// 递归反推目标花色的完整培育路径（防环）
function buildBreedingPlan(speciesKey, targetColorId) {
  const sp = getSpeciesByKey(speciesKey);
  const colorMap = {};
  sp.colors.forEach((c) => { colorMap[c.id] = c; });

  const target = colorMap[targetColorId] || sp.colors[sp.colors.length - 1];
  const steps = [];
  const stepAdded = {};
  const baseSeedMap = {};
  const visiting = {};
  let maxLucaLvReq = target.lucaLvReq || 2;

  function expand(colorId) {
    const node = colorMap[colorId];
    if (!node) return;
    if ((node.lucaLvReq || 2) > maxLucaLvReq) {
      maxLucaLvReq = node.lucaLvReq;
    }
    if (!node.parents || node.parents.length < 2) {
      baseSeedMap[node.id] = node;
      return;
    }
    if (visiting[colorId] || stepAdded[colorId]) return;
    visiting[colorId] = true;

    const pA = node.parents[0];
    const pB = node.parents[1];
    expand(pA);
    if (pB !== pA) expand(pB);

    visiting[colorId] = false;
    stepAdded[colorId] = true;
    steps.push({
      stepNo: steps.length + 1,
      id: node.id,
      parentA: colorMap[pA],
      parentB: colorMap[pB],
      result: node,
      isSelfCross: pA === pB,
      lucaLvReq: node.lucaLvReq || 2
    });
  }

  expand(target.id);

  const baseSeeds = Object.keys(baseSeedMap).map((k) => baseSeedMap[k]);
  return {
    species: sp,
    target,
    steps,
    baseSeeds,
    maxLucaLvReq
  };
}

// 根据选中步骤与阵型模式生成 3×3 实操摆法
// mode: 'checkerboard' (2×2交错扩繁) | 'cross_focus' (单稀缺母株中心留空)
function buildFlowerLayout(step, mode) {
  const cells = [];
  if (!step || !step.parentA || !step.parentB) {
    for (let i = 0; i < 9; i++) {
      cells.push({ idx: i, kind: 'empty', title: '空位', sub: '留空长新芽', hex: '' });
    }
    return { cells, parentCount: 0, emptyCount: 9, desc: '' };
  }

  const a = step.parentA;
  const b = step.parentB;
  const isSelf = step.isSelfCross;
  let pattern;
  let desc;

  if (mode === 'cross_focus') {
    if (isSelf) {
      // 2株稀缺同色放中心与上方，周围7格空地等待自交出芽
      pattern = ['E', 'A', 'E', 'E', 'A', 'E', 'E', 'E', 'E'];
      desc = '最少只需 2 株相邻同色亲本，四周 7 格全留空；适合刚出 2 株过渡色时的冷启动。';
    } else {
      // 1株稀缺A居中，上下放B，其余6格全部与A和B同时相邻！
      pattern = ['E', 'B', 'E', 'E', 'A', 'E', 'E', 'B', 'E'];
      desc = '稀缺母株放中心，上下各放 1 株另一亲本，其余 6 个空位均同时紧邻双亲本。';
    }
  } else {
    if (isSelf) {
      // 棋盘对角 5 株自交，4 格空位全部被 2~4 株母株包围
      pattern = ['A', 'E', 'A', 'E', 'A', 'E', 'A', 'E', 'A'];
      desc = '5 株同色棋盘交错，4 个十字空位均被多株亲本紧邻，批量自交效率最高。';
    } else {
      // 双亲本 2×2 交错阵：左上(0,1)与左下(6,7)+右中(5) 覆盖 4 格高概率出芽区
      pattern = ['A', 'B', 'E', 'E', 'E', 'A', 'B', 'A', 'E'];
      desc = '两组双亲本交错摆布，中间与边角 4 格留空出芽；每格母株请留种勿频繁采摘。';
    }
  }

  let parentCount = 0;
  let emptyCount = 0;
  for (let i = 0; i < 9; i++) {
    const code = pattern[i];
    if (code === 'A') {
      parentCount++;
      cells.push({
        idx: i,
        kind: 'parentA',
        title: a.nameZh,
        sub: '🔒亲本勿摘',
        hex: a.hex,
        iconImg: a.iconImg || ''
      });
    } else if (code === 'B') {
      parentCount++;
      cells.push({
        idx: i,
        kind: 'parentB',
        title: b.nameZh,
        sub: '🔒亲本勿摘',
        hex: b.hex,
        iconImg: b.iconImg || ''
      });
    } else {
      emptyCount++;
      cells.push({
        idx: i,
        kind: 'empty',
        title: '留空出芽',
        sub: '→ ' + step.result.nameZh,
        hex: step.result.hex,
        iconImg: step.result.iconImg || ''
      });
    }
  }

  return { cells, parentCount, emptyCount, desc };
}

// 提取各花种最具收益价值的代表花色（供收益精算 Tab 对比）
function buildFlowerProfitCards() {
  const list = [];
  FLOWER_SPECIES.forEach((sp) => {
    let top = sp.colors[0];
    sp.colors.forEach((c) => {
      if ((c.sell || 0) >= (top.sell || 0)) top = c;
    });
    const plan = buildBreedingPlan(sp.key, top.id);
    const tierInfo = FLOWER_TIERS[top.tier] || FLOWER_TIERS.Base;
    list.push({
      speciesKey: sp.key,
      speciesName: sp.nameZh,
      icon: sp.icon,
      planetTag: sp.planetTag,
      colorId: top.id,
      nameZh: top.nameZh,
      hex: top.hex,
      iconImg: top.iconImg || '',
      tier: top.tier,
      tierLabel: tierInfo.label,
      tierCls: tierInfo.cls,
      sell: top.sell,
      stepsCount: plan.steps.length,
      maxLucaLvReq: plan.maxLucaLvReq,
      formulaShort: plan.steps.length > 0
        ? plan.steps[plan.steps.length - 1].parentA.nameZh + ' + ' + plan.steps[plan.steps.length - 1].parentB.nameZh
        : '基础花种'
    });
  });
  list.sort((a, b) => b.sell - a.sell || b.stepsCount - a.stepsCount);
  return list;
}

module.exports = {
  FLOWER_TIERS,
  FLOWER_SPECIES,
  getSpeciesByKey,
  buildBreedingPlan,
  buildFlowerLayout,
  buildFlowerProfitCards
};
