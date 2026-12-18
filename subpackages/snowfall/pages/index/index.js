const { DEFAULT_CREATURES, buildCreatureTip } = require('../../../../utils/seedData');
const {
  EVENT_META,
  SNOWFALL_ISLETS,
  SNOWFALL_NEIGHBORS,
  VOYAGE_GUIDES
} = require('../../data/snowfallData');

const STORAGE_CAUGHT_KEY = 'zx_caught_omnidex_v1';
const STORAGE_SNOWFALL_KEY = 'zx_snowfall_progress_v1';

const SNOWFALL_CREATURES = DEFAULT_CREATURES.filter(
  (c) => c.planets && c.planets.indexOf('snowfall') !== -1
);

const NEIGHBOR_STAGE_LIST = [
  { stage: 0, label: '未偶遇', cls: 'nb-st-0', nextHint: '点击记录偶遇' },
  { stage: 1, label: '偶遇 1 次', cls: 'nb-st-1', nextHint: '还差 1 次偶遇' },
  { stage: 2, label: '可邀请 (2次)', cls: 'nb-st-2', nextHint: '亲密 Lv.2 可邀' },
  { stage: 3, label: '已入住星球', cls: 'nb-st-3', nextHint: '已定居 ✓' }
];

function getGameDayKey(dateObj) {
  const d = new Date(dateObj.getTime());
  if (d.getHours() < 6) {
    d.setDate(d.getDate() - 1);
  }
  const y = d.getFullYear();
  const m = (d.getMonth() + 1 < 10 ? '0' : '') + (d.getMonth() + 1);
  const day = (d.getDate() < 10 ? '0' : '') + d.getDate();
  return y + '-' + m + '-' + day;
}

function getEventCountdownText() {
  const now = new Date();
  const end = new Date(2027, 1, 22, 23, 59, 59);
  const diffMs = end.getTime() - now.getTime();
  if (diffMs <= 0) {
    return '活动已结束（H84 星屿常驻开放）';
  }
  const days = Math.ceil(diffMs / 86400000);
  return '距赛季结束剩 ' + days + ' 天';
}

function loadSavedJson(key, fallback) {
  try {
    const val = wx.getStorageSync(key);
    return val && typeof val === 'object' ? val : fallback;
  } catch (e) {
    return fallback;
  }
}

Page({
  data: {
    eventMeta: EVENT_META,
    countdownText: getEventCountdownText(),
    activeSection: 'creatures', // creatures | islets | neighbors

    // 4 项总进度
    caughtSnowfallCount: 0,
    totalSnowfallCount: SNOWFALL_CREATURES.length,
    caughtPct: 0,
    exploredIsletsCount: 0,
    totalIsletsCount: SNOWFALL_ISLETS.length,
    driftingStars: 0,
    totalStarsCount: EVENT_META.totalStars,
    starsPct: 0,
    invitedNeighborsCount: 0,
    totalNeighborsCount: SNOWFALL_NEIGHBORS.length,

    // 每日 06:00 重置星锚囤货状态
    anchorBoughtToday: false,
    todayDayKey: '',

    // 生物筛选与列表
    caughtMap: {},
    filterCat: 'all',
    filterTier: 'all',
    uncaughtOnly: false,
    sortMode: 'price_desc',
    searchQuery: '',
    catCounts: { all: 0, fish: 0, sea: 0, bug: 0 },
    filteredCreatures: [],

    // 12 星屿视图（按初始 8 座 / 进阶 4 座分组）
    initialIslets: [],
    bonusIslets: [],
    bonusUnlocked: false,

    // 3 限定友邻视图
    neighborCards: [],

    // 实用航行攻略
    voyageGuides: VOYAGE_GUIDES,
    guidesExpanded: false,

    // 本地状态镜像
    progressState: {
      exploredIslets: {},
      driftingStars: 0,
      neighborStates: {},
      anchorBoughtDayKey: ''
    }
  },

  onLoad() {
    this.syncAllFromStorage();
  },

  onShow() {
    this.syncAllFromStorage();
  },

  syncAllFromStorage() {
    const caughtMap = loadSavedJson(STORAGE_CAUGHT_KEY, {});
    const savedProgress = loadSavedJson(STORAGE_SNOWFALL_KEY, {});
    const progressState = {
      exploredIslets: savedProgress.exploredIslets || {},
      driftingStars: Math.max(0, Math.min(EVENT_META.totalStars, Number(savedProgress.driftingStars) || 0)),
      neighborStates: savedProgress.neighborStates || {},
      anchorBoughtDayKey: savedProgress.anchorBoughtDayKey || ''
    };
    const todayDayKey = getGameDayKey(new Date());

    const catCounts = { all: SNOWFALL_CREATURES.length, fish: 0, sea: 0, bug: 0 };
    SNOWFALL_CREATURES.forEach((c) => {
      if (catCounts[c.category] !== undefined) catCounts[c.category]++;
    });

    this.setData({
      caughtMap,
      progressState,
      catCounts,
      todayDayKey,
      countdownText: getEventCountdownText(),
      anchorBoughtToday: progressState.anchorBoughtDayKey === todayDayKey
    });

    this.refreshCreatureView();
    this.refreshIsletView();
    this.refreshNeighborView();
  },

  saveProgress(nextProgress) {
    try {
      wx.setStorageSync(STORAGE_SNOWFALL_KEY, nextProgress);
    } catch (e) {}
    this.setData({
      progressState: nextProgress,
      anchorBoughtToday: nextProgress.anchorBoughtDayKey === this.data.todayDayKey
    });
  },

  // ==================== 顶部导航跳转 ====================
  onBackToClock() {
    const pages = getCurrentPages();
    if (pages.length > 1) {
      wx.navigateBack({ delta: 1 });
    } else {
      wx.reLaunch({ url: '/pages/index/index' });
    }
  },

  onOpenSimulator() {
    wx.redirectTo({ url: '/subpackages/simulator/pages/index/index' });
  },

  onSwitchSection(e) {
    const sec = e.currentTarget.dataset.sec;
    if (!sec) return;
    this.setData({ activeSection: sec });
  },

  toggleGuides() {
    this.setData({ guidesExpanded: !this.data.guidesExpanded });
  },

  // ==================== 每日 06:00 星锚打卡 ====================
  onToggleAnchorToday() {
    const todayKey = getGameDayKey(new Date());
    const next = Object.assign({}, this.data.progressState, {
      anchorBoughtDayKey: this.data.progressState.anchorBoughtDayKey === todayKey ? '' : todayKey
    });
    this.setData({ todayDayKey: todayKey });
    this.saveProgress(next);
    wx.showToast({
      title: next.anchorBoughtDayKey === todayKey ? '已打卡今日星锚限购 (明日06:00重置)' : '已取消今日星锚打卡',
      icon: 'none'
    });
  },

  // ==================== 48 种沐雪限定生物 ====================
  refreshCreatureView() {
    const { caughtMap, filterCat, filterTier, uncaughtOnly, sortMode, searchQuery } = this.data;
    const q = (searchQuery || '').trim().toLowerCase();
    const catMap = {
      fish: { icon: '🎣', label: '钓鱼' },
      bug: { icon: '🦋', label: '捕虫' },
      sea: { icon: '🦀', label: '赶海' }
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

    let caughtSnowfallCount = 0;
    const matched = [];

    SNOWFALL_CREATURES.forEach((c) => {
      const isCaught = Boolean(caughtMap[c.id]);
      if (isCaught) caughtSnowfallCount++;

      if (filterCat !== 'all' && c.category !== filterCat) return;
      if (filterTier !== 'all' && c.tier !== filterTier) return;
      if (uncaughtOnly && isCaught) return;

      if (q) {
        const hay = (c.nameZh + ' ' + c.nameEn + ' ' + (c.typeZh || '') + ' ' + (c.habitat || '')).toLowerCase();
        if (hay.indexOf(q) === -1) return;
      }
      matched.push({ raw: c, isCaught });
    });

    if (sortMode === 'category') {
      const order = { fish: 0, sea: 1, bug: 2 };
      matched.sort((a, b) => {
        const co = (order[a.raw.category] || 0) - (order[b.raw.category] || 0);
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

    const filteredCreatures = matched.map(({ raw: c, isCaught }) => {
      const ci = catMap[c.category] || catMap.fish;
      const hasPrice = c.price !== null && c.price !== undefined;
      return {
        id: c.id,
        nameZh: c.nameZh,
        nameEn: c.nameEn,
        isCaught,
        iconImg: '/assets/icons/' + c.id + '.png',
        catIcon: c.icon || ci.icon,
        catLabel: c.typeZh ? (ci.label + '·' + c.typeZh) : ci.label,
        tier: c.tier,
        tierLabel: tierLabelMap[c.tier] || '普通',
        tierCls: tierClsMap[c.tier] || 'tier-common',
        habitat: c.habitat || '禾夏 H84 星屿',
        priceText: hasPrice ? ('💰 ' + c.price + ' 金币') : '💰 待实测',
        sizeText: c.size ? ('📏 ' + c.size + ' cm') : '',
        tip: buildCreatureTip(c),
        keep3StarHint: c.tier === 'Stellar'
      };
    });

    const total = SNOWFALL_CREATURES.length || 48;
    this.setData({
      caughtSnowfallCount,
      caughtPct: Math.round((caughtSnowfallCount / total) * 100),
      filteredCreatures
    });
  },

  onSelectCat(e) {
    this.setData({ filterCat: e.currentTarget.dataset.val || 'all' });
    this.refreshCreatureView();
  },

  onSelectTier(e) {
    this.setData({ filterTier: e.currentTarget.dataset.val || 'all' });
    this.refreshCreatureView();
  },

  onToggleUncaughtOnly() {
    this.setData({ uncaughtOnly: !this.data.uncaughtOnly });
    this.refreshCreatureView();
  },

  onToggleSortMode() {
    this.setData({ sortMode: this.data.sortMode === 'price_desc' ? 'category' : 'price_desc' });
    this.refreshCreatureView();
  },

  onSearchInput(e) {
    this.setData({ searchQuery: e.detail.value || '' });
    this.refreshCreatureView();
  },

  onClearSearch() {
    this.setData({ searchQuery: '' });
    this.refreshCreatureView();
  },

  onToggleCaught(e) {
    const id = e.currentTarget.dataset.id;
    if (!id) return;
    const nextMap = Object.assign({}, this.data.caughtMap);
    if (nextMap[id]) delete nextMap[id];
    else nextMap[id] = true;
    try {
      wx.setStorageSync(STORAGE_CAUGHT_KEY, nextMap);
    } catch (err) {}
    this.setData({ caughtMap: nextMap });
    this.refreshCreatureView();
  },

  // ==================== 12 星屿 & 14 漂流星 ====================
  refreshIsletView() {
    const { exploredIslets, driftingStars } = this.data.progressState;
    let exploredCount = 0;
    let initialDoneCount = 0;

    const initialIslets = [];
    const bonusIslets = [];

    SNOWFALL_ISLETS.forEach((item) => {
      const done = Boolean(exploredIslets[item.id]);
      if (done) {
        exploredCount++;
        if (item.phase === 'initial') initialDoneCount++;
      }
      const viewItem = Object.assign({}, item, { done });
      if (item.phase === 'initial') initialIslets.push(viewItem);
      else bonusIslets.push(viewItem);
    });

    this.setData({
      exploredIsletsCount: exploredCount,
      driftingStars,
      starsPct: Math.round((driftingStars / EVENT_META.totalStars) * 100),
      initialIslets,
      bonusIslets,
      bonusUnlocked: initialDoneCount >= 8
    });
  },

  onToggleIslet(e) {
    const id = e.currentTarget.dataset.id;
    if (!id) return;
    const nextExplored = Object.assign({}, this.data.progressState.exploredIslets);
    if (nextExplored[id]) delete nextExplored[id];
    else nextExplored[id] = true;
    const next = Object.assign({}, this.data.progressState, { exploredIslets: nextExplored });
    this.saveProgress(next);
    this.refreshIsletView();
  },

  onStepStars(e) {
    const delta = Number(e.currentTarget.dataset.delta) || 0;
    const cur = this.data.progressState.driftingStars || 0;
    const nextVal = Math.max(0, Math.min(EVENT_META.totalStars, cur + delta));
    const next = Object.assign({}, this.data.progressState, { driftingStars: nextVal });
    this.saveProgress(next);
    this.refreshIsletView();
  },

  // ==================== 3 位限定友邻 ====================
  refreshNeighborView() {
    const { neighborStates } = this.data.progressState;
    let invitedCount = 0;

    const neighborCards = SNOWFALL_NEIGHBORS.map((n) => {
      const rawStage = Number(neighborStates[n.id]) || 0;
      const stage = Math.max(0, Math.min(3, rawStage));
      if (stage === 3) invitedCount++;
      const stageMeta = NEIGHBOR_STAGE_LIST[stage] || NEIGHBOR_STAGE_LIST[0];
      return Object.assign({}, n, {
        stage,
        stageLabel: stageMeta.label,
        stageCls: stageMeta.cls,
        stageHint: stageMeta.nextHint
      });
    });

    this.setData({
      invitedNeighborsCount: invitedCount,
      neighborCards
    });
  },

  onCycleNeighborStage(e) {
    const id = e.currentTarget.dataset.id;
    if (!id) return;
    const cur = Number(this.data.progressState.neighborStates[id]) || 0;
    const nextStage = (cur + 1) % 4;
    const nextStates = Object.assign({}, this.data.progressState.neighborStates);
    nextStates[id] = nextStage;
    const next = Object.assign({}, this.data.progressState, { neighborStates: nextStates });
    this.saveProgress(next);
    this.refreshNeighborView();
    const meta = NEIGHBOR_STAGE_LIST[nextStage];
    wx.showToast({ title: '已更新为：' + meta.label, icon: 'none' });
  },

  // ==================== 进度速报与转发 ====================
  onCopySummary() {
    const {
      caughtSnowfallCount,
      totalSnowfallCount,
      exploredIsletsCount,
      totalIsletsCount,
      driftingStars,
      totalStarsCount,
      invitedNeighborsCount,
      totalNeighborsCount,
      countdownText
    } = this.data;

    const text =
      '❄️ S1沐雪季·禾夏H84探索进度播报（' + countdownText + '）\n' +
      '🐟 限定生物：' + caughtSnowfallCount + '/' + totalSnowfallCount + '（全收集解锁【万象之书】+称号）\n' +
      '🏝️ 限定星屿：' + exploredIsletsCount + '/' + totalIsletsCount + '｜✨ 旅行漂流星：' + driftingStars + '/' + totalStarsCount + '\n' +
      '🎁 限定友邻入住：' + invitedNeighborsCount + '/' + totalNeighborsCount + '（绵朵莉/热贝尔/鹤玉）\n' +
      '💡 记得每日买满 3 枚星锚，抓到 3 星/焕彩先留背包再捐万象馆！微信搜【种星手帐】查全攻略~';

    wx.setClipboardData({
      data: text,
      success() {
        wx.showToast({ title: '沐雪季进度速报已复制！', icon: 'success' });
      }
    });
  },

  onShareAppMessage() {
    return {
      title: '种星手帐 · S1 沐雪季专题：48 限定生物 / 12 星屿 / 3 友邻攻略',
      path: '/subpackages/snowfall/pages/index/index'
    };
  },

  onShareTimeline() {
    return {
      title: '种星手帐 · S1 沐雪季禾夏 H84 全收集攻略与打卡'
    };
  }
});
