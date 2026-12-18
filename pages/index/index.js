const { DEFAULT_CREATURES, buildCreatureTip } = require('../../utils/seedData');

const STORAGE_CAUGHT_KEY = 'zx_caught_omnidex_v1';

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
  if (timeSlot === 'day' || (startHour === 6 && endHour === 18)) return '白天 06:00-18:00';
  if (timeSlot === 'night' || (startHour === 18 && endHour === 6)) return '夜晚 18:00-06:00';
  if (startHour === 0 && endHour === 24) return '全天 00:00-24:00';
  const s = (startHour < 10 ? '0' : '') + startHour + ':00';
  const e = (endHour < 10 ? '0' : '') + endHour + ':00';
  return s + '-' + e;
}

function formatSeasonsLabel(seasons) {
  if (!seasons || seasons.length === 0 || seasons.indexOf('all') !== -1) return '全年';
  const map = { winter: '冬季', spring: '春季', summer: '夏季', autumn: '秋季' };
  const parts = seasons.map((s) => map[s] || s);
  return parts.join('、');
}

function formatPlanetTag(planets) {
  if (!planets || planets.length === 0 || planets.indexOf('all') !== -1) {
    return { label: '🌍 全地区', cls: 'tag-planet-all' };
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
  return { label: '🌍 全地区', cls: 'tag-planet-all' };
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

    showPosterModal: false,
    posterGenerating: false,
    posterImagePath: '',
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
    this.tickClock();
    this.refreshClockList();
    this.timer = setInterval(() => {
      this.tickClock();
    }, 1000);
  },

  onShow() {
    let savedCaught = {};
    try {
      savedCaught = wx.getStorageSync(STORAGE_CAUGHT_KEY) || {};
    } catch (e) {
      savedCaught = {};
    }
    this.setData({ caughtMap: savedCaught });
    this.refreshClockList(true);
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
      all: '任意天气',
      snow: '❄️ 雪天',
      clear: '☀️ 晴朗',
      rain: '🌧️ 雨天'
    };
    const tierClsMap = {
      Common: 'tier-common',
      Rare: 'tier-rare',
      Stellar: 'tier-stellar'
    };
    const tierLabelMap = {
      Common: '普通',
      Rare: '稀有',
      Stellar: '⭐ 星耀'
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

      if (q) {
        const hay = (c.nameZh + ' ' + c.nameEn + ' ' + (c.typeZh || '') + ' ' + c.habitat + ' ' + (c.customTip || '')).toLowerCase();
        if (hay.indexOf(q) === -1) return;
      }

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
      return Object.assign({}, c, {
        isCaught,
        catIcon: c.icon || catInfo.icon,
        iconImg: '/assets/icons/' + c.id + '.png',
        catLabel: c.typeZh ? (catInfo.label + '·' + c.typeZh) : catInfo.label,
        planetLabel: planetInfo.label,
        planetCls: planetInfo.cls,
        tierCls: tierClsMap[c.tier] || 'tier-common',
        tierLabel: tierLabelMap[c.tier] || c.tier,
        weatherLabel: weatherMap[c.weather] || '任意天气',
        seasonLabel: formatSeasonsLabel(c.seasons),
        priceText: hasPrice ? ('💰 最高 ' + c.price + ' 碎钱') : '💰 售价待实测',
        sizeText: c.size ? ('📏 ' + c.size + ' cm') : '',
        tip: buildCreatureTip(c),
        verifyText: hasPrice ? '✓ v1.0 实测图鉴数据' : 'v1.0 实测图鉴 · 售价待补全',
        verifyCls: hasPrice ? 'verify-verified' : 'verify-note',
        hourSpanText: formatHourSpan(c.startHour, c.endHour, c.timeSlot),
        statusText,
        statusCls,
        ticks
      });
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
      all: '🗓️ 全年'
    };
    const weatherNames = {
      all: '🌤️ 任意天气',
      clear: '☀️ 晴朗',
      snow: '❄️ 雪天',
      rain: '🌧️ 雨天'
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
        text: seasonNames[filterSeason] || '全年',
        active: filterSeason !== 'winter',
        removable: false
      },
      {
        key: 'weather',
        text: weatherNames[filterWeather] || '任意天气',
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

  onOpenSimulator() {
    wx.navigateTo({ url: '/subpackages/simulator/pages/index/index' });
  },

  onOpenSnowfall() {
    wx.navigateTo({ url: '/subpackages/snowfall/pages/index/index' });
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
    const nextMap = Object.assign({}, this.data.caughtMap);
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
    const tpl = '【图鉴时段实测反馈】物种：' + name + ' | 实测出没时段：__点至__点 | 天气：__ | 售价：__碎钱';
    wx.setClipboardData({
      data: tpl,
      success() {
        wx.showToast({ title: '反馈模板已复制，可粘贴至作者主页留言', icon: 'none' });
      }
    });
  },

  // ==================== 速报卡 Canvas 2D 生图与原生分享 ====================
  openPosterModal() {
    const effHour = this.data.effectiveHour;
    const catShortMap = { fish: '钓鱼', bug: '捕虫', sea: '赶海' };
    const tierLabelMap = { Common: '普通', Rare: '稀有', Stellar: '⭐ 星耀' };
    const formatShortSpan = (s, e, slot) => {
      if (slot === 'day' || (s === 6 && e === 18)) return '白天 06-18';
      if (slot === 'night' || (s === 18 && e === 6)) return '夜晚 18-06';
      if (s === 0 && e === 24) return '全天';
      const ps = (s < 10 ? '0' : '') + s;
      const pe = (e < 10 ? '0' : '') + e;
      return ps + ':00-' + pe + ':00';
    };
    const buildPosterItem = (c) => Object.assign({}, c, {
      iconImg: c.iconImg || ('/assets/icons/' + c.id + '.png'),
      catShort: catShortMap[c.category] || '采集',
      catLabel: c.catLabel || catShortMap[c.category] || '采集',
      tierLabel: c.tierLabel || tierLabelMap[c.tier] || '普通',
      hourSpanText: c.hourSpanText || formatHourSpan(c.startHour, c.endHour, c.timeSlot),
      shortSpanText: formatShortSpan(c.startHour, c.endHour, c.timeSlot),
      posterPriceNum: c.price !== null && c.price !== undefined ? String(c.price) : '',
      posterPrice: c.price !== null && c.price !== undefined ? (c.price + ' 碎钱') : '待实测'
    });

    const sourceList = this.data.filteredCreatures.length > 0
      ? this.data.filteredCreatures.slice(0, 5)
      : DEFAULT_CREATURES.filter((c) => isHourActive(effHour, c.startHour, c.endHour)).slice(0, 5);
    const activeItems = sourceList.map(buildPosterItem);
    this.setData({
      showPosterModal: true,
      posterGenerating: true,
      posterImagePath: '',
      posterList: activeItems
    });
    this.generatePosterImage(activeItems);
  },

  drawRoundedRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  },

  drawPill(ctx, x, y, w, h, r, bg, textColor, text, font, borderColor) {
    ctx.save();
    this.drawRoundedRect(ctx, x, y, w, h, r);
    ctx.fillStyle = bg;
    ctx.fill();
    if (borderColor) {
      ctx.strokeStyle = borderColor;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
    ctx.fillStyle = textColor;
    ctx.font = font;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x + w / 2, y + h / 2 + 0.5);
    ctx.restore();
  },

  fitEllipsisText(ctx, text, maxW) {
    if (!text) return '';
    if (typeof ctx.measureText !== 'function') return text;
    if (ctx.measureText(text).width <= maxW) return text;
    let out = text;
    while (out.length > 1 && ctx.measureText(out + '…').width > maxW) {
      out = out.slice(0, -1);
    }
    return out + '…';
  },

  loadCanvasImage(canvas, src) {
    return new Promise((resolve) => {
      if (!src || !canvas || typeof canvas.createImage !== 'function') {
        resolve(null);
        return;
      }
      const img = canvas.createImage();
      let settled = false;
      const done = (val) => {
        if (!settled) {
          settled = true;
          resolve(val);
        }
      };
      img.onload = () => done(img);
      img.onerror = () => done(null);
      img.src = src;
      setTimeout(() => done(null), 2500);
    });
  },

  generatePosterImage(items) {
    if (typeof wx.createSelectorQuery !== 'function') {
      this.setData({ posterGenerating: false });
      return;
    }
    const query = wx.createSelectorQuery();
    query.select('#posterCanvas').fields({ node: true, size: true }).exec(async (res) => {
      try {
        const nodeWrap = res && res[0];
        if (!nodeWrap || !nodeWrap.node) {
          this.setData({ posterGenerating: false });
          return;
        }
        const canvas = nodeWrap.node;
        const ctx = canvas.getContext('2d');
        const W = 680;
        const H = 980;
        const sys = wx.getWindowInfo ? wx.getWindowInfo() : (wx.getSystemInfoSync ? wx.getSystemInfoSync() : { pixelRatio: 2 });
        const dpr = Math.min(2, sys.pixelRatio || 2);
        canvas.width = W * dpr;
        canvas.height = H * dpr;
        ctx.scale(dpr, dpr);

        const measureW = (txt, font) => {
          ctx.font = font;
          return typeof ctx.measureText === 'function' ? ctx.measureText(txt).width : txt.length * 16;
        };

        // 1. 整体柔和渐变背景
        const bgGrad = ctx.createLinearGradient(0, 0, W, H);
        bgGrad.addColorStop(0, '#eef2ff');
        bgGrad.addColorStop(0.5, '#f8fafc');
        bgGrad.addColorStop(1, '#ecfdf5');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, W, H);

        // 2. 顶部极光星空横幅（带星尘光晕装饰）
        const heroX = 24;
        const heroY = 24;
        const heroW = W - 48;
        const heroH = 204;
        ctx.save();
        this.drawRoundedRect(ctx, heroX, heroY, heroW, heroH, 28);
        ctx.clip();
        const heroGrad = ctx.createLinearGradient(heroX, heroY, heroX + heroW, heroY + heroH);
        heroGrad.addColorStop(0, '#1e1b4b');
        heroGrad.addColorStop(0.55, '#3730a3');
        heroGrad.addColorStop(1, '#0284c7');
        ctx.fillStyle = heroGrad;
        ctx.fillRect(heroX, heroY, heroW, heroH);

        // 星空柔光装饰圆与星点
        ctx.fillStyle = 'rgba(255,255,255,0.07)';
        ctx.beginPath();
        ctx.arc(heroX + heroW - 44, heroY + 34, 96, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(heroX + heroW - 140, heroY + heroH + 10, 74, 0, Math.PI * 2);
        ctx.fill();
        const stars = [[500, 62, 3], [548, 128, 2.5], [442, 166, 2], [602, 160, 3], [360, 56, 2]];
        ctx.fillStyle = 'rgba(254, 240, 138, 0.55)';
        stars.forEach(([sx, sy, sr]) => {
          ctx.beginPath();
          ctx.arc(sx, sy, sr, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.restore();

        // 顶部左右胶囊（按真实字宽动态计算，彻底杜绝溢出）
        const brandTxt = '✦ 微信小程序 · 种星手帐';
        const brandFont = 'bold 19px sans-serif';
        const brandW = Math.ceil(measureW(brandTxt, brandFont)) + 34;
        this.drawPill(ctx, heroX + 24, heroY + 22, brandW, 36, 18, 'rgba(255,255,255,0.18)', '#ffffff', brandTxt, brandFont, 'rgba(255,255,255,0.28)');

        const activeTxt = '当前可抓 ' + this.data.activeNowCount + ' 种';
        const activeFont = 'bold 19px sans-serif';
        const activeW = Math.ceil(measureW(activeTxt, activeFont)) + 32;
        this.drawPill(ctx, heroX + heroW - 24 - activeW, heroY + 22, activeW, 36, 18, '#fef3c7', '#92400e', activeTxt, activeFont);

        // 主标题与细分隔线
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 38px sans-serif';
        ctx.fillText('种星手帐 · 今日采集速报', heroX + 24, heroY + 98);

        ctx.fillStyle = 'rgba(255,255,255,0.2)';
        ctx.fillRect(heroX + 24, heroY + 128, heroW - 48, 1.5);

        // 副信息两行清晰排布
        ctx.fillStyle = '#e0f2fe';
        ctx.font = '21px sans-serif';
        ctx.fillText('S1 沐雪季  ·  ' + this.data.effectiveHourLabel + '  ·  图鉴已点亮 ' + this.data.caughtCount + '/' + this.data.totalCount, heroX + 24, heroY + 154);

        ctx.fillStyle = '#fde68a';
        ctx.font = 'bold 19px sans-serif';
        ctx.fillText('● ' + this.data.resetCountdownText, heroX + 24, heroY + 184);

        // 3. 列表区标题栏
        const secY = 258;
        this.drawRoundedRect(ctx, 26, secY - 12, 8, 24, 4);
        ctx.fillStyle = '#4f46e5';
        ctx.fill();

        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('高价值活跃物种 TOP ' + items.length, 44, secY);

        const sortHint = '按最高售价排序';
        const sortFont = 'bold 17px sans-serif';
        const sortW = Math.ceil(measureW(sortHint, sortFont)) + 24;
        this.drawPill(ctx, W - 24 - sortW, secY - 14, sortW, 28, 14, '#e0e7ff', '#4338ca', sortHint, sortFont);

        // 预加载 5 张物种真实图标
        const loadedIcons = await Promise.all(
          items.map((item) => this.loadCanvasImage(canvas, item.iconImg))
        );

        // 4. 5 张物种卡片（左右严格对称 + 右侧品质徽章垂直齐平）
        let y = 286;
        const rowH = 92;
        const rowGap = 12;
        const rightEdge = W - 44;
        const badgeW = 84;
        const badgeH = 26;
        const badgeX = rightEdge - badgeW;

        items.forEach((item, idx) => {
          // 柔和卡片阴影
          ctx.save();
          ctx.shadowColor = 'rgba(15, 23, 42, 0.06)';
          ctx.shadowBlur = 14;
          ctx.shadowOffsetX = 0;
          ctx.shadowOffsetY = 4;
          this.drawRoundedRect(ctx, 24, y, W - 48, rowH, 22);
          ctx.fillStyle = '#ffffff';
          ctx.fill();
          ctx.restore();

          this.drawRoundedRect(ctx, 24, y, W - 48, rowH, 22);
          ctx.strokeStyle = item.tier === 'Stellar' ? '#fde68a' : '#e2e8f0';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          // 左侧淡色图标方框（保持原图比例 aspectFit，不拉伸变形）
          const boxX = 40;
          const boxY = y + 12;
          const boxS = 68;
          this.drawRoundedRect(ctx, boxX, boxY, boxS, boxS, 18);
          ctx.fillStyle = item.tier === 'Stellar' ? '#fffbeb' : '#f0f9ff';
          ctx.fill();

          const img = loadedIcons[idx];
          if (img) {
            const iw = img.width || 54;
            const ih = img.height || 54;
            const scale = Math.min(54 / iw, 54 / ih);
            const dw = iw * scale;
            const dh = ih * scale;
            ctx.drawImage(img, boxX + (boxS - dw) / 2, boxY + (boxS - dh) / 2, dw, dh);
          }

          // 左上角极简序号微标（01~05）
          this.drawPill(ctx, boxX - 4, boxY - 4, 24, 20, 8, idx === 0 ? '#f59e0b' : '#4f46e5', '#ffffff', String(idx + 1), 'bold 13px sans-serif');

          // 中间两行文字（充足宽度 360px，完整显示栖息地与时段不截断）
          const textX = 124;
          const maxTextW = badgeX - textX - 18;
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = '#0f172a';
          ctx.font = 'bold 26px sans-serif';
          ctx.fillText(this.fitEllipsisText(ctx, item.nameZh || '', maxTextW), textX, y + 32);

          ctx.fillStyle = '#64748b';
          ctx.font = '20px sans-serif';
          const metaLine = (item.catShort || '采集') + ' · ' + (item.habitat || '全区域') + ' · ' + (item.shortSpanText || '全天');
          ctx.fillText(this.fitEllipsisText(ctx, metaLine, maxTextW), textX, y + 65);

          // 右侧两行严格右对齐：上行售价、下行统一等宽品质徽章（五排垂直齐平！）
          ctx.textAlign = 'right';
          ctx.textBaseline = 'middle';
          if (item.posterPriceNum) {
            ctx.fillStyle = '#b45309';
            ctx.font = 'bold 18px sans-serif';
            ctx.fillText(' 币', rightEdge, y + 32);
            const unitW = measureW(' 币', 'bold 18px sans-serif');
            ctx.fillStyle = '#d97706';
            ctx.font = 'bold 28px sans-serif';
            ctx.fillText(item.posterPriceNum, rightEdge - unitW, y + 30);
          } else {
            ctx.fillStyle = '#94a3b8';
            ctx.font = 'bold 22px sans-serif';
            ctx.fillText('待实测', rightEdge, y + 30);
          }

          const isStellar = item.tier === 'Stellar';
          const isRare = item.tier === 'Rare';
          const pillText = isStellar ? '★ 星耀' : (isRare ? '◆ 稀有' : '● 普通');
          const pillBg = isStellar ? '#fef3c7' : (isRare ? '#dbeafe' : '#f1f5f9');
          const pillFg = isStellar ? '#b45309' : (isRare ? '#1d4ed8' : '#475569');
          const pillBd = isStellar ? '#fcd34d' : (isRare ? '#93c5fd' : '#cbd5e1');
          this.drawPill(ctx, badgeX, y + 51, badgeW, badgeH, 13, pillBg, pillFg, pillText, 'bold 17px sans-serif', pillBd);

          y += rowH + rowGap;
        });

        // 5. 底部果王 & 3星防误卖金句卡片（带左侧金条装饰）
        const tipY = 812;
        const tipH = 78;
        this.drawRoundedRect(ctx, 24, tipY, W - 48, tipH, 20);
        ctx.fillStyle = '#fffbeb';
        ctx.fill();
        ctx.strokeStyle = '#fde68a';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        this.drawRoundedRect(ctx, 36, tipY + 14, 6, tipH - 28, 3);
        ctx.fillStyle = '#f59e0b';
        ctx.fill();

        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#92400e';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('果王口诀：耕种 Lv.6，丰硕 + 奇异母株移栽 2×2 四合一（勿摘）', 54, tipY + 27);
        ctx.fillStyle = '#b45309';
        ctx.font = '19px sans-serif';
        ctx.fillText('万象防坑：星耀 3 星 / 焕彩请先留 1 只在背包或缸里再替换', 54, tipY + 55);

        // 6. 高级深色品牌署名底栏
        const footY = 904;
        const footH = 54;
        const footGrad = ctx.createLinearGradient(24, footY, W - 24, footY);
        footGrad.addColorStop(0, '#0f172a');
        footGrad.addColorStop(1, '#1e293b');
        this.drawRoundedRect(ctx, 24, footY, W - 48, footH, 18);
        ctx.fillStyle = footGrad;
        ctx.fill();

        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#fde68a';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('✦', 44, footY + footH / 2 + 1);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 21px sans-serif';
        ctx.fillText('微信搜索小程序「种星手帐」', 70, footY + footH / 2 + 1);

        ctx.textAlign = 'right';
        ctx.fillStyle = '#93c5fd';
        ctx.font = '18px sans-serif';
        ctx.fillText('实时生态钟 · 沐雪季 · 花卉果王', W - 44, footY + footH / 2 + 1);
        ctx.textAlign = 'left';

        wx.canvasToTempFilePath({
          canvas,
          fileType: 'png',
          quality: 1,
          success: (out) => {
            this.setData({
              posterImagePath: out.tempFilePath || '',
              posterGenerating: false
            });
          },
          fail: () => {
            this.setData({ posterGenerating: false });
          }
        });
      } catch (e) {
        this.setData({ posterGenerating: false });
      }
    });
  },

  sharePosterImage() {
    const filePath = this.data.posterImagePath;
    if (!filePath) {
      wx.showToast({ title: '海报正在生成，请稍候', icon: 'none' });
      return;
    }
    if (typeof wx.showShareImageMenu === 'function') {
      wx.showShareImageMenu({
        path: filePath,
        fail: () => {
          wx.showToast({ title: '可长按上方海报图转发给好友', icon: 'none' });
        }
      });
    } else {
      wx.showToast({ title: '请长按上方海报图转发或点保存到相册', icon: 'none' });
    }
  },

  savePosterToAlbum() {
    const filePath = this.data.posterImagePath;
    if (!filePath) {
      wx.showToast({ title: '海报正在生成，请稍候', icon: 'none' });
      return;
    }
    wx.saveImageToPhotosAlbum({
      filePath,
      success: () => {
        wx.showToast({ title: '速报图已保存到相册！', icon: 'success' });
      },
      fail: (err) => {
        const msg = (err && err.errMsg) || '';
        if (msg.indexOf('auth deny') !== -1 || msg.indexOf('authorize') !== -1) {
          wx.showModal({
            title: '需要相册权限',
            content: '请允许保存图片到相册，以便分享「种星手帐」速报海报。',
            confirmText: '去开启',
            success: (r) => {
              if (r.confirm && wx.openSetting) wx.openSetting();
            }
          });
        } else {
          wx.showToast({ title: '可长按上方海报图手动保存', icon: 'none' });
        }
      }
    });
  },

  closePosterModal() {
    this.setData({ showPosterModal: false });
  },

  noop() {},

  copyViralText() {
    const names = this.data.posterList.map((i) => '【' + i.nameZh + '】').join('、') || '【沐雪白虾】【珍稀海岸蟹】';
    const text = '🌟S1沐雪季采集速报！当前（' + this.data.effectiveHourLabel + '）活跃物种：' + names + '！注意每日06:00刷新，种 2×2「梦幻果王」先升耕种 Lv.6，丰硕+奇异用铲子移栽勿采摘，冲果王用精品提质肥禁用速生肥！微信搜小程序【种星手帐】即可实时查时段、沐雪季与花卉果王~';
    wx.setClipboardData({
      data: text,
      success() {
        wx.showToast({ title: '速报文案已复制！', icon: 'success' });
      }
    });
  },

  onShareAppMessage() {
    return {
      title: '种星手帐 · 实时生态钟 / 沐雪季 / 花卉配种与果王模拟',
      path: '/pages/index/index'
    };
  },

  onShareTimeline() {
    return {
      title: '种星手帐 · 实时鱼虫赶海生态钟与果王花卉笔记'
    };
  }
});
