const {
  CROP_OPTIONS,
  LUCA_PLOT_STEPS,
  RADIANT_COLOR_META
} = require('../../data/cropData');
const {
  FLOWER_TIERS,
  FLOWER_SPECIES,
  getSpeciesByKey,
  buildBreedingPlan,
  buildFlowerLayout,
  buildFlowerProfitCards
} = require('../../data/flowerData');

const RADIANT_COLOR_ORDER = ['red', 'yellow', 'blue', 'purple', 'green_teal'];

function createEmptyGrid() {
  const arr = [];
  for (let i = 0; i < 9; i++) {
    arr.push({ type: 'empty', fert: 'none', grownNormal: false });
  }
  return arr;
}

function getAdjacentBoostFlowerCounts(g, sq) {
  const sqSet = {};
  sq.forEach((idx) => { sqSet[idx] = true; });
  const counts = {};
  for (let i = 0; i < 9; i++) {
    if (sqSet[i]) continue;
    const cell = g[i];
    if (!cell || cell.type !== 'boost_flower' || !cell.flowerColor) continue;
    const r = Math.floor(i / 3);
    const c = i % 3;
    let touches = false;
    for (let k = 0; k < sq.length; k++) {
      const sr = Math.floor(sq[k] / 3);
      const sc = sq[k] % 3;
      if (Math.abs(r - sr) <= 1 && Math.abs(c - sc) <= 1) {
        touches = true;
        break;
      }
    }
    if (touches) {
      counts[cell.flowerColor] = (counts[cell.flowerColor] || 0) + 1;
    }
  }
  return counts;
}

function buildFlowerBrushesView() {
  return RADIANT_COLOR_ORDER.map((colorKey) => {
    const meta = RADIANT_COLOR_META[colorKey];
    return {
      key: 'flower_' + colorKey,
      colorKey,
      label: meta.shortLabel,
      iconImg: meta.iconImg
    };
  });
}

function getDefaultTargetColorId(speciesKey) {
  const sp = getSpeciesByKey(speciesKey);
  let best = sp.colors[sp.colors.length - 1];
  sp.colors.forEach((c) => {
    if (c.parents && (c.sell || 0) >= (best.sell || 0)) {
      best = c;
    }
  });
  return best ? best.id : sp.colors[0].id;
}

Page({
  data: {
    // 顶部三段内部切换：crown(果王排布) | flower(花卉配种) | profit(收益精算)
    activeTab: 'crown',

    // ==================== 1. 果王九宫格模拟（新手三步 + 进阶冲焕彩 + 画笔折叠） ====================
    cropOptions: CROP_OPTIONS,
    selectedCropIndex: 0,
    currentCrop: CROP_OPTIONS[0],
    currentTargetIcon: CROP_OPTIONS[0].dreamcrownIconImg,
    radiantMode: false,
    crownStage: 3, // 1=丰硕 | 2=奇异 | 3=合果王
    crownSubLayout: 'stage3_2x2', // stage3_2x2 | stage3_3x3
    selectedRadiantId: 'base',
    crownVariantCards: [],
    selectedRadiantMeta: null,
    editExpanded: false,
    activePreset: 'stage3_2x2',
    plantBrushes: [
      { key: 'normal', icon: '🌱', label: '普通幼苗' },
      { key: 'plump', icon: '🎃', label: '丰硕母株' },
      { key: 'strange', icon: '🔮', label: '奇异母株' },
      { key: 'other_crop', icon: '🥕', label: '异种混栽' }
    ],
    toolBrushes: [
      { key: 'fert_quality', icon: '✨', label: '提质肥', tone: 'tb-quality' },
      { key: 'fert_yield', icon: '🌾', label: '硕果肥', tone: 'tb-yield' },
      { key: 'fert_fast', icon: '⚡', label: '速生肥', tone: 'tb-fast' },
      { key: 'empty', icon: '🧹', label: '铲除', tone: 'tb-empty' }
    ],
    plantBrushesView: [],
    flowerBrushesView: buildFlowerBrushesView(),
    rulesExpanded: false,
    fertilizerGuide: [
      {
        key: 'quality',
        badge: '✨ 精品提质肥',
        en: 'QualityPro',
        cls: 'fg-quality',
        compost: '食物 / 作物素材（高星产出更多）',
        effect: '提高高品质与丰硕 / 奇异 / 果王变异率',
        use: '刷丰硕、刷奇异、冲梦幻/焕彩果王首选（区分丰硕和奇异靠纯种/混种布局，不靠换肥料）'
      },
      {
        key: 'yield',
        badge: '🌾 硕果累累肥',
        en: 'YieldBoost',
        cls: 'fg-yield',
        compost: '枯萎植株（20株最划算）/ 杂草 / 植物木材',
        effect: '提高单株结多果产量，不提升变异与果王率',
        use: '适合小麦等 1 天速熟作物冲农学等级或常规量产卖钱'
      },
      {
        key: 'fast',
        badge: '⚡ 速生促根肥',
        en: 'FastGro · Lv.6解锁',
        cls: 'fg-fast',
        compost: '鱼类 / 赶海生物 / 昆虫素材',
        effect: '缩短多日作物生长时间（对 1 天作物无效）',
        use: '⚠️ 副作用：易变瘦小并大幅拉低变异与果王率，冲刺果王严禁使用！'
      }
    ],
    activeBrush: 'normal',
    lucaSliderLv: 11,
    farmPlotsLimit: 50,
    simDay: 1,
    crownHarvested: 0,
    radiantHarvested: 0,
    rawGrid: createEmptyGrid(),
    gridCellsView: [],
    diagnostic: { mode: 'incomplete', toneCls: 'diag-info', title: '', desc: '', showRadiantCta: false },
    replantBtnText: '🔄 留母株重播普通苗',

    // ==================== 2. 花卉配种规划器 ====================
    flowerSpeciesList: FLOWER_SPECIES.map((sp) => ({
      key: sp.key,
      nameZh: sp.nameZh,
      icon: sp.icon,
      iconImg: sp.iconImg || '',
      planetTag: sp.planetTag
    })),
    selectedSpeciesKey: 'rose',
    speciesScrollIntoView: '',
    flowerFromCrown: null,
    selectedSpeciesMeta: FLOWER_SPECIES[0],
    hybridColorOptions: [],
    selectedTargetColorId: 'black_velvet',
    breedingPlan: {
      target: null,
      steps: [],
      baseSeeds: [],
      maxLucaLvReq: 2,
      alpineBlocked: false
    },
    activeStepIdx: 0,
    layoutMode: 'checkerboard', // checkerboard | cross_focus
    flowerLayout: {
      cells: [],
      parentCount: 0,
      emptyCount: 0,
      desc: ''
    },
    friendWaterCount: 4, // 0..4 位访客/友邻协力浇水
    rainSnowFreeWater: false,
    flowerGoalMode: 'dye', // dye | sell
    flowerDyeCount: 1,
    flowerGoalSummary: '',

    // ==================== 3. 选菜与花价速查（方案 1） ====================
    profitMode: 'crops', // crops | flowers
    cropFilter: 'all', // all | shop | rare | single
    cropProfitList: [],
    flowerProfitList: buildFlowerProfitCards().map((item, idx) => Object.assign({}, item, {
      rankNo: idx + 1
    }))
  },

  onLoad() {
    this.applyPresetGrid('stage3_2x2');
    this.refreshFlowerPlanner(true);
    this.refreshProfitView();
  },

  // ==================== 顶部导航 & 分段切换 ====================
  onBackToClock() {
    const pages = getCurrentPages();
    if (pages.length > 1) {
      wx.navigateBack({ delta: 1 });
    } else {
      wx.reLaunch({ url: '/pages/index/index' });
    }
  },

  onOpenSnowfall() {
    wx.redirectTo({ url: '/subpackages/snowfall/pages/index/index' });
  },

  showHint(title, icon) {
    wx.showToast({
      title,
      icon: icon || 'none',
      duration: 2000
    });
  },

  onSwitchTab(e) {
    const tab = e.currentTarget.dataset.tab;
    if (!tab) return;
    this.setData({ activeTab: tab, flowerFromCrown: null });
    if (tab === 'flower') {
      const targetId = 'sp-' + this.data.selectedSpeciesKey;
      setTimeout(() => {
        this.setData({ speciesScrollIntoView: targetId });
      }, 60);
    }
  },

  // ==================== 露卡树等级滑块（三段共用） ====================
  computePlots(lv) {
    const n = Number(lv) || 2;
    for (let i = 0; i < LUCA_PLOT_STEPS.length; i++) {
      if (n >= LUCA_PLOT_STEPS[i].lv) return LUCA_PLOT_STEPS[i].plots;
    }
    return 30;
  },

  onLucaSliderChange(e) {
    const lv = Number(e.detail.value) || 2;
    this.setData({
      lucaSliderLv: lv,
      farmPlotsLimit: this.computePlots(lv)
    });
    this.refreshFlowerPlanner(false);
    this.refreshProfitView();
  },

  // ==================== 1. 果王排布逻辑（新手三步 + 进阶冲焕彩 + 折叠画笔） ====================
  toggleRulesCard() {
    this.setData({ rulesExpanded: !this.data.rulesExpanded });
  },

  onToggleEditBrushes() {
    const next = !this.data.editExpanded;
    let activeBrush = this.data.activeBrush;
    if (!this.data.radiantMode && activeBrush.indexOf('flower_') === 0) {
      activeBrush = 'normal';
    }
    this.setData({ editExpanded: next, activeBrush });
  },

  onToggleRadiantMode() {
    const nextMode = !this.data.radiantMode;
    const crop = CROP_OPTIONS[this.data.selectedCropIndex] || CROP_OPTIONS[0];
    if (nextMode) {
      const variants = crop.radiantVariants || [];
      let targetId = this.data.selectedRadiantId;
      const valid = variants.some((v) => v.id === targetId);
      if (!valid && variants.length > 0) {
        targetId = variants[0].id;
      }
      const target = variants.find((v) => v.id === targetId) || null;
      this.setData({
        radiantMode: true,
        selectedRadiantId: target ? target.id : 'base'
      });
      if (target) {
        this.applyRadiantGrid(target.colorKey);
      } else {
        this.applyPresetGrid('stage3_2x2');
      }
      this.showHint('已开启冲焕彩模式（耕种 Lv.12）');
    } else {
      let activeBrush = this.data.activeBrush;
      if (activeBrush.indexOf('flower_') === 0) activeBrush = 'normal';
      this.setData({
        radiantMode: false,
        activeBrush
      });
      const stage = this.data.crownStage;
      const preset = stage === 1 ? 'stage1_plump' : (stage === 2 ? 'stage2_strange' : this.data.crownSubLayout);
      this.applyPresetGrid(preset);
    }
  },

  onSelectCrownStage(e) {
    const stage = Number(e.currentTarget.dataset.stage) || 3;
    const preset = stage === 1 ? 'stage1_plump' : (stage === 2 ? 'stage2_strange' : this.data.crownSubLayout);
    this.setData({ crownStage: stage });
    this.applyPresetGrid(preset);
  },

  onSelectCrownSubLayout(e) {
    const layout = e.currentTarget.dataset.layout;
    if (layout !== 'stage3_2x2' && layout !== 'stage3_3x3') return;
    this.setData({ crownStage: 3, crownSubLayout: layout });
    this.applyPresetGrid(layout);
  },

  onSelectRadiantVariant(e) {
    const id = e.currentTarget.dataset.id;
    if (!id) return;
    const crop = CROP_OPTIONS[this.data.selectedCropIndex] || CROP_OPTIONS[0];
    this.setData({ selectedRadiantId: id });
    if (id === 'base') {
      this.applyPresetGrid('stage3_2x2');
      return;
    }
    const target = (crop.radiantVariants || []).find((v) => v.id === id);
    if (target) {
      this.applyRadiantGrid(target.colorKey);
    } else {
      this.applyPresetGrid('stage3_2x2');
    }
  },

  onCropChange(e) {
    const idx = Number(e.detail.value) || 0;
    this.switchCrownCrop(idx);
  },

  switchCrownCrop(idx) {
    const crop = CROP_OPTIONS[idx] || CROP_OPTIONS[0];
    if (this.data.radiantMode) {
      if (this.data.selectedRadiantId === 'base') {
        this.setData({ selectedCropIndex: idx });
        this.applyPresetGrid('stage3_2x2');
      } else {
        const first = (crop.radiantVariants && crop.radiantVariants[0]) || null;
        this.setData({
          selectedCropIndex: idx,
          selectedRadiantId: first ? first.id : 'base'
        });
        if (first) {
          this.applyRadiantGrid(first.colorKey);
        } else {
          this.applyPresetGrid('stage3_2x2');
        }
      }
    } else {
      // 切换作物时若格子上留着上一作物的焕彩果王，清掉其旧焕彩记录避免张冠李戴
      const g = this.data.rawGrid.map((c) => {
        if (c.type === 'dreamcrown_root' && c.radiantVariant) {
          return Object.assign({}, c, { radiantVariant: null });
        }
        return Object.assign({}, c);
      });
      this.setData({ selectedCropIndex: idx, rawGrid: g });
      this.refreshSimulatorView();
    }
  },

  onSelectBrush(e) {
    this.setData({ activeBrush: e.currentTarget.dataset.brush });
  },

  applyRadiantGrid(colorKey) {
    const g = createEmptyGrid();
    g[0] = { type: 'plump', fert: 'none', grownNormal: false };
    g[1] = { type: 'strange', fert: 'none', grownNormal: false };
    g[3] = { type: 'normal', fert: 'quality', grownNormal: false };
    g[4] = { type: 'normal', fert: 'quality', grownNormal: false };
    // 紧贴 2×2 果王阵外侧 4 格摆放对应色系成熟助长花
    [2, 5, 6, 7].forEach((idx) => {
      g[idx] = { type: 'boost_flower', flowerColor: colorKey, fert: 'none', grownNormal: false };
    });
    this.setData({ rawGrid: g, activePreset: 'radiant_' + colorKey });
    this.refreshSimulatorView();
  },

  applyPresetGrid(preset) {
    const g = createEmptyGrid();
    if (preset === 'stage1_plump') {
      for (let i = 0; i < 6; i++) {
        g[i] = { type: 'normal', fert: i < 4 ? 'quality' : 'none', grownNormal: false };
      }
    } else if (preset === 'stage2_strange') {
      [0, 1, 2].forEach((idx) => { g[idx] = { type: 'normal', fert: 'quality', grownNormal: false }; });
      [3, 4, 5].forEach((idx) => { g[idx] = { type: 'other_crop', fert: 'none', grownNormal: false }; });
    } else if (preset === 'stage3_2x2') {
      g[0] = { type: 'plump', fert: 'none', grownNormal: false };
      g[1] = { type: 'strange', fert: 'none', grownNormal: false };
      g[3] = { type: 'normal', fert: 'quality', grownNormal: false };
      g[4] = { type: 'normal', fert: 'quality', grownNormal: false };
    } else if (preset === 'stage3_3x3') {
      for (let k = 0; k < 9; k++) g[k] = { type: 'normal', fert: 'quality', grownNormal: false };
      g[4] = { type: 'plump', fert: 'none', grownNormal: false };
      g[3] = { type: 'strange', fert: 'none', grownNormal: false };
    }
    this.setData({ rawGrid: g, activePreset: preset });
    this.refreshSimulatorView();
  },

  onTapCell(e) {
    const idx = Number(e.currentTarget.dataset.idx);
    const g = this.data.rawGrid.map((c) => Object.assign({}, c));

    // 非编辑模式下：点巨型果王可直接收获重开；点普通格子温和提示点「自由编辑」
    if (!this.data.editExpanded) {
      if (g[idx].type === 'dreamcrown_root' || g[idx].type === 'dreamcrown_part') {
        this.onSmartReplant();
        return;
      }
      if (g[idx].type === 'boost_flower') {
        const cm = RADIANT_COLOR_META[g[idx].flowerColor] || RADIANT_COLOR_META.yellow;
        this.showHint(cm.label + '助长位 · 点「自由编辑」可换花色试错');
        return;
      }
      this.showHint('点右上角「✏️ 自由编辑」即可手动改格子');
      return;
    }

    const b = this.data.activeBrush;
    const isFertBrush = b === 'fert_quality' || b === 'fert_yield' || b === 'fert_fast';
    const isFlowerBrush = b.indexOf('flower_') === 0;

    // 若点击的是已融合的 2×2 巨型果王，先整体解除 4 格占用避免残留半截格子
    if (g[idx].type === 'dreamcrown_root' || g[idx].type === 'dreamcrown_part') {
      const rootIdx = g[idx].type === 'dreamcrown_root' ? idx : g[idx].rootIdx;
      const span = (g[rootIdx] && g[rootIdx].span2x2) || [idx];
      span.forEach((si) => {
        g[si] = { type: 'empty', fert: 'none', grownNormal: false };
      });
      if (b === 'empty' || isFertBrush) {
        this.setData({ rawGrid: g, activePreset: 'custom' });
        this.refreshSimulatorView();
        this.showHint('已收获巨型果王并腾出 2×2 空地');
        return;
      }
    }

    if (isFertBrush) {
      if (g[idx].type === 'empty') {
        this.showHint('请先种下幼苗再施肥（每株限施1种）');
        return;
      }
      if (g[idx].type === 'boost_flower') {
        this.showHint('助长花卉只需每日浇水，无需施作物肥');
        return;
      }
      const targetFert = b.replace('fert_', '');
      const nextFert = g[idx].fert === targetFert ? 'none' : targetFert;
      g[idx].fert = nextFert;
      if (nextFert === 'fast') {
        const crop = CROP_OPTIONS[this.data.selectedCropIndex] || CROP_OPTIONS[0];
        if (crop.growthDays <= 1) {
          this.showHint('⚠️ 速生肥对1天作物无效，且拉低果王/变异率！');
        } else {
          this.showHint('⚠️ 速生肥虽缩短熟期，但会大幅拉低变异与果王率');
        }
      }
    } else if (isFlowerBrush) {
      const colorKey = b.replace('flower_', '');
      g[idx] = { type: 'boost_flower', flowerColor: colorKey, fert: 'none', grownNormal: false };
    } else if (b === 'empty') {
      g[idx] = { type: 'empty', fert: 'none', grownNormal: false };
    } else {
      g[idx] = { type: b, fert: b === 'normal' ? 'quality' : 'none', grownNormal: false };
    }
    this.setData({ rawGrid: g, activePreset: 'custom' });
    this.refreshSimulatorView();
  },

  onClearGrid() {
    this.setData({
      rawGrid: createEmptyGrid(),
      simDay: 1,
      activePreset: 'custom',
      editExpanded: true
    });
    this.refreshSimulatorView();
  },

  analyzeGrid(g) {
    const counts = {
      normal: 0,
      normalFresh: 0,
      fertQuality: 0,
      fertYield: 0,
      fertFast: 0,
      plump: 0,
      strange: 0,
      other_crop: 0,
      boost_flower: 0,
      dreamcrown: 0,
      empty: 0
    };
    let giantCell = null;
    g.forEach((c) => {
      if (c.type === 'dreamcrown_root' || c.type === 'dreamcrown') {
        counts.dreamcrown++;
        if (!giantCell) giantCell = c;
      } else if (c.type !== 'dreamcrown_part') {
        counts[c.type] = (counts[c.type] || 0) + 1;
      }
      if (c.type === 'normal' && !c.grownNormal) counts.normalFresh++;
      if (c.type === 'normal' && c.fert === 'quality') counts.fertQuality++;
      if (c.type === 'normal' && c.fert === 'yield') counts.fertYield++;
      if (c.type === 'normal' && c.fert === 'fast') counts.fertFast++;
    });

    const blocks2x2 = [[0, 1, 3, 4], [1, 2, 4, 5], [3, 4, 6, 7], [4, 5, 7, 8]];
    const validSquares = [];
    const needReplantSquares = [];
    blocks2x2.forEach((sq) => {
      let hasP = false;
      let hasS = false;
      let normCnt = 0;
      let freshCnt = 0;
      sq.forEach((idx) => {
        if (g[idx].type === 'plump') hasP = true;
        if (g[idx].type === 'strange') hasS = true;
        if (g[idx].type === 'normal') {
          normCnt++;
          if (!g[idx].grownNormal) freshCnt++;
        }
      });
      if (hasP && hasS && normCnt === 2) {
        if (freshCnt >= 1) validSquares.push(sq);
        else needReplantSquares.push(sq);
      }
    });

    const crop = CROP_OPTIONS[this.data.selectedCropIndex] || CROP_OPTIONS[0];
    const variants = crop.radiantVariants || [];
    const targetRadiant = this.data.radiantMode && this.data.selectedRadiantId !== 'base'
      ? (variants.find((v) => v.id === this.data.selectedRadiantId) || null)
      : null;

    if (counts.dreamcrown > 0) {
      if (giantCell && giantCell.radiantVariant) {
        const rv = giantCell.radiantVariant;
        return {
          mode: 'success',
          toneCls: 'diag-radiant',
          title: '🌈 焕彩染色成功！诞生「' + rv.name + '」',
          desc: '由周围' + rv.colorLabel + '助长进阶！占 2×2 四格，参考售价 ' + crop.sellTintedCrown + ' 币（比基础梦幻果王多赚 ' + (crop.sellTintedCrown - crop.sellDreamcrown) + ' 币）。',
          showRadiantCta: false
        };
      }
      return {
        mode: 'success',
        toneCls: 'diag-gold',
        title: '👑 四合一融合成功！诞生「梦幻果王 · ' + crop.name + '」',
        desc: '已占据 2×2 四格，参考售价 ' + crop.sellDreamcrown + ' 币。点右侧「收获并重开一轮」可继续刷！',
        showRadiantCta: !this.data.radiantMode
      };
    }

    if (validSquares.length > 0) {
      if (counts.fertFast > 0) {
        return {
          mode: 'dreamcrown_ready',
          validSquares,
          toneCls: 'diag-warn',
          title: '⚠️ 检测到「速生促根肥」——果王概率已大幅暴跌！',
          desc: '速生肥容易让植株瘦小并拉低果王/变异率（且对 1 天作物无效），建议把幼苗改施「✨ 精品提质肥」。',
          showRadiantCta: false
        };
      }

      // 合并全部激活 2×2 判定区相邻的助长花色统计
      const adjColors = {};
      validSquares.forEach((sq) => {
        const cMap = getAdjacentBoostFlowerCounts(g, sq);
        Object.keys(cMap).forEach((ck) => {
          adjColors[ck] = (adjColors[ck] || 0) + cMap[ck];
        });
      });
      const adjColorKeys = Object.keys(adjColors);

      // 冲焕彩模式或格子上放了助长花时的精细诊断
      if (targetRadiant || adjColorKeys.length > 0) {
        if (targetRadiant) {
          const needKey = targetRadiant.colorKey;
          const needCnt = adjColors[needKey] || 0;
          if (needCnt > 0) {
            const siblings = variants
              .filter((v) => v.colorKey === needKey && v.id !== targetRadiant.id)
              .map((v) => v.shortName);
            const sibNote = siblings.length > 0 ? ('（同' + targetRadiant.colorShort + '系也有概率出「' + siblings.join('/') + '」）') : '';
            return {
              mode: 'dreamcrown_ready',
              validSquares,
              toneCls: 'diag-radiant',
              title: '🌈 焕彩染色阵就绪：目标「' + targetRadiant.name + '」',
              desc: '已紧邻 ' + needCnt + ' 株' + targetRadiant.colorLabel + ' + 2×2 果王阵，融合时高概率进阶焕彩（售 ' + crop.sellTintedCrown + ' 币）' + sibNote + '。需耕种 Lv.12。',
              showRadiantCta: false
            };
          }
          if (adjColorKeys.length === 0) {
            return {
              mode: 'dreamcrown_ready',
              validSquares,
              toneCls: 'diag-warn',
              title: '🌸 尚未摆放助长花——当前只会出基础梦幻果王',
              desc: '想出「' + targetRadiant.name + '」，需在 2×2 阵旁放「' + targetRadiant.colorLabel + '」（点上方目标卡可一键排好）。',
              showRadiantCta: false
            };
          }
          // 放了花，但花色和目标不一致
          const firstAdjKey = adjColorKeys[0];
          const adjMeta = RADIANT_COLOR_META[firstAdjKey];
          const matchedOthers = variants.filter((v) => adjColors[v.colorKey] > 0);
          if (matchedOthers.length === 0) {
            const supportedLabels = [];
            variants.forEach((v) => {
              if (supportedLabels.indexOf(v.colorShort) === -1) supportedLabels.push(v.colorShort);
            });
            return {
              mode: 'dreamcrown_ready',
              validSquares,
              toneCls: 'diag-warn',
              title: '⚠️ ' + crop.name + '没有「' + adjMeta.shortLabel + '」对应的焕彩款！',
              desc: crop.name + '的 4 款焕彩仅支持：' + supportedLabels.join(' / ') + '。当前放的' + adjMeta.label + '不会染色，请改放「' + targetRadiant.colorLabel + '」。',
              showRadiantCta: false
            };
          }
          return {
            mode: 'dreamcrown_ready',
            validSquares,
            toneCls: 'diag-warn',
            title: '⚠️ 旁放花色与目标「' + targetRadiant.shortName + '」不一致',
            desc: '目标需「' + targetRadiant.colorLabel + '」，但当前旁放的是「' + adjMeta.label + '」（会染出「' + matchedOthers.map((m) => m.shortName).join('/') + '」）。点上方目标卡可一键重排。',
            showRadiantCta: false
          };
        }

        // 未选中特定焕彩目标（比如处于基础模式或选了「梦幻」），但手动放了助长花
        const matchedAny = variants.filter((v) => adjColors[v.colorKey] > 0);
        if (matchedAny.length > 0) {
          return {
            mode: 'dreamcrown_ready',
            validSquares,
            toneCls: 'diag-radiant',
            title: '🌈 检测到周围助长花卉，有机会直出焕彩果王！',
            desc: '当前旁花可诱发：' + matchedAny.map((m) => m.name).join(' / ') + '（售 ' + crop.sellTintedCrown + ' 币，需耕种 Lv.12）。',
            showRadiantCta: false
          };
        }
        const firstKey = adjColorKeys[0];
        const firstMeta = RADIANT_COLOR_META[firstKey];
        const supported = [];
        variants.forEach((v) => {
          if (supported.indexOf(v.colorShort) === -1) supported.push(v.colorShort);
        });
        return {
          mode: 'dreamcrown_ready',
          validSquares,
          toneCls: 'diag-warn',
          title: '⚠️ 当前旁放的' + firstMeta.shortLabel + '无法给' + crop.name + '染色',
          desc: crop.name + '仅支持 ' + supported.join(' / ') + ' 助长焕彩；现在融合只会出基础梦幻果王（' + crop.sellDreamcrown + ' 币）。',
          showRadiantCta: false
        };
      }

      const fertNote = counts.fertYield > 0
        ? '注意：硕果累累肥只增加多果产量、不提升果王率，冲果王建议改施「✨ 精品提质肥」。'
        : '1丰硕 + 1奇异母株（用铲子移栽勿采摘）+ 2普通幼苗就位，幼苗成熟瞬间有概率四合一融合！（需耕种 Lv.6）';
      return {
        mode: 'dreamcrown_ready',
        validSquares,
        toneCls: 'diag-ok',
        title: '✅ 第 3 步：2×2 果王阵已就绪（激活 ' + validSquares.length + ' 个判定区）',
        desc: fertNote,
        showRadiantCta: false
      };
    }

    if (needReplantSquares.length > 0) {
      return {
        mode: 'need_replant',
        toneCls: 'diag-warn',
        title: '🌾 普通苗已成熟未触发融合，请重播幼苗',
        desc: '只收割成熟普通苗并重新播下幼苗（保留丰硕/奇异母株与助长花），点下方「🔄 留母株重播普通苗」再试一天！',
        showRadiantCta: false
      };
    }

    if (counts.normal >= 3 && counts.other_crop >= 3) {
      return {
        mode: 'strange_ready',
        toneCls: counts.fertFast > 0 ? 'diag-warn' : 'diag-info',
        title: counts.fertFast > 0 ? '⚠️ 奇异混种阵勿用速生肥！' : '🔮 第 2 步：奇异株异种混栽阵就绪',
        desc: counts.fertFast > 0
          ? '速生促根肥会拉低奇异变异率，请改用「✨ 精品提质肥」。'
          : '奇异靠「异种混栽」触发，搭配「✨ 精品提质肥」概率最高。出奇异株后用铲子挖起留作第 3 步母株！',
        showRadiantCta: false
      };
    }

    if (counts.normal >= 6) {
      return {
        mode: 'plump_ready',
        toneCls: counts.fertFast > 0 ? 'diag-warn' : 'diag-info',
        title: counts.fertFast > 0 ? '⚠️ 丰硕纯种阵勿用速生肥！' : '🎃 第 1 步：丰硕株同种扎堆阵就绪',
        desc: counts.fertFast > 0
          ? '速生促根肥会拉低丰硕变异率，请改用「✨ 精品提质肥」。'
          : '丰硕靠「同种密集扎堆」触发，搭配「✨ 精品提质肥」概率最高。出丰硕株后用铲子挖起留作第 3 步母株！',
        showRadiantCta: false
      };
    }

    return {
      mode: 'incomplete',
      toneCls: 'diag-info',
      title: '💡 排布指引',
      desc: this.data.radiantMode
        ? '在同一 2×2 四格放入「1丰硕 + 1奇异 + 2普通幼苗（提质肥）」，并在旁边紧邻放对应色系助长花即可冲焕彩果王。'
        : '点上方 ①②③ 可一键套用标准阵型；合 2×2 果王需：1丰硕母株 + 1奇异母株 + 2普通幼苗（施提质肥）。',
      showRadiantCta: false
    };
  },

  refreshSimulatorView() {
    const crop = CROP_OPTIONS[this.data.selectedCropIndex] || CROP_OPTIONS[0];
    const variants = crop.radiantVariants || [];
    const g = this.data.rawGrid;
    const gridCellsView = [];

    // 构建 5 款果王外观卡片（1 基础梦幻 + 4 焕彩）
    const selectedId = this.data.selectedRadiantId || 'base';
    const crownVariantCards = [
      {
        id: 'base',
        shortName: '梦幻果王',
        iconImg: crop.dreamcrownIconImg || crop.iconImg || '',
        tagText: '基础',
        tagStyle: 'background: #fef3c7; color: #92400e;',
        active: selectedId === 'base',
        activeStyle: 'border-color: #d97706; background: #fffbeb;'
      }
    ].concat(variants.map((rv) => ({
      id: rv.id,
      shortName: rv.shortName,
      iconImg: rv.iconImg,
      tagText: rv.colorShort,
      tagStyle: 'background: ' + rv.bgHex + '; color: ' + rv.textHex + ';',
      active: selectedId === rv.id,
      activeStyle: 'border-color: ' + rv.hex + '; background: ' + rv.bgHex + ';'
    })));

    let selectedRadiantMeta = null;
    if (selectedId !== 'base') {
      const found = variants.find((v) => v.id === selectedId);
      if (found) {
        const siblings = variants
          .filter((v) => v.colorKey === found.colorKey && v.id !== found.id)
          .map((v) => v.shortName);
        selectedRadiantMeta = Object.assign({}, found, {
          siblingHint: siblings.length > 0 ? ('（同色系也可能出「' + siblings.join('/') + '」）') : ''
        });
      }
    }

    const currentTargetIcon = (this.data.radiantMode && selectedRadiantMeta)
      ? selectedRadiantMeta.iconImg
      : (crop.dreamcrownIconImg || crop.iconImg || '');

    const fertMetaMap = {
      quality: { badge: '提质肥', cls: 'fert-tag-quality', sub: '✨精品提质肥' },
      yield: { badge: '硕果肥', cls: 'fert-tag-yield', sub: '🌾硕果累累肥' },
      fast: { badge: '速生肥', cls: 'fert-tag-fast', sub: '⚡速生促根肥' }
    };

    g.forEach((cell, idx) => {
      if (cell.type === 'dreamcrown_part') return;

      const col = (idx % 3) + 1;
      const row = Math.floor(idx / 3) + 1;
      let isGiant = false;
      let gridStyle = 'grid-column: ' + col + ' / span 1; grid-row: ' + row + ' / span 1;';
      let cellCls = '';
      let icon = '＋';
      let iconImg = '';
      let badgeIcon = '';
      let badgeStyle = '';
      let title = '空地';
      let titleStyle = '';
      let sub = this.data.editExpanded ? '点击种植' : '空地';
      const fMeta = fertMetaMap[cell.fert] || null;

      if (cell.type === 'normal') {
        icon = cell.grownNormal ? crop.icon : '🌱';
        iconImg = cell.grownNormal ? (crop.iconImg || '') : '';
        title = cell.grownNormal ? ('成熟' + crop.name) : (crop.name + '苗');
        sub = cell.grownNormal ? (cell.fert === 'yield' ? '多果可收割' : '可收割重播') : (fMeta ? fMeta.sub : '未施肥');
        cellCls = cell.grownNormal ? 'cell-grown' : 'cell-normal';
      } else if (cell.type === 'plump') {
        icon = crop.icon;
        iconImg = crop.plumpIconImg || crop.iconImg || '';
        badgeIcon = '丰硕';
        title = '丰硕' + crop.name;
        sub = '🔒铲子移栽';
        cellCls = 'cell-plump';
      } else if (cell.type === 'strange') {
        icon = '🔮';
        iconImg = crop.strangeIconImg || crop.iconImg || '';
        badgeIcon = '奇异';
        title = '奇异' + crop.name;
        sub = '🔒铲子移栽';
        cellCls = 'cell-strange';
      } else if (cell.type === 'other_crop') {
        icon = crop.otherIcon;
        iconImg = crop.otherIconImg || '';
        title = '混种' + crop.otherName;
        sub = '辅助诱变';
        cellCls = 'cell-other';
      } else if (cell.type === 'boost_flower') {
        const cm = RADIANT_COLOR_META[cell.flowerColor] || RADIANT_COLOR_META.yellow;
        icon = '🌸';
        iconImg = cm.iconImg;
        badgeIcon = '助长';
        badgeStyle = 'background: ' + cm.hex + '; color: #ffffff;';
        title = cm.shortLabel;
        titleStyle = 'color: ' + cm.textHex + ';';
        sub = '旁放染色';
        cellCls = 'cell-boost-flower';
        gridStyle += ' background: ' + cm.bgHex + '; border-color: ' + cm.borderHex + ';';
      } else if (cell.type === 'dreamcrown_root' || cell.type === 'dreamcrown') {
        isGiant = cell.type === 'dreamcrown_root';
        if (isGiant) {
          gridStyle = 'grid-column: ' + col + ' / span 2; grid-row: ' + row + ' / span 2;';
        }
        const rv = cell.radiantVariant || null;
        if (rv) {
          icon = '🌈';
          iconImg = rv.iconImg || crop.dreamcrownIconImg || '';
          badgeIcon = isGiant ? '🌈 2×2 焕彩果王' : '焕彩';
          badgeStyle = 'background: ' + rv.hex + '; color: #ffffff;';
          title = rv.name;
          titleStyle = 'color: ' + rv.textHex + ';';
          sub = '占 4 格 · 售 ' + crop.sellTintedCrown + ' 币（' + rv.colorShort + '助长）';
          cellCls = isGiant ? 'cell-crown cell-crown-2x2 cell-radiant-2x2' : 'cell-crown';
          gridStyle += ' background: linear-gradient(135deg, ' + rv.bgHex + ' 0%, #ffffff 55%, ' + rv.borderHex + ' 100%); border-color: ' + rv.hex + ';';
        } else {
          icon = '👑';
          iconImg = crop.dreamcrownIconImg || crop.iconImg || '';
          badgeIcon = isGiant ? '👑 2×2 梦幻果王' : '果王';
          title = '梦幻果王 · ' + crop.name;
          sub = '占 4 格 · 售 ' + crop.sellDreamcrown + ' 币';
          cellCls = isGiant ? 'cell-crown cell-crown-2x2' : 'cell-crown';
        }
      }

      const showFert = Boolean(fMeta) && cell.type !== 'empty' && cell.type !== 'boost_flower' && cell.type !== 'dreamcrown' && cell.type !== 'dreamcrown_root';
      gridCellsView.push({
        idx,
        isGiant,
        gridStyle,
        cellCls,
        icon,
        iconImg,
        badgeIcon,
        badgeStyle,
        title,
        titleStyle,
        sub,
        fertBadge: showFert ? fMeta.badge : '',
        fertCls: showFert ? fMeta.cls : ''
      });
    });

    const brushImgMap = {
      normal: crop.iconImg || '',
      plump: crop.plumpIconImg || '',
      strange: crop.strangeIconImg || '',
      other_crop: crop.otherIconImg || ''
    };
    const plantBrushesView = this.data.plantBrushes.map((b) => Object.assign({}, b, {
      iconImg: brushImgMap[b.key] || ''
    }));

    const diagnostic = this.analyzeGrid(g);
    const replantBtnText = diagnostic.mode === 'success' ? '🎉 收获并重开一轮' : '🔄 留母株重播普通苗';

    this.setData({
      currentCrop: crop,
      currentTargetIcon,
      crownVariantCards,
      selectedRadiantMeta,
      gridCellsView,
      plantBrushesView,
      diagnostic,
      replantBtnText
    });
  },

  onSimulateDawn() {
    const g = this.data.rawGrid.map((c) => Object.assign({}, c));
    const diag = this.analyzeGrid(g);
    const crop = CROP_OPTIONS[this.data.selectedCropIndex] || CROP_OPTIONS[0];
    const variants = crop.radiantVariants || [];
    let crownAdd = 0;
    let radiantAdd = 0;
    let msg = '请先摆好有效培育阵型';

    if (diag.mode === 'success') {
      this.showHint('已合出 2×2 巨型果王！点右侧按钮可收获重开一轮');
      return;
    }
    if (diag.mode === 'need_replant') {
      this.showHint('普通苗已成熟，请先点右侧「留母株重播普通苗」');
      return;
    }

    if (diag.mode === 'dreamcrown_ready') {
      let mergedSquare = null;
      let hadFastPenalty = false;
      for (let s = 0; s < diag.validSquares.length; s++) {
        const sq = diag.validSquares[s];
        let qualityCnt = 0;
        let fastCnt = 0;
        sq.forEach((idx) => {
          if (g[idx].type === 'normal' && g[idx].fert === 'quality') qualityCnt++;
          if (g[idx].type === 'normal' && g[idx].fert === 'fast') fastCnt++;
        });
        if (fastCnt > 0) hadFastPenalty = true;
        const chance = fastCnt > 0 ? 0.06 : (qualityCnt >= 2 ? 0.56 : (qualityCnt === 1 ? 0.38 : 0.24));
        if (Math.random() < chance) {
          mergedSquare = sq;
          break;
        }
      }

      if (mergedSquare) {
        // 判定是否因相邻助长花进阶为焕彩果王
        let chosenRadiant = null;
        const adjCounts = getAdjacentBoostFlowerCounts(g, mergedSquare);
        const matchingColors = Object.keys(adjCounts).filter((ck) =>
          variants.some((v) => v.colorKey === ck)
        );
        if (matchingColors.length > 0) {
          let chosenColorKey = matchingColors[0];
          const preferred = this.data.selectedRadiantMeta;
          if (preferred && adjCounts[preferred.colorKey] > 0) {
            chosenColorKey = preferred.colorKey;
          } else {
            matchingColors.forEach((ck) => {
              if (adjCounts[ck] > adjCounts[chosenColorKey]) chosenColorKey = ck;
            });
          }
          const flwCount = adjCounts[chosenColorKey] || 1;
          const tintChance = flwCount >= 3 ? 0.85 : (flwCount === 2 ? 0.72 : 0.55);
          if (Math.random() < tintChance) {
            const pool = variants.filter((v) => v.colorKey === chosenColorKey);
            if (pool.length === 1) {
              chosenRadiant = pool[0];
            } else if (pool.length > 1) {
              const targetInPool = preferred && pool.find((v) => v.id === preferred.id);
              if (targetInPool && Math.random() < 0.75) {
                chosenRadiant = targetInPool;
              } else {
                chosenRadiant = pool[Math.floor(Math.random() * pool.length)];
              }
            }
          }
        }

        const rootIdx = mergedSquare[0];
        mergedSquare.forEach((cellIdx, pos) => {
          if (pos === 0) {
            g[cellIdx] = {
              type: 'dreamcrown_root',
              fert: 'none',
              grownNormal: false,
              span2x2: mergedSquare.slice(),
              radiantVariant: chosenRadiant
            };
          } else {
            g[cellIdx] = { type: 'dreamcrown_part', fert: 'none', grownNormal: false, rootIdx };
          }
        });
        for (let i = 0; i < 9; i++) {
          if (g[i].type === 'normal') g[i].grownNormal = true;
        }
        crownAdd = 1;
        if (chosenRadiant) {
          radiantAdd = 1;
          msg = '🌈 焕彩染色成功！诞生「' + chosenRadiant.name + '」！';
        } else {
          msg = '🎉 四合一融合成功！诞生 2×2 梦幻果王！';
        }
      } else {
        for (let i = 0; i < 9; i++) {
          if (g[i].type === 'normal') g[i].grownNormal = true;
        }
        msg = hadFastPenalty
          ? '未融合！速生肥严重拉低果王率，请改施「精品提质肥」'
          : '今日未融合，点右侧「留母株重播普通苗」再刷一天';
      }
    } else if (diag.mode === 'plump_ready' || diag.mode === 'strange_ready') {
      const targetType = diag.mode === 'plump_ready' ? 'plump' : 'strange';
      let mutated = false;
      for (let i = 0; i < 9; i++) {
        if (g[i].type === 'normal') {
          const chance = g[i].fert === 'quality' ? 0.42 : (g[i].fert === 'fast' ? 0.06 : 0.20);
          if (!mutated && Math.random() < chance) {
            g[i] = { type: targetType, fert: 'none', grownNormal: false };
            mutated = true;
          } else {
            g[i].grownNormal = true;
          }
        }
      }
      msg = mutated
        ? ('✨ 成功产出' + (targetType === 'plump' ? '「丰硕」' : '「奇异」') + '母株！请用铲子挖起勿采摘！')
        : '普通株已成熟，可重播继续尝试（推荐施精品提质肥）';
    } else {
      this.showHint(msg);
      return;
    }

    this.setData({
      rawGrid: g,
      simDay: this.data.simDay + 1,
      crownHarvested: this.data.crownHarvested + crownAdd,
      radiantHarvested: this.data.radiantHarvested + radiantAdd
    });
    this.refreshSimulatorView();
    this.showHint(msg);
  },

  onSmartReplant() {
    const hasGiant = this.data.rawGrid.some((c) => c.type === 'dreamcrown_root' || c.type === 'dreamcrown');
    if (hasGiant) {
      if (this.data.radiantMode && this.data.selectedRadiantMeta) {
        this.applyRadiantGrid(this.data.selectedRadiantMeta.colorKey);
        this.showHint('已收获果王，保留助长花重开一轮！');
        return;
      }
      const targetPreset = this.data.crownSubLayout === 'stage3_3x3' ? 'stage3_3x3' : 'stage3_2x2';
      this.applyPresetGrid(targetPreset);
      this.showHint('已收获果王，并重新摆好果王阵！');
      return;
    }
    let cnt = 0;
    const g = this.data.rawGrid.map((c) => {
      if (c.type === 'normal') {
        cnt++;
        return { type: 'normal', fert: 'quality', grownNormal: false };
      }
      return Object.assign({}, c);
    });
    this.setData({ rawGrid: g });
    this.refreshSimulatorView();
    this.showHint(cnt > 0 ? ('已重播 ' + cnt + ' 株普通幼苗（提质肥），母株与花完好保留') : '当前无普通苗需重播');
  },

  // ==================== 2. 花卉配种规划器 ====================
  refreshFlowerPlanner(resetStepToLast) {
    const {
      selectedSpeciesKey,
      selectedTargetColorId,
      layoutMode,
      lucaSliderLv,
      friendWaterCount,
      rainSnowFreeWater,
      flowerGoalMode,
      flowerDyeCount
    } = this.data;

    const sp = getSpeciesByKey(selectedSpeciesKey);
    const hybridColorOptions = sp.colors
      .filter((c) => c.parents && c.parents.length >= 2)
      .map((c) => {
        const t = FLOWER_TIERS[c.tier] || FLOWER_TIERS.Uncommon;
        return Object.assign({}, c, {
          tierLabel: t.label,
          tierCls: t.cls
        });
      });

    let targetId = selectedTargetColorId;
    if (!hybridColorOptions.some((c) => c.id === targetId)) {
      targetId = getDefaultTargetColorId(sp.key);
    }

    const plan = buildBreedingPlan(sp.key, targetId);
    const stepCount = plan.steps.length;
    let activeStepIdx = resetStepToLast ? Math.max(0, stepCount - 1) : this.data.activeStepIdx;
    if (activeStepIdx >= stepCount) activeStepIdx = Math.max(0, stepCount - 1);

    const activeStep = plan.steps[activeStepIdx] || null;
    const flowerLayout = buildFlowerLayout(activeStep, layoutMode);
    const targetTier = FLOWER_TIERS[plan.target.tier] || FLOWER_TIERS.Uncommon;

    const targetWithMeta = Object.assign({}, plan.target, {
      tierLabel: targetTier.label,
      tierCls: targetTier.cls
    });

    const stepsView = plan.steps.map((s, idx) => Object.assign({}, s, {
      active: idx === activeStepIdx,
      opText: s.isSelfCross ? '同色自交' : '双色杂交'
    }));

    // 浇水与目标精算文案
    const waterNote = rainSnowFreeWater
      ? '雨雪天自动浇灌（今日省体力）'
      : ('单块 3×3 每日需浇 ' + flowerLayout.parentCount + ' 株母花 · 好友协力 ' + friendWaterCount + '/4 人');
    let flowerGoalSummary = '';
    if (flowerGoalMode === 'dye') {
      const need = flowerDyeCount * 30;
      const keepMothers = Math.max(4, flowerDyeCount * 3);
      flowerGoalSummary = '染 ' + flowerDyeCount + ' 种发型需 ' + need + ' 朵【' + plan.target.nameZh + '】（至少保留 ' + keepMothers + ' 株母花不采摘防退化；染发色绑定单发型请确认再染）。' + waterNote;
    } else {
      const sell10 = (plan.target.sell || 12) * 10;
      flowerGoalSummary = '单朵参考售 ' + plan.target.sell + ' 碎钱：留母花扩繁，每采摘 10 朵副株 ≈ ' + sell10 + ' 碎钱；种在果王旁还可将果王提价至 270~540 碎钱！' + waterNote;
    }

    this.setData({
      selectedSpeciesMeta: sp,
      hybridColorOptions,
      selectedTargetColorId: targetId,
      activeStepIdx,
      breedingPlan: {
        target: targetWithMeta,
        steps: stepsView,
        baseSeeds: plan.baseSeeds,
        maxLucaLvReq: plan.maxLucaLvReq,
        alpineBlocked: plan.maxLucaLvReq > lucaSliderLv
      },
      flowerLayout,
      flowerGoalSummary
    });
  },

  onSelectFlowerSpecies(e) {
    const key = e.currentTarget.dataset.key;
    if (!key) return;
    this.setData({
      selectedSpeciesKey: key,
      speciesScrollIntoView: 'sp-' + key,
      flowerFromCrown: null,
      selectedTargetColorId: getDefaultTargetColorId(key)
    });
    this.refreshFlowerPlanner(true);
  },

  onSelectTargetColor(e) {
    const id = e.currentTarget.dataset.id;
    if (!id) return;
    this.setData({ selectedTargetColorId: id });
    this.refreshFlowerPlanner(true);
  },

  onSelectBreedingStep(e) {
    const idx = Number(e.currentTarget.dataset.idx);
    if (isNaN(idx)) return;
    this.setData({ activeStepIdx: idx });
    this.refreshFlowerPlanner(false);
  },

  onSelectLayoutMode(e) {
    const mode = e.currentTarget.dataset.mode;
    if (!mode) return;
    this.setData({ layoutMode: mode });
    this.refreshFlowerPlanner(false);
  },

  onStepFriendWaterCount(e) {
    const delta = Number(e.currentTarget.dataset.delta) || 0;
    const next = Math.max(0, Math.min(4, this.data.friendWaterCount + delta));
    this.setData({ friendWaterCount: next });
    this.refreshFlowerPlanner(false);
  },

  onToggleRainSnowWater() {
    this.setData({ rainSnowFreeWater: !this.data.rainSnowFreeWater });
    this.refreshFlowerPlanner(false);
  },

  onSwitchFlowerGoal(e) {
    const mode = e.currentTarget.dataset.mode;
    if (!mode) return;
    this.setData({ flowerGoalMode: mode });
    this.refreshFlowerPlanner(false);
  },

  onStepFlowerDyeCount(e) {
    const delta = Number(e.currentTarget.dataset.delta) || 0;
    const next = Math.max(1, Math.min(10, this.data.flowerDyeCount + delta));
    this.setData({ flowerDyeCount: next });
    this.refreshFlowerPlanner(false);
  },

  onCopyBreedingPlan() {
    const { breedingPlan, selectedSpeciesMeta } = this.data;
    if (!breedingPlan || !breedingPlan.target) return;
    const stepLines = breedingPlan.steps.map(
      (s) => '步骤' + s.stepNo + '：' + s.parentA.nameZh + ' + ' + s.parentB.nameZh + ' → ' + s.result.nameZh
    ).join('\n');
    const alpineHint = breedingPlan.maxLucaLvReq >= 13 ? '（需露卡树 Lv.13 解锁高山花种）' : '（商店/星屿基础花即可起步）';
    const text =
      '🌸 【' + selectedSpeciesMeta.nameZh + ' → ' + breedingPlan.target.nameZh + '】配种路径' + alpineHint + '\n' +
      stepLines + '\n' +
      '💰 单朵参考价：' + breedingPlan.target.sell + ' 碎钱｜留空位出芽 + 最多 4 好友协力浇水 + 留母株防退化！';
    wx.setClipboardData({
      data: text,
      success: () => {
        this.showHint('配种公式已复制！', 'success');
      }
    });
  },

  onJumpToFlowerProfit() {
    this.setData({
      activeTab: 'profit',
      profitMode: 'flowers'
    });
  },

  // ==================== 3. 选菜与花价速查 ====================
  refreshProfitView() {
    const { cropFilter } = this.data;
    const allComputed = CROP_OPTIONS.map((c, rawIdx) => {
      const isShop = c.seedPrice !== null && c.seedPrice !== undefined;
      const lvMatch = (c.unlock || '').match(/Lv\.(\d+)/);
      const unlockOrder = lvMatch ? Number(lvMatch[1]) : (isShop ? 8 : (c.seedSourceTag === '友邻奖励' ? 12 : 10));

      return Object.assign({}, c, {
        rawIdx,
        isShop,
        unlockOrder,
        modeShortLabel: c.harvestMode === 'multi' ? ('多茬' + (c.harvestRounds || 3) + '轮·' + (c.growthDays || 2) + '天') : '1天速熟',
        modeCls: c.harvestMode === 'multi' ? 'mode-multi' : 'mode-single',
        seedText: isShop ? ('种子 ' + c.seedPrice + ' 币') : (c.seedSourceTag === '友邻奖励' ? '友邻事件获取' : '免费采集')
      });
    });

    const filtered = allComputed.filter((item) => {
      if (cropFilter === 'shop') return item.isShop;
      if (cropFilter === 'rare') return !item.isShop;
      if (cropFilter === 'single') return item.harvestMode === 'single';
      return true;
    });

    // 按解锁顺序（Lv.2 → Lv.6 → 星屿 → 友邻）排列，同级多茬优先
    filtered.sort((a, b) => {
      if (a.unlockOrder !== b.unlockOrder) return a.unlockOrder - b.unlockOrder;
      if (a.harvestMode !== b.harvestMode) return a.harvestMode === 'multi' ? -1 : 1;
      return a.rawIdx - b.rawIdx;
    });

    this.setData({ cropProfitList: filtered });
  },

  onQuickGuidePick(e) {
    const filter = e.currentTarget.dataset.filter || 'all';
    this.setData({
      profitMode: 'crops',
      cropFilter: filter
    });
    this.refreshProfitView();
    this.showHint(filter === 'single' ? '已筛出 5 种 1 天速熟冲级作物' : '已筛出 13 种商店可买作物');
  },

  onSwitchProfitMode(e) {
    const mode = e.currentTarget.dataset.mode;
    if (!mode) return;
    this.setData({ profitMode: mode });
  },

  onSelectCropFilter(e) {
    const val = e.currentTarget.dataset.val;
    if (!val) return;
    this.setData({ cropFilter: val });
    this.refreshProfitView();
  },

  onJumpToCrownCrop(e) {
    const idx = Number(e.currentTarget.dataset.idx);
    if (isNaN(idx)) return;
    this.setData({ activeTab: 'crown', flowerFromCrown: null });
    this.switchCrownCrop(idx);
    wx.pageScrollTo({ scrollTop: 0, duration: 220 });
    this.showHint('已切换目标作物至果王阵');
  },

  onJumpToFlowerBreeding(e) {
    const ds = e.currentTarget.dataset || {};
    const key = ds.species;
    const colorId = ds.color;
    if (!key) return;
    const flowerFromCrown = ds.fromCrown
      ? {
        crownName: ds.fromCrown,
        colorLabel: ds.colorLabel || '',
        flowerName: ds.hybridLabel || ''
      }
      : null;
    this.setData({
      activeTab: 'flower',
      selectedSpeciesKey: key,
      selectedTargetColorId: colorId || getDefaultTargetColorId(key),
      flowerFromCrown,
      speciesScrollIntoView: ''
    });
    this.refreshFlowerPlanner(true);
    wx.pageScrollTo({ scrollTop: 0, duration: 220 });
    // 等花卉页 scroll-view 渲染挂载后再定位到目标花种，避免被藏在右侧屏外
    setTimeout(() => {
      this.setData({ speciesScrollIntoView: 'sp-' + key });
    }, 80);
  },

  onBackToCrownFromFlower() {
    this.setData({ activeTab: 'crown' });
    wx.pageScrollTo({ scrollTop: 0, duration: 220 });
  },

  onShareAppMessage() {
    return {
      title: '种星手帐 · 果王排布 / 10大花卉配种与选菜花价速查',
      path: '/subpackages/simulator/pages/index/index'
    };
  },

  onShareTimeline() {
    return {
      title: '种星手帐 · 果王杂交、花卉配种树与选菜花价速查'
    };
  }
});
