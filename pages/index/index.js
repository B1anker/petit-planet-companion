const { DEFAULT_CREATURES, CROP_OPTIONS, LUCA_PLOT_STEPS } = require('../../utils/seedData');

const STORAGE_CAUGHT_KEY = 'zx_caught_omnidex_v1';

function createEmptyGrid() {
  const arr = [];
  for (let i = 0; i < 9; i++) {
    arr.push({ type: 'empty', fert: 'none', grownNormal: false });
  }
  return arr;
}

function isHourActive(hour, startHour, endHour) {
  const s = Number(startHour);
  let e = Number(endHour);
  if (s === 0 && e === 24) return true;
  if (s === e) return true;
  if (e === 24) e = 0;
  if (s < e) return hour >= s && hour < e;
  return hour >= s || hour < e;
}

function getHoursUntilEnd(hour, startHour, endHour) {
  if (!isHourActive(hour, startHour, endHour)) return null;
  if (startHour === 0 && endHour === 24) return 99;
  const e = endHour === 24 ? 0 : endHour;
  const diff = (e - hour + 24) % 24;
  return diff === 0 ? 24 : diff;
}

function formatHourSpan(startHour, endHour, timeSlot) {
  if (timeSlot === 'day' || (startHour === 6 && endHour === 18)) return '白昼 06:00-18:00';
  if (timeSlot === 'night' || (startHour === 18 && endHour === 6)) return '夜间 18:00-06:00';
  if (startHour === 0 && endHour === 24) return '全天 00:00-24:00';
  const s = (startHour < 10 ? '0' : '') + startHour + ':00';
  const e = (endHour < 10 ? '0' : '') + endHour + ':00';
  return s + '-' + e;
}

function formatSeasonsLabel(seasons) {
  if (!seasons || seasons.length === 0 || seasons.indexOf('all') !== -1) return '全季节';
  const map = { winter: '冬', spring: '春', summer: '夏', autumn: '秋' };
  const parts = seasons.map((s) => map[s] || s);
  return parts.length === 1 ? (parts[0] + '季限定') : (parts.join('·') + '季');
}

function formatPlanetTag(planets) {
  if (!planets || planets.length === 0 || planets.indexOf('all') !== -1) {
    return { label: '🌍 通用星球', cls: 'tag-planet-all' };
  }
  if (planets.indexOf('hexia') !== -1) {
    return { label: '🌿 禾夏专属', cls: 'tag-planet-hexia' };
  }
  if (planets.indexOf('taffeh') !== -1) {
    return { label: '🏜️ 塔法专属', cls: 'tag-planet-taffeh' };
  }
  if (planets.indexOf('snowfall') !== -1) {
    return { label: '❄️ 沐雪星域', cls: 'tag-planet-snow' };
  }
  return { label: '🌍 通用星球', cls: 'tag-planet-all' };
}

function buildHabitatOptions(filterCat) {
  const counts = {};
  DEFAULT_CREATURES.forEach((c) => {
    if (filterCat !== 'all' && c.category !== filterCat) return;
    if (!c.habitat) return;
    counts[c.habitat] = (counts[c.habitat] || 0) + 1;
  });
  const list = Object.keys(counts)
    .sort((a, b) => counts[b] - counts[a])
    .map((h) => ({ val: h, label: h + ' (' + counts[h] + ')' }));
  return [{ val: 'all', label: '全部栖息地' }].concat(list);
}

Page({
  data: {
    activeTab: 'clock',
    clockMode: 'realtime',
    manualHour: 12,
    effectiveHour: 12,
    effectiveHourLabel: '12:00 - 12:59',
    clockReadout: '--:--:--',
    resetCountdownText: '距离次日 06:00 刷新还有 -- 小时 -- 分',

    filterPlanet: 'all',
    filterSeason: 'winter',
    filterWeather: 'all',
    filterCat: 'all',
    filterHabitat: 'all',
    habitatOptions: buildHabitatOptions('all'),
    searchQuery: '',
    activeOnly: true,
    leavingSoonOnly: false,
    uncaughtOnly: false,
    advancedExpanded: false,
    advancedSummaryTags: [],

    caughtMap: {},
    caughtCount: 0,
    totalCount: DEFAULT_CREATURES.length,
    activeNowCount: 0,
    filteredTotalCount: 0,
    sortMode: 'price_desc',
    displayLimit: 30,
    hasMore: false,
    remainingCount: 0,
    filteredCreatures: [],

    // 模拟器状态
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
    diagnostic: { toneCls: 'diag-info', title: '', desc: '' },

    showPosterModal: false,
    posterList: []
  },

  onLoad() {
    let savedCaught = {};
    try {
      savedCaught = wx.getStorageSync(STORAGE_CAUGHT_KEY) || {};
    } catch (e) {
      savedCaught = {};
    }
    const nowHour = new Date().getHours();
    this.setData({
      caughtMap: savedCaught,
      manualHour: nowHour
    });
    this.applyPresetGrid('stage3_2x2');
    this.tickClock();
    this.refreshClockList();
    this.timer = setInterval(() => {
      this.tickClock();
    }, 1000);
  },

  onUnload() {
    if (this.timer) clearInterval(this.timer);
  },

  tickClock() {
    const now = new Date();
    const hh = (now.getHours() < 10 ? '0' : '') + now.getHours();
    const mm = (now.getMinutes() < 10 ? '0' : '') + now.getMinutes();
    const ss = (now.getSeconds() < 10 ? '0' : '') + now.getSeconds();
    const effHour = this.data.clockMode === 'manual' ? this.data.manualHour : now.getHours();
    const effPad = (effHour < 10 ? '0' : '') + effHour;

    const nextReset = new Date(now.getTime());
    nextReset.setHours(6, 0, 0, 0);
    if (now >= nextReset) nextReset.setDate(nextReset.getDate() + 1);
    const diffMs = nextReset - now;
    const remH = Math.floor(diffMs / 3600000);
    const remM = Math.floor((diffMs % 3600000) / 60000);

    const prevEff = this.data.effectiveHour;
    this.setData({
      effectiveHour: effHour,
      effectiveHourLabel: effPad + ':00 - ' + effPad + ':59',
      clockReadout: this.data.clockMode === 'realtime' ? (hh + ':' + mm + ':' + ss) : (effPad + ':00 (推演)'),
      resetCountdownText: '距离次日 06:00 刷新还有 ' + remH + ' 小时 ' + remM + ' 分'
    });

    if (prevEff !== effHour) {
      this.refreshClockList();
    }
  },

  refreshClockList(keepLimit) {
    const effHour = this.data.clockMode === 'manual' ? this.data.manualHour : new Date().getHours();
    const {
      filterPlanet,
      filterSeason,
      filterWeather,
      filterCat,
      filterHabitat,
      searchQuery,
      activeOnly,
      leavingSoonOnly,
      uncaughtOnly,
      caughtMap,
      sortMode
    } = this.data;
    const limit = keepLimit ? this.data.displayLimit : 30;
    const q = (searchQuery || '').trim().toLowerCase();

    const catMap = {
      fish: { icon: '🎣', label: '钓鱼' },
      bug: { icon: '🦋', label: '捕虫' },
      sea: { icon: '🦀', label: '赶海' }
    };
    const weatherMap = {
      all: '全天气',
      snow: '❄️ 仅降雪',
      clear: '☀️ 晴朗',
      rain: '🌧️ 仅降雨'
    };
    const tierClsMap = {
      Common: 'tier-common',
      Rare: 'tier-rare',
      Stellar: 'tier-stellar'
    };

    let caughtCount = 0;
    let activeNowCount = 0;
    const matched = [];

    DEFAULT_CREATURES.forEach((c) => {
      const isCaught = Boolean(caughtMap[c.id]);
      if (isCaught) caughtCount++;

      const active = isHourActive(effHour, c.startHour, c.endHour);
      const seasons = c.seasons || ['all'];
      const seasonMatch = filterSeason === 'all' || seasons.indexOf('all') !== -1 || seasons.indexOf(filterSeason) !== -1;
      if (active && seasonMatch) activeNowCount++;

      if (q) {
        const hay = (c.nameZh + ' ' + c.nameEn + ' ' + (c.typeZh || '') + ' ' + c.habitat + ' ' + c.tip).toLowerCase();
        if (hay.indexOf(q) === -1) return;
      } else {
        if (!seasonMatch) return;
        const planets = c.planets || ['all'];
        if (filterPlanet === 'hexia' && planets.indexOf('all') === -1 && planets.indexOf('hexia') === -1) return;
        if (filterPlanet === 'taffeh' && planets.indexOf('all') === -1 && planets.indexOf('taffeh') === -1) return;
        if (filterPlanet === 'hexia_only' && planets.indexOf('hexia') === -1) return;
        if (filterPlanet === 'taffeh_only' && planets.indexOf('taffeh') === -1) return;
        if (filterPlanet === 'snowfall' && planets.indexOf('snowfall') === -1) return;
        if (filterWeather === 'snow' && c.weather !== 'snow') return;
        if (filterWeather === 'rain' && c.weather !== 'rain') return;
        if (filterWeather === 'clear' && c.weather !== 'all') return;
        if (filterCat !== 'all' && c.category !== filterCat) return;
        if (filterHabitat !== 'all' && c.habitat !== filterHabitat) return;
        if (activeOnly && !active) return;

        const remHours = getHoursUntilEnd(effHour, c.startHour, c.endHour);
        if (leavingSoonOnly && (remHours === null || remHours > 2)) return;
        if (uncaughtOnly && isCaught) return;
      }

      const remHours = getHoursUntilEnd(effHour, c.startHour, c.endHour);
      matched.push({ raw: c, isCaught, active, remHours });
    });

    if (sortMode === 'category') {
      const catOrder = { fish: 0, bug: 1, sea: 2 };
      matched.sort((a, b) => {
        const co = (catOrder[a.raw.category] || 0) - (catOrder[b.raw.category] || 0);
        if (co !== 0) return co;
        return (b.raw.price || -1) - (a.raw.price || -1);
      });
    } else {
      matched.sort((a, b) => {
        const pd = (b.raw.price !== null ? b.raw.price : -1) - (a.raw.price !== null ? a.raw.price : -1);
        if (pd !== 0) return pd;
        return a.raw.id.localeCompare(b.raw.id);
      });
    }

    const totalMatched = matched.length;
    const sliced = matched.slice(0, limit);
    const filtered = sliced.map(({ raw: c, isCaught, active, remHours }) => {
      const ticks = [];
      for (let h = 0; h < 24; h++) {
        const hOn = isHourActive(h, c.startHour, c.endHour);
        let cls = '';
        if (h === effHour) {
          cls = hOn ? 'tick-now-on' : 'tick-now-off';
        } else if (hOn) {
          cls = 'tick-on';
        }
        ticks.push({ h, cls });
      }

      let statusText = '休息中';
      let statusCls = 'st-off';
      if (active) {
        if (remHours !== null && remHours <= 2) {
          statusText = '⏳ 剩 ' + remHours + 'h 下线';
          statusCls = 'st-soon';
        } else {
          statusText = '● 当前可抓';
          statusCls = 'st-active';
        }
      }

      const catInfo = catMap[c.category] || catMap.fish;
      const planetInfo = formatPlanetTag(c.planets);
      const hasPrice = c.price !== null && c.price !== undefined;
      return {
        ...c,
        isCaught,
        catIcon: c.icon || catInfo.icon,
        catLabel: c.typeZh ? (catInfo.label + '·' + c.typeZh) : catInfo.label,
        planetLabel: planetInfo.label,
        planetCls: planetInfo.cls,
        tierCls: tierClsMap[c.tier] || 'tier-common',
        weatherLabel: weatherMap[c.weather] || '全天气',
        seasonLabel: formatSeasonsLabel(c.seasons),
        priceText: hasPrice ? ('💰 最高 ' + c.price + ' 金币') : '💰 售价待实测',
        sizeText: c.size ? ('📏 ' + c.size + ' cm') : '',
        verifyText: hasPrice ? '✓ v1.0 实测图鉴数据' : 'v1.0 实测图鉴 · 售价待补全',
        verifyCls: hasPrice ? 'verify-verified' : 'verify-note',
        hourSpanText: formatHourSpan(c.startHour, c.endHour, c.timeSlot),
        statusText,
        statusCls,
        ticks
      };
    });

    this.setData({
      caughtCount,
      activeNowCount,
      filteredTotalCount: totalMatched,
      displayLimit: limit,
      hasMore: totalMatched > limit,
      remainingCount: Math.max(0, totalMatched - limit),
      filteredCreatures: filtered,
      habitatOptions: buildHabitatOptions(filterCat),
      advancedSummaryTags: this.buildAdvancedSummaryTags(effHour)
    });
  },

  buildAdvancedSummaryTags(effHour) {
    const { clockMode, filterSeason, filterWeather, filterHabitat } = this.data;
    const effPad = (effHour < 10 ? '0' : '') + effHour;
    const seasonNames = {
      winter: '❄️ S1沐雪季',
      spring: '🌸 春季',
      summer: '☀️ 夏季',
      autumn: '🍁 秋季',
      all: '🗓️ 全季节'
    };
    const weatherNames = {
      all: '🌤️ 全天气',
      clear: '☀️ 晴朗',
      snow: '❄️ 仅降雪',
      rain: '🌧️ 仅降雨'
    };
    const tags = [];
    if (filterHabitat && filterHabitat !== 'all') {
      tags.push({
        key: 'habitat',
        text: '📍 ' + filterHabitat,
        active: true,
        removable: true
      });
    }
    tags.push(
      {
        key: 'time',
        text: (clockMode === 'manual' ? '🕒 推演 ' : '🕒 实时 ') + effPad + ':00',
        active: clockMode === 'manual',
        removable: false
      },
      {
        key: 'season',
        text: seasonNames[filterSeason] || '全季节',
        active: filterSeason !== 'winter',
        removable: false
      },
      {
        key: 'weather',
        text: weatherNames[filterWeather] || '全天气',
        active: filterWeather !== 'all',
        removable: false
      }
    );
    return tags;
  },

  toggleAdvancedFilters() {
    this.setData({ advancedExpanded: !this.data.advancedExpanded });
  },

  onToggleSortMode() {
    const next = this.data.sortMode === 'price_desc' ? 'category' : 'price_desc';
    this.setData({ sortMode: next });
    this.refreshClockList(false);
  },

  onLoadMore() {
    this.setData({ displayLimit: this.data.displayLimit + 30 });
    this.refreshClockList(true);
  },

  onSwitchTab(e) {
    const tab = e.currentTarget.dataset.tab;
    this.setData({ activeTab: tab });
  },

  setRealtimeMode() {
    this.setData({
      clockMode: 'realtime',
      manualHour: new Date().getHours()
    });
    this.tickClock();
    this.refreshClockList();
  },

  setManualMode() {
    this.setData({ clockMode: 'manual' });
    this.tickClock();
    this.refreshClockList();
  },

  onHourSliderChange(e) {
    const h = Number(e.detail.value) || 0;
    this.setData({
      clockMode: 'manual',
      manualHour: h
    });
    this.tickClock();
    this.refreshClockList();
  },

  onQuickHour(e) {
    const h = Number(e.currentTarget.dataset.hour) || 0;
    this.setData({
      clockMode: 'manual',
      manualHour: h
    });
    this.tickClock();
    this.refreshClockList();
  },

  onSearchInput(e) {
    this.setData({ searchQuery: e.detail.value || '' });
    this.refreshClockList();
  },

  onClearSearch() {
    this.setData({ searchQuery: '' });
    this.refreshClockList();
  },

  onSelectPlanet(e) {
    this.setData({ filterPlanet: e.currentTarget.dataset.val });
    this.refreshClockList();
  },

  onSelectSeason(e) {
    this.setData({ filterSeason: e.currentTarget.dataset.val });
    this.refreshClockList();
  },

  onSelectWeather(e) {
    this.setData({ filterWeather: e.currentTarget.dataset.val });
    this.refreshClockList();
  },

  onSelectCat(e) {
    const nextCat = e.currentTarget.dataset.val;
    const curHab = this.data.filterHabitat;
    const habStillValid = curHab === 'all' || DEFAULT_CREATURES.some(
      (c) => (nextCat === 'all' || c.category === nextCat) && c.habitat === curHab
    );
    this.setData({
      filterCat: nextCat,
      filterHabitat: habStillValid ? curHab : 'all'
    });
    this.refreshClockList();
  },

  onSelectHabitat(e) {
    this.setData({ filterHabitat: e.currentTarget.dataset.val });
    this.refreshClockList();
  },

  onClearHabitat() {
    this.setData({ filterHabitat: 'all' });
    this.refreshClockList();
  },

  onSelectHabitatFromCard(e) {
    const habitat = e.currentTarget.dataset.habitat;
    if (!habitat) return;
    if (this.data.filterHabitat === habitat && !this.data.searchQuery) {
      this.setData({ filterHabitat: 'all' });
      this.refreshClockList();
      wx.showToast({ title: '已取消栖息地筛选', icon: 'none' });
      return;
    }
    const curCat = this.data.filterCat;
    const catCompatible = curCat === 'all' || DEFAULT_CREATURES.some(
      (c) => c.category === curCat && c.habitat === habitat
    );
    this.setData({
      filterHabitat: habitat,
      searchQuery: '',
      filterCat: catCompatible ? curCat : 'all'
    });
    this.refreshClockList();
    wx.showToast({ title: '已筛选：' + habitat, icon: 'none' });
    wx.pageScrollTo({ scrollTop: 0, duration: 240 });
  },

  toggleActiveOnly() {
    this.setData({ activeOnly: !this.data.activeOnly });
    this.refreshClockList();
  },

  toggleLeavingSoon() {
    this.setData({ leavingSoonOnly: !this.data.leavingSoonOnly });
    this.refreshClockList();
  },

  toggleUncaughtOnly() {
    this.setData({ uncaughtOnly: !this.data.uncaughtOnly });
    this.refreshClockList();
  },

  resetAllFilters() {
    this.setData({
      activeOnly: false,
      leavingSoonOnly: false,
      uncaughtOnly: false,
      filterPlanet: 'all',
      filterSeason: 'all',
      filterWeather: 'all',
      filterCat: 'all',
      filterHabitat: 'all',
      searchQuery: ''
    });
    this.refreshClockList();
    wx.showToast({ title: '已展开全部物种', icon: 'none' });
  },

  onToggleCaught(e) {
    const id = e.currentTarget.dataset.id;
    const nextMap = { ...this.data.caughtMap };
    if (nextMap[id]) delete nextMap[id];
    else nextMap[id] = true;
    try {
      wx.setStorageSync(STORAGE_CAUGHT_KEY, nextMap);
    } catch (err) {}
    this.setData({ caughtMap: nextMap });
    this.refreshClockList(true);
  },

  copyFeedbackTemplate(e) {
    const name = e.currentTarget.dataset.name || '';
    const tpl = '【图鉴时段实测反馈】物种：' + name + ' | 实测出没时段：__点至__点 | 天气：__ | 售价：__金币';
    wx.setClipboardData({
      data: tpl,
      success() {
        wx.showToast({ title: '反馈模板已复制，可粘贴至作者主页留言', icon: 'none' });
      }
    });
  },

  // ==================== 九宫格果王模拟器逻辑 ====================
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

  // ==================== 速报卡与原生分享裂变 ====================
  openPosterModal() {
    const effHour = this.data.effectiveHour;
    const activeItems = this.data.filteredCreatures.length > 0
      ? this.data.filteredCreatures.slice(0, 5).map((c) => ({
          ...c,
          posterPrice: c.price !== null && c.price !== undefined ? (c.price + '币') : '待实测'
        }))
      : DEFAULT_CREATURES.filter((c) => isHourActive(effHour, c.startHour, c.endHour)).slice(0, 5).map((c) => ({
          ...c,
          catLabel: c.category === 'fish' ? '钓鱼' : (c.category === 'bug' ? '捕虫' : '赶海'),
          hourSpanText: formatHourSpan(c.startHour, c.endHour, c.timeSlot),
          posterPrice: c.price !== null && c.price !== undefined ? (c.price + '币') : '待实测'
        }));
    this.setData({
      showPosterModal: true,
      posterList: activeItems
    });
  },

  closePosterModal() {
    this.setData({ showPosterModal: false });
  },

  noop() {},

  copyViralText() {
    const names = this.data.posterList.map((i) => '【' + i.nameZh + '】').join('、') || '【沐雪白虾】【珍稀海岸蟹】';
    const text = '🌟S1沐雪季采集速报！当前（' + this.data.effectiveHourLabel + '）活跃物种：' + names + '！注意每日06:00刷新，种「果王」记得先升耕种技能Lv.6，饱满株+奇异株挖出移栽千万别手滑摘掉！微信搜小程序【种星生态钟】即可实时查时段与模拟九宫格排布~';
    wx.setClipboardData({
      data: text,
      success() {
        wx.showToast({ title: '速报文案已复制！', icon: 'success' });
      }
    });
  },

  onShareAppMessage() {
    return {
      title: '现在海边能抓啥？实时生态钟 & 九宫格果王排布模拟器',
      path: '/pages/index/index'
    };
  },

  onShareTimeline() {
    return {
      title: '种星生态钟 · 实时鱼虫赶海时段与果王杂交模拟器'
    };
  }
});
