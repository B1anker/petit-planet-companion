const { CROP_OPTIONS, LUCA_PLOT_STEPS } = require('../../data/cropData');
const {
  FLOWER_TIERS,
  FLOWER_SPECIES,
  getSpeciesByKey,
  buildBreedingPlan,
  buildFlowerLayout,
  buildFlowerProfitCards
} = require('../../data/flowerData');

function createEmptyGrid() {
  const arr = [];
  for (let i = 0; i < 9; i++) {
    arr.push({ type: 'empty', fert: 'none', grownNormal: false });
  }
  return arr;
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

    // ==================== 1. 果王九宫格模拟（3种肥料 + 实机规则版） ====================
    cropOptions: CROP_OPTIONS,
    selectedCropIndex: 0,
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
    rulesExpanded: false,
    fertilizerGuide: [
      {
        key: 'quality',
        badge: '✨ 精品提质肥',
        en: 'QualityPro',
        cls: 'fg-quality',
        compost: '食物 / 作物素材（高星产出更多）',
        effect: '提高高品质与丰硕 / 奇异 / 果王变异率',
        use: '刷丰硕、刷奇异、冲梦幻果王首选（区分丰硕和奇异靠纯种/混种布局，不靠换肥料）'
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
    lucaLv2: true,
    farmingLv6: true,
    lucaSliderLv: 11,
    farmPlotsLimit: 50,
    friendWater: true,
    dyeStylesCount: 2,
    dyeTotalFlowers: 60,
    dyeMotherPlants: 6,
    simDay: 1,
    crownHarvested: 0,
    rawGrid: createEmptyGrid(),
    gridCellsView: [],
    diagnostic: { toneCls: 'diag-info', title: '', desc: '' },

    // ==================== 2. 花卉配种规划器 ====================
    flowerSpeciesList: FLOWER_SPECIES.map((sp) => ({
      key: sp.key,
      nameZh: sp.nameZh,
      icon: sp.icon,
      iconImg: sp.iconImg || '',
      planetTag: sp.planetTag
    })),
    selectedSpeciesKey: 'rose',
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

    // ==================== 3. 作物与花卉收益精算 ====================
    profitMode: 'crops', // crops | flowers
    cropFilter: 'all', // all | multi | single | shop
    cropSort: 'daily_desc', // daily_desc | crown_desc | fast_asc
    cropProfitList: [],
    flowerProfitList: buildFlowerProfitCards(),
    profitSummary: {
      topDailyName: '',
      topDailyTotal: 0,
      topCrownName: '',
      topCrownSell: 0
    }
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

  onSwitchTab(e) {
    const tab = e.currentTarget.dataset.tab;
    if (!tab) return;
    this.setData({ activeTab: tab });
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

  // ==================== 1. 果王排布逻辑 ====================
  toggleLucaLv2() {
    this.setData({ lucaLv2: !this.data.lucaLv2 });
    this.refreshSimulatorView();
  },

  toggleFarmingLv6() {
    this.setData({ farmingLv6: !this.data.farmingLv6 });
    this.refreshSimulatorView();
  },

  toggleRulesCard() {
    this.setData({ rulesExpanded: !this.data.rulesExpanded });
  },

  onCropChange(e) {
    this.setData({ selectedCropIndex: Number(e.detail.value) || 0 });
    this.refreshSimulatorView();
  },

  onSelectBrush(e) {
    this.setData({ activeBrush: e.currentTarget.dataset.brush });
  },

  onLoadPreset(e) {
    const preset = e.currentTarget.dataset.preset;
    this.applyPresetGrid(preset);
    wx.showToast({ title: '已套用阵型模板', icon: 'none' });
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
    } else if (preset === 'flower_dye') {
      [0, 2, 4, 6, 8].forEach((idx) => { g[idx] = { type: 'flower', fert: 'none', grownNormal: false }; });
    }
    this.setData({ rawGrid: g, activePreset: preset });
    this.refreshSimulatorView();
  },

  onTapCell(e) {
    const idx = Number(e.currentTarget.dataset.idx);
    const g = this.data.rawGrid.map((c) => ({ ...c }));
    const b = this.data.activeBrush;
    const isFertBrush = b === 'fert_quality' || b === 'fert_yield' || b === 'fert_fast';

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
        wx.showToast({ title: '已收获巨型果王并腾出 2×2 空地', icon: 'none' });
        return;
      }
    }

    if (isFertBrush) {
      if (g[idx].type === 'empty') {
        wx.showToast({ title: '请先种下幼苗再施肥（每株限施1种）', icon: 'none' });
        return;
      }
      const targetFert = b.replace('fert_', '');
      const nextFert = g[idx].fert === targetFert ? 'none' : targetFert;
      g[idx].fert = nextFert;
      if (nextFert === 'fast') {
        const crop = CROP_OPTIONS[this.data.selectedCropIndex] || CROP_OPTIONS[0];
        if (crop.growthDays <= 1) {
          wx.showToast({ title: '⚠️ 速生肥对1天作物无效，且拉低果王/变异率！', icon: 'none' });
        } else {
          wx.showToast({ title: '⚠️ 速生肥虽缩短熟期，但会大幅拉低变异与果王率', icon: 'none' });
        }
      }
    } else if (b === 'empty') {
      g[idx] = { type: 'empty', fert: 'none', grownNormal: false };
    } else {
      g[idx] = { type: b, fert: b === 'normal' ? 'quality' : 'none', grownNormal: false };
    }
    this.setData({ rawGrid: g, activePreset: 'custom' });
    this.refreshSimulatorView();
  },

  onClearGrid() {
    this.setData({ rawGrid: createEmptyGrid(), simDay: 1, activePreset: 'custom' });
    this.refreshSimulatorView();
  },

  analyzeGrid(g) {
    const counts = { normal: 0, normalFresh: 0, fertQuality: 0, fertYield: 0, fertFast: 0, plump: 0, strange: 0, other_crop: 0, flower: 0, dreamcrown: 0, empty: 0 };
    g.forEach((c) => {
      if (c.type === 'dreamcrown_root' || c.type === 'dreamcrown') {
        counts.dreamcrown++;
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

    if (counts.dreamcrown > 0) {
      return {
        mode: 'success',
        toneCls: 'diag-gold',
        title: '👑 四合一融合成功！诞生 2×2 巨型「梦幻果王·' + crop.name + '」',
        desc: '已融合占据 2×2 四格！参考售价 ' + crop.sellDreamcrown + ' 币（耕种 Lv.12 且旁种对应色系花可出染色果王，最高 ' + crop.sellTintedCrown + ' 币）。'
      };
    }
    if (validSquares.length > 0) {
      if (!this.data.farmingLv6) {
        return {
          mode: 'blocked',
          toneCls: 'diag-warn',
          title: '⚠️ 阵型正确，但未开启耕种技能 Lv.6',
          desc: '请先勾选上方「耕种6」，否则普通幼苗成熟时无法触发 2×2 四合一果王融合。'
        };
      }
      if (counts.fertFast > 0) {
        return {
          mode: 'dreamcrown_ready',
          validSquares,
          toneCls: 'diag-warn',
          title: '⚠️ 检测到「速生促根肥」——果王概率已大幅暴跌！',
          desc: '速生肥容易让植株瘦小并拉低果王/变异率（且对 1 天作物无效），建议把幼苗改施「✨ 精品提质肥」。'
        };
      }
      const fertNote = counts.fertYield > 0
        ? '注意：硕果累累肥只增加多果产量、不提升果王率，冲果王建议改施「✨ 精品提质肥」。'
        : '1丰硕 + 1奇异母株（用铲子移栽勿采摘）+ 2普通幼苗就位，幼苗成熟瞬间触发四合一融合！';
      return {
        mode: 'dreamcrown_ready',
        validSquares,
        toneCls: 'diag-ok',
        title: '✅ 2×2 四合一果王阵已就绪（激活 ' + validSquares.length + ' 个判定区）',
        desc: fertNote
      };
    }
    if (needReplantSquares.length > 0) {
      return {
        mode: 'need_replant',
        toneCls: 'diag-warn',
        title: '🌾 普通苗已成熟未触发融合，请重播幼苗',
        desc: '只收割成熟普通苗并重新播下幼苗（保留丰硕/奇异母株），点下方「🔄 留母株重播普通苗」再试一天！'
      };
    }
    if (counts.flower >= 2 && counts.empty >= 1) {
      return {
        mode: 'flower_ready',
        toneCls: 'diag-ok',
        title: '🌸 染发花卉棋盘留空阵已就绪',
        desc: '如需查 10 大花种精确配种公式，请点击上方「🌸 花卉配种」标签页！'
      };
    }
    if (counts.normal >= 3 && counts.other_crop >= 3) {
      return {
        mode: 'strange_ready',
        toneCls: counts.fertFast > 0 ? 'diag-warn' : 'diag-info',
        title: counts.fertFast > 0 ? '⚠️ 奇异混种阵勿用速生肥！' : '🔮 阶段二「奇异株」不同品种混种阵就绪',
        desc: counts.fertFast > 0
          ? '速生促根肥会拉低奇异变异率，请改用「✨ 精品提质肥」。'
          : '奇异靠「异种混栽」触发（不是换专用肥），搭配「✨ 精品提质肥」概率最高。'
      };
    }
    if (counts.normal >= 6) {
      return {
        mode: 'plump_ready',
        toneCls: counts.fertFast > 0 ? 'diag-warn' : 'diag-info',
        title: counts.fertFast > 0 ? '⚠️ 丰硕纯种阵勿用速生肥！' : '🎃 阶段一「丰硕株」同种扎堆阵就绪',
        desc: counts.fertFast > 0
          ? '速生促根肥会拉低丰硕变异率，请改用「✨ 精品提质肥」。'
          : '丰硕靠「同种密集扎堆」触发（不是换专用肥），搭配「✨ 精品提质肥」概率最高。'
      };
    }
    return {
      mode: 'incomplete',
      toneCls: 'diag-info',
      title: '💡 排布指引',
      desc: '合成 2×2 梦幻果王需在同一 2×2 四格放入：1丰硕母株 + 1奇异母株 + 2普通幼苗（施精品提质肥，禁用速生肥）。'
    };
  },

  refreshSimulatorView() {
    const crop = CROP_OPTIONS[this.data.selectedCropIndex] || CROP_OPTIONS[0];
    const g = this.data.rawGrid;
    const gridCellsView = [];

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
      let title = '空地';
      let sub = '点击种植';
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
      } else if (cell.type === 'flower') {
        icon = '🌺';
        title = '基础母花';
        sub = '留种防退化';
        cellCls = 'cell-flower';
      } else if (cell.type === 'rare_flower') {
        icon = '💠';
        title = '异色稀有花';
        sub = '染发材料';
        cellCls = 'cell-strange';
      } else if (cell.type === 'dreamcrown_root' || cell.type === 'dreamcrown') {
        isGiant = cell.type === 'dreamcrown_root';
        if (isGiant) {
          gridStyle = 'grid-column: ' + col + ' / span 2; grid-row: ' + row + ' / span 2;';
        }
        icon = '👑';
        iconImg = crop.dreamcrownIconImg || crop.iconImg || '';
        badgeIcon = isGiant ? '👑 2×2 梦幻果王' : '果王';
        title = '梦幻果王 · ' + crop.name;
        sub = '占 4 格 · 售 ' + crop.sellDreamcrown + ' 币（花染 ' + crop.sellTintedCrown + ' 币）';
        cellCls = isGiant ? 'cell-crown cell-crown-2x2' : 'cell-crown';
      }

      const showFert = Boolean(fMeta) && cell.type !== 'empty' && cell.type !== 'dreamcrown' && cell.type !== 'dreamcrown_root';
      gridCellsView.push({
        idx,
        isGiant,
        gridStyle,
        cellCls,
        icon,
        iconImg,
        badgeIcon,
        title,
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
    const plantBrushesView = this.data.plantBrushes.map((b) => ({
      ...b,
      iconImg: brushImgMap[b.key] || ''
    }));

    const diagnostic = this.analyzeGrid(g);
    this.setData({ gridCellsView, plantBrushesView, diagnostic });
  },

  onSimulateDawn() {
    if (!this.data.lucaLv2) {
      wx.showToast({ title: '请先勾选露卡树 Lv.2', icon: 'none' });
      return;
    }
    const g = this.data.rawGrid.map((c) => ({ ...c }));
    const diag = this.analyzeGrid(g);
    let crownAdd = 0;
    let msg = '请先摆好有效培育阵型';

    if (diag.mode === 'success') {
      wx.showToast({ title: '已合出 2×2 巨型果王！点右侧按钮可收获重开一轮', icon: 'none' });
      return;
    }
    if (diag.mode === 'need_replant') {
      wx.showToast({ title: '普通苗已成熟，请先点右侧「留母株重播普通苗」', icon: 'none' });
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
        // 精品提质肥提升概率；硕果肥/无肥维持基础概率；速生促根肥大幅拉低果王概率
        const chance = fastCnt > 0 ? 0.06 : (qualityCnt >= 2 ? 0.52 : (qualityCnt === 1 ? 0.36 : 0.22));
        if (Math.random() < chance) {
          mergedSquare = sq;
          break;
        }
      }

      if (mergedSquare) {
        const rootIdx = mergedSquare[0];
        mergedSquare.forEach((cellIdx, pos) => {
          if (pos === 0) {
            g[cellIdx] = { type: 'dreamcrown_root', fert: 'none', grownNormal: false, span2x2: mergedSquare.slice() };
          } else {
            g[cellIdx] = { type: 'dreamcrown_part', fert: 'none', grownNormal: false, rootIdx };
          }
        });
        for (let i = 0; i < 9; i++) {
          if (g[i].type === 'normal') g[i].grownNormal = true;
        }
        crownAdd = 1;
        msg = '🎉 四合一融合成功！诞生 2×2 梦幻果王！';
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
    } else if (diag.mode === 'flower_ready') {
      let count = 0;
      const chance = this.data.friendWater ? 0.55 : 0.25;
      for (let i = 0; i < 9; i++) {
        if (g[i].type === 'empty' && Math.random() < chance) {
          g[i] = { type: 'rare_flower', fert: 'none', grownNormal: false };
          count++;
        }
      }
      msg = count > 0 ? ('🌸 空位长出了 ' + count + ' 朵异色花！') : '今日未出异色花，邀好友浇水再试';
    } else {
      wx.showToast({ title: msg, icon: 'none' });
      return;
    }

    this.setData({
      rawGrid: g,
      simDay: this.data.simDay + 1,
      crownHarvested: this.data.crownHarvested + crownAdd
    });
    this.refreshSimulatorView();
    wx.showToast({ title: msg, icon: 'none' });
  },

  onSmartReplant() {
    const hasGiant = this.data.rawGrid.some((c) => c.type === 'dreamcrown_root' || c.type === 'dreamcrown');
    if (hasGiant) {
      const targetPreset = this.data.activePreset === 'stage3_3x3' ? 'stage3_3x3' : 'stage3_2x2';
      this.applyPresetGrid(targetPreset);
      wx.showToast({ title: '已收获梦幻果王，并重新摆好果王阵！', icon: 'none' });
      return;
    }
    let cnt = 0;
    const g = this.data.rawGrid.map((c) => {
      if (c.type === 'normal') {
        cnt++;
        return { type: 'normal', fert: 'quality', grownNormal: false };
      }
      return { ...c };
    });
    this.setData({ rawGrid: g });
    this.refreshSimulatorView();
    wx.showToast({
      title: cnt > 0 ? ('已重播 ' + cnt + ' 株普通幼苗（施精品提质肥），母株完好保留') : '当前无普通苗需重播',
      icon: 'none'
    });
  },

  toggleFriendWater() {
    this.setData({ friendWater: !this.data.friendWater });
    this.refreshSimulatorView();
  },

  onStepDye(e) {
    const delta = Number(e.currentTarget.dataset.delta) || 0;
    const next = Math.max(1, Math.min(20, this.data.dyeStylesCount + delta));
    this.setData({
      dyeStylesCount: next,
      dyeTotalFlowers: next * 30,
      dyeMotherPlants: Math.max(4, next * 3)
    });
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
        return {
          ...c,
          tierLabel: t.label,
          tierCls: t.cls
        };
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

    const targetWithMeta = {
      ...plan.target,
      tierLabel: targetTier.label,
      tierCls: targetTier.cls
    };

    const stepsView = plan.steps.map((s, idx) => ({
      ...s,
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
      success() {
        wx.showToast({ title: '配种公式已复制！', icon: 'success' });
      }
    });
  },

  onJumpToFlowerProfit() {
    this.setData({
      activeTab: 'profit',
      profitMode: 'flowers'
    });
  },

  // ==================== 3. 作物与花卉收益精算 ====================
  refreshProfitView() {
    const { farmPlotsLimit, cropFilter, cropSort } = this.data;
    const allComputed = CROP_OPTIONS.map((c, rawIdx) => {
      const seedCost = c.seedPrice !== null && c.seedPrice !== undefined ? c.seedPrice : 0;
      const rounds = c.harvestRounds || 1;
      const cycleDays = c.cycleDays || 1;
      const grossPerPlot = (c.sellNormal || 0) * rounds;
      const netPerPlot = grossPerPlot - seedCost;
      const dailyNetPerPlot = Number((netPerPlot / cycleDays).toFixed(1));
      const fullFieldDaily = Math.round(dailyNetPerPlot * farmPlotsLimit);
      const fullFieldPerCycle = Math.round(netPerPlot * farmPlotsLimit);
      const crownMult = c.sellNormal ? Number((c.sellDreamcrown / c.sellNormal).toFixed(1)) : 12.5;
      const isShop = c.seedPrice !== null && c.seedPrice !== undefined;

      return {
        ...c,
        rawIdx,
        isShop,
        modeLabel: c.harvestMode === 'multi' ? ('多茬 ' + rounds + ' 轮 · ' + c.growthDays + '天首熟') : '单茬 1 轮 · 1天速熟',
        modeCls: c.harvestMode === 'multi' ? 'mode-multi' : 'mode-single',
        seedText: isShop ? ('种子约 ' + c.seedPrice + ' 币') : c.seedSourceTag,
        netPerPlot,
        dailyNetPerPlot,
        fullFieldDaily,
        fullFieldPerCycle,
        crownMult
      };
    });

    // 顶部全局速览指标
    let topDaily = allComputed[0];
    let topCrown = allComputed[0];
    allComputed.forEach((item) => {
      if (item.dailyNetPerPlot > topDaily.dailyNetPerPlot) topDaily = item;
      if (item.sellDreamcrown > topCrown.sellDreamcrown) topCrown = item;
    });

    const filtered = allComputed.filter((item) => {
      if (cropFilter === 'multi') return item.harvestMode === 'multi';
      if (cropFilter === 'single') return item.harvestMode === 'single';
      if (cropFilter === 'shop') return item.isShop;
      return true;
    });

    if (cropSort === 'crown_desc') {
      filtered.sort((a, b) => b.sellDreamcrown - a.sellDreamcrown || b.dailyNetPerPlot - a.dailyNetPerPlot);
    } else if (cropSort === 'fast_asc') {
      filtered.sort((a, b) => a.growthDays - b.growthDays || b.dailyNetPerPlot - a.dailyNetPerPlot);
    } else {
      filtered.sort((a, b) => b.dailyNetPerPlot - a.dailyNetPerPlot || b.sellDreamcrown - a.sellDreamcrown);
    }

    this.setData({
      cropProfitList: filtered,
      profitSummary: {
        topDailyName: topDaily.name + '等多茬菜',
        topDailyTotal: topDaily.fullFieldDaily,
        topCrownName: topCrown.name + '等多茬果王',
        topCrownSell: topCrown.sellDreamcrown
      }
    });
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

  onSelectCropSort(e) {
    const val = e.currentTarget.dataset.val;
    if (!val) return;
    this.setData({ cropSort: val });
    this.refreshProfitView();
  },

  onJumpToCrownCrop(e) {
    const idx = Number(e.currentTarget.dataset.idx);
    if (isNaN(idx)) return;
    this.setData({
      activeTab: 'crown',
      selectedCropIndex: idx
    });
    this.refreshSimulatorView();
    wx.pageScrollTo({ scrollTop: 0, duration: 220 });
    wx.showToast({ title: '已切换目标作物至果王阵', icon: 'none' });
  },

  onJumpToFlowerBreeding(e) {
    const key = e.currentTarget.dataset.species;
    const colorId = e.currentTarget.dataset.color;
    if (!key) return;
    this.setData({
      activeTab: 'flower',
      selectedSpeciesKey: key,
      selectedTargetColorId: colorId || getDefaultTargetColorId(key)
    });
    this.refreshFlowerPlanner(true);
    wx.pageScrollTo({ scrollTop: 0, duration: 220 });
  },

  onShareAppMessage() {
    return {
      title: '种星手帐 · 果王排布 / 10大花卉配种与17作物收益精算',
      path: '/subpackages/simulator/pages/index/index'
    };
  },

  onShareTimeline() {
    return {
      title: '种星手帐 · 果王杂交、花卉配种树与全田收益精算'
    };
  }
});
