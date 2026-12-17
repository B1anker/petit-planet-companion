const { CROP_OPTIONS, LUCA_PLOT_STEPS } = require('../../data/cropData');

function createEmptyGrid() {
  const arr = [];
  for (let i = 0; i < 9; i++) {
    arr.push({ type: 'empty', fert: 'none', grownNormal: false });
  }
  return arr;
}

Page({
  data: {
    cropOptions: CROP_OPTIONS,
    selectedCropIndex: 0,
    brushes: [
      { key: 'normal', icon: '🌱', label: '普通种子' },
      { key: 'plump', icon: '🎃', label: '饱满母株' },
      { key: 'strange', icon: '🔮', label: '奇异母株' },
      { key: 'other_crop', icon: '🥕', label: '异种混栽' },
      { key: 'fert_pro', icon: '✨', label: '施Pro肥' },
      { key: 'flower', icon: '🌺', label: '染色母花' },
      { key: 'empty', icon: '🧹', label: '铲除清空' }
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
    diagnostic: { toneCls: 'diag-info', title: '', desc: '' }
  },

  onLoad() {
    this.applyPresetGrid('stage3_2x2');
  },

  onBackToClock() {
    const pages = getCurrentPages();
    if (pages.length > 1) {
      wx.navigateBack({ delta: 1 });
    } else {
      wx.reLaunch({ url: '/pages/index/index' });
    }
  },

  computePlots(lv) {
    const n = Number(lv) || 2;
    for (let i = 0; i < LUCA_PLOT_STEPS.length; i++) {
      if (n >= LUCA_PLOT_STEPS[i].lv) return LUCA_PLOT_STEPS[i].plots;
    }
    return 30;
  },

  toggleLucaLv2() {
    this.setData({ lucaLv2: !this.data.lucaLv2 });
    this.refreshSimulatorView();
  },

  toggleFarmingLv6() {
    this.setData({ farmingLv6: !this.data.farmingLv6 });
    this.refreshSimulatorView();
  },

  onLucaSliderChange(e) {
    const lv = Number(e.detail.value) || 2;
    this.setData({
      lucaSliderLv: lv,
      farmPlotsLimit: this.computePlots(lv)
    });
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
        g[i] = { type: 'normal', fert: i < 4 ? 'pro' : 'none', grownNormal: false };
      }
    } else if (preset === 'stage2_strange') {
      [0, 1, 2].forEach((idx) => { g[idx] = { type: 'normal', fert: 'pro', grownNormal: false }; });
      [3, 4, 5].forEach((idx) => { g[idx] = { type: 'other_crop', fert: 'none', grownNormal: false }; });
    } else if (preset === 'stage3_2x2') {
      g[0] = { type: 'plump', fert: 'none', grownNormal: false };
      g[1] = { type: 'strange', fert: 'none', grownNormal: false };
      g[3] = { type: 'normal', fert: 'pro', grownNormal: false };
      g[4] = { type: 'normal', fert: 'pro', grownNormal: false };
    } else if (preset === 'stage3_3x3') {
      for (let k = 0; k < 9; k++) g[k] = { type: 'normal', fert: 'pro', grownNormal: false };
      g[4] = { type: 'plump', fert: 'none', grownNormal: false };
      g[3] = { type: 'strange', fert: 'none', grownNormal: false };
    } else if (preset === 'flower_dye') {
      [0, 2, 4, 6, 8].forEach((idx) => { g[idx] = { type: 'flower', fert: 'none', grownNormal: false }; });
    }
    this.setData({ rawGrid: g });
    this.refreshSimulatorView();
  },

  onTapCell(e) {
    const idx = Number(e.currentTarget.dataset.idx);
    const g = this.data.rawGrid.map((c) => ({ ...c }));
    const b = this.data.activeBrush;

    if (b === 'fert_pro') {
      if (g[idx].type === 'empty') {
        wx.showToast({ title: '请先种下种子再施肥', icon: 'none' });
        return;
      }
      g[idx].fert = g[idx].fert === 'pro' ? 'none' : 'pro';
    } else if (b === 'empty') {
      g[idx] = { type: 'empty', fert: 'none', grownNormal: false };
    } else {
      g[idx] = { type: b, fert: b === 'normal' ? 'pro' : 'none', grownNormal: false };
    }
    this.setData({ rawGrid: g });
    this.refreshSimulatorView();
  },

  onClearGrid() {
    this.setData({ rawGrid: createEmptyGrid(), simDay: 1 });
    this.refreshSimulatorView();
  },

  analyzeGrid(g) {
    const counts = { normal: 0, normalFert: 0, plump: 0, strange: 0, other_crop: 0, flower: 0, dreamcrown: 0, empty: 0 };
    g.forEach((c) => {
      counts[c.type] = (counts[c.type] || 0) + 1;
      if (c.type === 'normal' && c.fert === 'pro') counts.normalFert++;
    });

    const blocks2x2 = [[0, 1, 3, 4], [1, 2, 4, 5], [3, 4, 6, 7], [4, 5, 7, 8]];
    const validSquares = [];
    blocks2x2.forEach((sq) => {
      let hasP = false;
      let hasS = false;
      let normCnt = 0;
      sq.forEach((idx) => {
        if (g[idx].type === 'plump') hasP = true;
        if (g[idx].type === 'strange') hasS = true;
        if (g[idx].type === 'normal') normCnt++;
      });
      if (hasP && hasS && normCnt >= 1) validSquares.push(sq);
    });

    if (counts.dreamcrown > 0) {
      return {
        mode: 'success',
        toneCls: 'diag-gold',
        title: '👑 恭喜培育出巨型「果王」！',
        desc: '可手持拍照炫耀或摆放装饰！点击上方模板可继续下一轮实验。'
      };
    }
    if (validSquares.length > 0) {
      if (!this.data.farmingLv6) {
        return {
          mode: 'blocked',
          toneCls: 'diag-warn',
          title: '⚠️ 阵型正确，但未开启耕种技能 Lv.6',
          desc: '请先勾选上方「耕种技能 ≥ Lv.6」，否则无法触发果王合成。'
        };
      }
      return {
        mode: 'dreamcrown_ready',
        validSquares,
        toneCls: 'diag-ok',
        title: '✅ 果王合成阵已就绪（激活 ' + validSquares.length + ' 个 2×2 判定区）',
        desc: '饱满母株 + 奇异母株（切勿采摘）+ ' + counts.normal + ' 株普通苗已就位，点击下方模拟结算测试出货！'
      };
    }
    if (counts.flower >= 2 && counts.empty >= 1) {
      return {
        mode: 'flower_ready',
        toneCls: 'diag-ok',
        title: '🌸 染发花卉棋盘留空阵已就绪',
        desc: '留好母花位，空位可繁殖异色花；切记连续采摘过多稀有花会退回原色！'
      };
    }
    if (counts.normal >= 3 && counts.other_crop >= 3) {
      return {
        mode: 'strange_ready',
        toneCls: 'diag-info',
        title: '🔮 阶段二「奇异株」2×3 混种阵就绪',
        desc: '目标作物与异种作物相邻混栽，点击模拟结算概率产出奇异母株。'
      };
    }
    if (counts.normal >= 6) {
      return {
        mode: 'plump_ready',
        toneCls: 'diag-info',
        title: '🎃 阶段一「饱满株」2×3 纯种阵就绪',
        desc: '6 格同种作物已铺满，点击模拟结算概率产出饱满母株。'
      };
    }
    return {
      mode: 'incomplete',
      toneCls: 'diag-info',
      title: '💡 排布指引',
      desc: '合成【果王】需在 2×2 相邻格放入同品种 1饱满母株 + 1奇异母株 + 2普通苗施Pro肥。'
    };
  },

  refreshSimulatorView() {
    const crop = CROP_OPTIONS[this.data.selectedCropIndex] || CROP_OPTIONS[0];
    const g = this.data.rawGrid;
    const gridCellsView = g.map((cell, idx) => {
      let cellCls = '';
      let icon = '🕳️';
      let title = '空耕地';
      let sub = '点击种植';

      if (cell.type === 'normal') {
        icon = cell.grownNormal ? crop.icon : '🌱';
        title = cell.grownNormal ? ('成熟' + crop.name) : (crop.name + '苗');
        sub = cell.grownNormal ? '可收割重播' : (cell.fert === 'pro' ? '✨已施Pro肥' : '未施肥');
        cellCls = cell.grownNormal ? 'cell-grown' : 'cell-normal';
      } else if (cell.type === 'plump') {
        icon = crop.icon;
        title = '饱满' + crop.name;
        sub = '🔒母株勿摘';
        cellCls = 'cell-plump';
      } else if (cell.type === 'strange') {
        icon = '🔮';
        title = '奇异' + crop.name;
        sub = '🔒母株勿摘';
        cellCls = 'cell-strange';
      } else if (cell.type === 'other_crop') {
        icon = crop.otherIcon;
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
      } else if (cell.type === 'dreamcrown') {
        icon = '👑';
        title = '果王' + crop.name;
        sub = 'Dreamcrown!';
        cellCls = 'cell-crown';
      }

      return {
        idx,
        cellCls,
        icon,
        title,
        sub,
        showProBadge: cell.fert === 'pro' && cell.type !== 'empty' && cell.type !== 'dreamcrown'
      };
    });

    const diagnostic = this.analyzeGrid(g);
    this.setData({ gridCellsView, diagnostic });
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

    if (diag.mode === 'dreamcrown_ready') {
      const candidates = [];
      diag.validSquares.forEach((sq) => {
        sq.forEach((idx) => {
          if (g[idx].type === 'normal' && candidates.indexOf(idx) === -1) candidates.push(idx);
        });
      });
      let hit = false;
      for (let i = 0; i < candidates.length; i++) {
        const idx = candidates[i];
        const chance = g[idx].fert === 'pro' ? 0.38 : 0.16;
        if (Math.random() < chance) {
          g[idx] = { type: 'dreamcrown', fert: 'none', grownNormal: false };
          crownAdd = 1;
          hit = true;
          break;
        } else {
          g[idx].grownNormal = true;
        }
      }
      msg = hit ? '🎉 成功变异出巨型【果王】！' : '未变异，请点右侧「留母株·仅重播普通苗」再刷一天';
    } else if (diag.mode === 'plump_ready' || diag.mode === 'strange_ready') {
      const targetType = diag.mode === 'plump_ready' ? 'plump' : 'strange';
      let mutated = false;
      for (let i = 0; i < 9; i++) {
        if (g[i].type === 'normal') {
          if (!mutated && Math.random() < 0.35) {
            g[i] = { type: targetType, fert: 'none', grownNormal: false };
            mutated = true;
          } else {
            g[i].grownNormal = true;
          }
        }
      }
      msg = mutated ? '✨ 成功产出变异母株！切勿采摘！' : '普通株已成熟，可重播继续尝试';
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
    let cnt = 0;
    const g = this.data.rawGrid.map((c) => {
      if (c.type === 'normal') {
        cnt++;
        return { type: 'normal', fert: 'pro', grownNormal: false };
      }
      return { ...c };
    });
    this.setData({ rawGrid: g });
    this.refreshSimulatorView();
    wx.showToast({
      title: cnt > 0 ? ('已重播 ' + cnt + ' 株普通苗，母株完好保留') : '当前无普通苗需重播',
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

  onShareAppMessage() {
    return {
      title: '九宫格果王排布模拟器 · 露卡树农田与染发花卉精算',
      path: '/subpackages/simulator/pages/index/index'
    };
  },

  onShareTimeline() {
    return {
      title: '种星生态钟 · 九宫格果王杂交与染发花卉模拟器'
    };
  }
});
