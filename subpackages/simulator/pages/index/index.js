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

const {
  cell, createEmptyGrid, presetGrid, freshLayout, coordinate, adjacentFlowers, isCrown, growthDays,
  normalFert, uniqueCells, planGrid, settleDay
} = require('../../utils/crownGrid');

function emptyCellHint(editing, brush) {
  if (!editing) return '需开启编辑';
  if (brush.indexOf('fert_') === 0) return '请先种苗';
  if (brush === 'empty') return '已是空地';
  if (brush.indexOf('flower_') === 0) return '点击放花';
  return '点击种植';
}

function activeExample(data) {
  if (data.radiantMode) {
    const target = data.currentCrop.radiantVariants.find(v => v.id === data.selectedRadiantId);
    return target ? 'radiant_' + target.colorKey : 'stage3_2x2';
  }
  if (data.crownStage === 1) return 'stage1_plump';
  if (data.crownStage === 2) return 'stage2_strange';
  return data.crownSubLayout;
}

function layoutKey(data) {
  return data.radiantMode ? 'variant_' + data.selectedRadiantId : activeExample(data);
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
        effect: '模拟中提高变异与融合概率',
        use: '示例中的普通苗默认使用提质肥，可在自由编辑里切换或取消'
      },
      {
        key: 'yield',
        badge: '🌾 硕果累累肥',
        en: 'YieldBoost',
        cls: 'fg-yield',
        compost: '枯萎植株（20株最划算）/ 杂草 / 植物木材',
        effect: '模拟中不增加变异与融合概率',
        use: '用来标记增产用途，模拟器不计算多果产量'
      },
      {
        key: 'fast',
        badge: '⚡ 速生促根肥',
        en: 'FastGro · Lv.6解锁',
        cls: 'fg-fast',
        compost: '鱼类 / 赶海生物 / 昆虫素材',
        effect: '模拟中首熟时间缩短 1 天，最短仍为 1 天',
        use: '仅降低施肥苗的模拟变异概率和所在判定区的模拟融合概率'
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
    replantBtnText: '暂无可重播的苗',
    canReplant: false,
    canAdvance: false,
    canUndo: false,
    reuseLayout: null,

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
    // 草稿只跟随当前页面实例，按作物分开，不写入本地存储。
    this._rounds = {};
    this._drafts = {};
    this._undo = null;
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
    this.setData({ editExpanded: !this.data.editExpanded });
    this.refreshSimulatorView();
  },

  // 网格和草稿只做不可变更新，撤销只需保存上一步引用，不累计操作历史。
  roundSnapshot() {
    const {
      rawGrid, activePreset, crownStage, crownSubLayout, radiantMode, selectedRadiantId,
      simDay, crownHarvested, radiantHarvested, reuseLayout, editExpanded, activeBrush
    } = this.data;
    return {
      rawGrid, activePreset, crownStage, crownSubLayout, radiantMode, selectedRadiantId,
      simDay, crownHarvested, radiantHarvested, reuseLayout, editExpanded, activeBrush
    };
  },

  changeGrid(patch, drafts = this._drafts) {
    this._undo = { round: this.roundSnapshot(), drafts: this._drafts };
    this._drafts = drafts;
    this.setData(patch);
    this.refreshSimulatorView();
  },

  onUndoGrid() {
    if (!this._undo) return;
    const { round, drafts } = this._undo;
    this._undo = null;
    this._drafts = drafts;
    this.setData(round);
    this.refreshSimulatorView();
    this.showHint('已撤销上一步');
  },

  switchLayout(patch) {
    const current = this.data;
    const next = { ...current, ...patch };
    const from = layoutKey(current);
    const to = layoutKey(next);
    if (from === to) return;
    const drafts = {
      ...this._drafts,
      [from]: {
        rawGrid: current.rawGrid, activePreset: current.activePreset, reuseLayout: current.reuseLayout
      }
    };
    const preset = activeExample(next);
    const layout = drafts[to] || { rawGrid: presetGrid(preset), activePreset: preset, reuseLayout: null };
    this.changeGrid({ ...patch, ...layout }, drafts);
  },

  onToggleRadiantMode() {
    if (this.data.radiantMode) {
      const activeBrush = this.data.activeBrush.indexOf('flower_') === 0 ? 'normal' : this.data.activeBrush;
      this.switchLayout({ radiantMode: false, activeBrush });
      return;
    }
    const variants = this.data.currentCrop.radiantVariants;
    const restoreBase = this.data.selectedRadiantId === 'base' && this._drafts.variant_base;
    const selected = restoreBase ? null : variants.find(v => v.id === this.data.selectedRadiantId) || variants[0];
    this.switchLayout({ radiantMode: true, selectedRadiantId: selected ? selected.id : 'base' });
  },

  onSelectCrownStage(e) {
    const stage = Number(e.currentTarget.dataset.stage);
    if (![1, 2, 3].includes(stage)) return;
    this.switchLayout({ crownStage: stage });
  },

  onSelectCrownSubLayout(e) {
    const layout = e.currentTarget.dataset.layout;
    if (layout !== 'stage3_2x2' && layout !== 'stage3_3x3') return;
    this.switchLayout({ crownStage: 3, crownSubLayout: layout });
  },

  onSelectRadiantVariant(e) {
    const id = e.currentTarget.dataset.id;
    if (id !== 'base' && !this.data.currentCrop.radiantVariants.some(v => v.id === id)) return;
    this.switchLayout({ selectedRadiantId: id });
  },

  onCropChange(e) {
    this.switchCrownCrop(Number(e.detail.value));
  },

  switchCrownCrop(idx) {
    const crop = CROP_OPTIONS[idx];
    if (!crop || idx === this.data.selectedCropIndex) return;
    const current = this.data;
    this._rounds[current.currentCrop.key] = {
      round: this.roundSnapshot(), drafts: this._drafts, undo: this._undo
    };
    const saved = this._rounds[crop.key];
    this._drafts = saved ? saved.drafts : {};
    this._undo = saved ? saved.undo : null;
    if (saved) {
      this.setData({ selectedCropIndex: idx, ...saved.round });
    } else {
      const first = crop.radiantVariants[0];
      const selectedRadiantId = current.radiantMode && current.selectedRadiantId !== 'base' && first
        ? first.id : 'base';
      const preset = activeExample({ ...current, currentCrop: crop, selectedRadiantId });
      const reuse = !current.radiantMode && !current.reuseLayout;
      this.setData({
        selectedCropIndex: idx, selectedRadiantId,
        rawGrid: reuse ? freshLayout(current.rawGrid) : presetGrid(preset),
        activePreset: reuse ? current.activePreset : preset, reuseLayout: null,
        simDay: 1, crownHarvested: 0, radiantHarvested: 0
      });
    }
    this.refreshSimulatorView();
  },

  onSelectBrush(e) {
    const activeBrush = e.currentTarget.dataset.brush;
    if (activeBrush === this.data.activeBrush) return;
    this.setData({ activeBrush });
    this.refreshSimulatorView();
  },

  applyPresetGrid(preset) {
    this.setData({ rawGrid: presetGrid(preset), activePreset: preset, reuseLayout: null });
    this.refreshSimulatorView();
  },

  onApplyExample() {
    const preset = activeExample(this.data);
    this.changeGrid({ rawGrid: presetGrid(preset), activePreset: preset, reuseLayout: null });
    this.showHint('已重套示例，可撤销');
  },

  onTapCell(e) {
    const idx = Number(e.currentTarget.dataset.idx);
    const { rawGrid, editExpanded, activeBrush, radiantMode } = this.data;
    const current = rawGrid[idx];
    if (!current) return;
    if (isCrown(current)) {
      this.showHint('请用下方「收获果王」腾出四格');
      return;
    }
    if (!editExpanded) {
      const hint = current.type === 'boost_flower' ? RADIANT_COLOR_META[current.flowerColor].label + ' · ' : '';
      this.showHint(hint + '点「自由编辑」后可修改格子');
      return;
    }

    let next;
    if (activeBrush.indexOf('fert_') === 0) {
      if (current.type !== 'normal' || current.grownNormal) {
        this.showHint('只能给未成熟的普通苗施肥');
        return;
      }
      const fert = activeBrush.slice(5);
      next = { ...current, fert: current.fert === fert ? 'none' : fert };
    } else if (activeBrush.indexOf('flower_') === 0) {
      const flowerColor = activeBrush.slice(7);
      if (!radiantMode || !RADIANT_COLOR_META[flowerColor]) return;
      next = { ...cell('boost_flower'), flowerColor };
    } else {
      if (activeBrush === current.type && !current.grownNormal) return;
      next = cell(activeBrush);
    }

    const grid = rawGrid.slice();
    grid[idx] = next;
    const reuse = this.data.reuseLayout;
    this.changeGrid({
      rawGrid: grid, activePreset: 'custom',
      reuseLayout: reuse && reuse.indices.includes(idx) ? null : reuse
    });
  },

  onClearGrid() {
    if (this.data.rawGrid.every(c => c.type === 'empty') && !this.data.reuseLayout) return;
    this.changeGrid({
      rawGrid: createEmptyGrid(), activePreset: 'custom', reuseLayout: null,
      editExpanded: true, activeBrush: 'normal'
    });
    this.showHint('已清空布局，保留本轮天数和计数');
  },

  onResetRound() {
    const preset = activeExample(this.data);
    this.changeGrid({
      rawGrid: presetGrid(preset), activePreset: preset, reuseLayout: null, editExpanded: false,
      activeBrush: 'normal', simDay: 1, crownHarvested: 0, radiantHarvested: 0
    }, {});
    this.showHint('已重置' + this.data.currentCrop.name + '本轮模拟，可撤销');
  },

  analyzeGrid(g) {
    const plan = planGrid(g);
    const { mode, replant } = plan;
    const crop = CROP_OPTIONS[this.data.selectedCropIndex];
    const base = { mode, replant, showRadiantCta: false, toneCls: 'diag-info' };
    if (mode === 'success') {
      const { radiantVariant, sellPrice } = plan.giant;
      return {
        ...base,
        toneCls: radiantVariant ? 'diag-radiant' : 'diag-gold',
        title: radiantVariant ? '🌈 焕彩融合成功 · ' + radiantVariant.name : '👑 梦幻果王 · ' + crop.name,
        desc: '参考售价 ' + sellPrice + ' 币。收获只腾出果王占用的四格，其他格子保持不变。',
        showRadiantCta: !this.data.radiantMode
      };
    }
    if (mode === 'need_replant') {
      return {
        ...base,
        toneCls: 'diag-warn',
        title: '本次判定已结束，请重播成熟的普通苗',
        desc: '可重播 ' + replant.map(coordinate).join('、') + '。新苗未施肥，母株、异种和花保留。'
      };
    }
    if (mode === 'incomplete') {
      const reuse = this.data.reuseLayout;
      const guidance = this.data.radiantMode
        ? '同一 2×2 内放入丰硕、奇异母株各 1 株和 2 株普通苗，再在旁边放对应花色。'
        : '可点「重套示例」恢复当前摆法，或用「自由编辑」调整格子。';
      return {
        ...base,
        title: reuse ? '已收获果王，原来的四格已腾空' : '还没有可判定的区域',
        desc: reuse ? '点「沿用四格摆法」可恢复这四格的母株、幼苗和配肥，周围格子不变。'
          : plan.separated ? '混栽需要相邻。把异种移到普通苗的上下、左右或斜角。' : guidance
      };
    }
    if (mode === 'plump_ready' || mode === 'strange_ready') {
      const fast = normalFert(g, plan.growing, 'fast');
      const mixed = mode === 'strange_ready';
      return {
        ...base,
        toneCls: fast.length ? 'diag-warn' : 'diag-info',
        title: mixed ? '🔮 奇异混栽 · ' + plan.growing.length + ' 株普通苗与异种相邻'
          : '🎃 丰硕培育 · ' + plan.growing.length + ' 株普通苗生长中',
        desc: '每株仅在首次成熟时判定一次。' +
          (fast.length ? fast.map(coordinate).join('、') + ' 的速生肥降低该株模拟变异概率。' : '')
      };
    }

    const { validSquares } = plan;
    const positions = uniqueCells(validSquares);
    const fast = normalFert(g, positions, 'fast');
    const highYield = normalFert(g, positions, 'yield');
    const colors = adjacentFlowers(g, positions);
    const variants = crop.radiantVariants;
    const target = this.data.radiantMode && variants.find(v => v.id === this.data.selectedRadiantId);
    let title = '果王阵就绪 · ' + validSquares.length + ' 个判定区';
    let toneCls = 'diag-ok';
    const notes = [];
    if (target) {
      const count = colors[target.colorKey] || 0;
      if (count) {
        title = '🌈 ' + target.name + ' · ' + validSquares.length + ' 个判定区';
        toneCls = 'diag-radiant';
        notes.push('相邻有 ' + count + ' 株' + target.colorLabel + '，融合时按各区的花单独判定染色。');
      } else {
        toneCls = 'diag-warn';
        notes.push('目标「' + target.shortName + '」缺少相邻的' + target.colorLabel + '，可换花或重套示例。');
      }
    } else if (Object.keys(colors).length) {
      const matches = variants.filter(v => colors[v.colorKey]);
      toneCls = matches.length ? 'diag-radiant' : 'diag-warn';
      notes.push(matches.length ? '相邻花色可模拟染出' + matches.map(v => v.shortName).join('、') + '。'
        : '旁边的花色与' + crop.name + '的焕彩款不匹配。');
    }
    if (fast.length) {
      const affected = validSquares.filter(sq => fast.some(i => sq.includes(i)));
      const zones = affected.map(sq => coordinate(sq[0]) + '–' + coordinate(sq[3]));
      toneCls = 'diag-warn';
      title = '速生肥影响 ' + affected.length + '/' + validSquares.length + ' 个判定区';
      notes.push(fast.map(coordinate).join('、') + ' 的速生肥降低 ' + affected.length +
        ' 个区域的模拟融合概率（' + zones.join('、') + '）。');
    }
    if (highYield.length) {
      notes.push(highYield.map(coordinate).join('、') + ' 的硕果肥不增加模拟融合概率。');
    }
    if (!notes.length) notes.push('每个 2×2 区域含丰硕、奇异母株各 1 株和 2 株普通作物。有新苗成熟时判定融合。');
    return { ...base, validSquares, title, toneCls, desc: notes.join('') };
  },

  refreshSimulatorView() {
    const crop = CROP_OPTIONS[this.data.selectedCropIndex] || CROP_OPTIONS[0];
    const variants = crop.radiantVariants || [];
    const g = this.data.rawGrid;
    const gridCellsView = [];
    const diagnostic = this.analyzeGrid(g);
    const harvest = diagnostic.mode === 'success';
    const hasCandidates = !harvest && diagnostic.mode !== 'incomplete';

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
      quality: { badge: '提质肥', cls: 'fert-tag-quality' },
      yield: { badge: '硕果肥', cls: 'fert-tag-yield' },
      fast: { badge: '速生肥', cls: 'fert-tag-fast' }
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
      let sub = emptyCellHint(this.data.editExpanded, this.data.activeBrush);
      const fMeta = fertMetaMap[cell.fert] || null;

      if (cell.type === 'normal') {
        icon = cell.grownNormal ? crop.icon : '🌱';
        iconImg = cell.grownNormal ? (crop.iconImg || '') : '';
        title = cell.grownNormal ? ('成熟' + crop.name) : (crop.name + '苗');
        const days = growthDays(crop, cell);
        const progress = (cell.age || 0) >= days ? '次日成熟' : '生长 ' + (cell.age || 0) + '/' + days + ' 天';
        sub = progress;
        if (cell.grownNormal) {
          sub = diagnostic.replant.includes(idx) ? '可重播' : (hasCandidates ? '阵外已熟' : '已成熟');
        }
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
          sub = '占 4 格 · 售 ' + cell.sellPrice + ' 币（' + rv.colorShort + '助长）';
          cellCls = isGiant ? 'cell-crown cell-crown-2x2 cell-radiant-2x2' : 'cell-crown';
          gridStyle += ' background: linear-gradient(135deg, ' + rv.bgHex + ' 0%, #ffffff 55%, ' + rv.borderHex + ' 100%); border-color: ' + rv.hex + ';';
        } else {
          icon = '👑';
          iconImg = crop.dreamcrownIconImg || crop.iconImg || '';
          badgeIcon = isGiant ? '👑 2×2 梦幻果王' : '果王';
          title = '梦幻果王 · ' + crop.name;
          sub = '占 4 格 · 售 ' + cell.sellPrice + ' 币';
          cellCls = isGiant ? 'cell-crown cell-crown-2x2' : 'cell-crown';
        }
      }

      const showFert = Boolean(fMeta) && cell.type !== 'empty' && cell.type !== 'boost_flower' && cell.type !== 'dreamcrown' && cell.type !== 'dreamcrown_root';
      gridCellsView.push({
        idx,
        coord: coordinate(idx),
        ariaLabel: [coordinate(idx), title, sub, showFert ? fMeta.badge : ''].join(' '),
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

    const count = diagnostic.replant.length;
    let replantBtnText = hasCandidates ? '阵内暂无成熟苗' : '暂无可重播的苗';
    if (count) replantBtnText = '重播 ' + count + ' 株成熟苗';
    if (harvest) replantBtnText = '收获果王（四格）';

    this.setData({
      currentCrop: crop,
      currentTargetIcon,
      crownVariantCards,
      selectedRadiantMeta,
      gridCellsView,
      plantBrushesView,
      diagnostic,
      replantBtnText,
      canUndo: !!this._undo,
      canAdvance: diagnostic.mode.endsWith('_ready'),
      canReplant: harvest || count > 0
    });
  },

  onSimulateDawn() {
    const { rawGrid, currentCrop, radiantMode, selectedRadiantMeta } = this.data;
    const plan = planGrid(rawGrid);
    if (!plan.growing) {
      const hints = {
        success: '请先收获果王',
        need_replant: '本批已成熟，请先重播',
        incomplete: '请先摆好培育区域'
      };
      this.showHint(hints[plan.mode]);
      return;
    }

    const { grid, outcome } = settleDay(rawGrid, currentCrop, plan,
      radiantMode ? selectedRadiantMeta : null, Math.random);
    const crown = outcome === 'radiant' || outcome === 'crown';
    // 结算后不提供回退抽取。收获、重播和编辑各自可以撤销一步。
    this._undo = null;
    this.setData({
      rawGrid: grid,
      simDay: this.data.simDay + 1,
      crownHarvested: this.data.crownHarvested + (crown ? 1 : 0),
      radiantHarvested: this.data.radiantHarvested + (outcome === 'radiant' ? 1 : 0)
    });
    this.refreshSimulatorView();
    const messages = {
      growing: '幼苗还在生长，继续模拟次日',
      miss: this.data.canAdvance ? '今日未变异，还有幼苗在生长' : '本批已成熟，可重播普通苗',
      plump: '培育出丰硕母株',
      strange: '培育出奇异母株',
      crown: '融合成功，获得梦幻果王',
      radiant: '融合成功，获得焕彩果王'
    };
    this.showHint(messages[outcome]);
  },

  onSmartReplant() {
    const grid = this.data.rawGrid.slice();
    const { giant, replant } = planGrid(grid);
    if (giant) {
      const indices = giant.span2x2 || [grid.indexOf(giant)];
      indices.forEach(i => { grid[i] = cell('empty'); });
      this.changeGrid({
        rawGrid: grid, activePreset: 'custom',
        reuseLayout: giant.layout ? { indices, cells: giant.layout } : null
      });
      this.showHint('果王已收获，周围格子已保留');
      return;
    }
    if (!replant.length) {
      this.showHint('暂无可重播的成熟普通苗');
      return;
    }
    replant.forEach(i => { grid[i] = cell('normal'); });
    this.changeGrid({ rawGrid: grid, activePreset: 'custom' });
    this.showHint('已重播 ' + replant.length + ' 株普通苗，新苗未施肥');
  },

  onReuseLayout() {
    const { rawGrid, reuseLayout } = this.data;
    if (!reuseLayout || reuseLayout.indices.some(i => rawGrid[i].type !== 'empty')) return;
    const grid = rawGrid.slice();
    reuseLayout.indices.forEach((idx, pos) => { grid[idx] = reuseLayout.cells[pos]; });
    this.changeGrid({ rawGrid: grid, activePreset: 'custom', reuseLayout: null });
    this.showHint('已沿用原四格摆法和配肥');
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
