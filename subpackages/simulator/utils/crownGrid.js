// 九宫格内的布局、可判定区域与生长过程。概率参数仅用于模拟演示。
const SQUARES = [[0, 1, 3, 4], [1, 2, 4, 5], [3, 4, 6, 7], [4, 5, 7, 8]];

function cell(type, fert = 'none') {
  const value = { type, fert, grownNormal: false };
  if (type === 'normal') value.age = 0;
  return value;
}

function createEmptyGrid() {
  return Array.from({ length: 9 }, () => cell('empty'));
}

function presetGrid(preset) {
  const g = createEmptyGrid();
  if (preset === 'stage1_plump') {
    for (let i = 0; i < 6; i++) g[i] = cell('normal', i < 4 ? 'quality' : 'none');
  } else if (preset === 'stage2_strange') {
    for (let i = 0; i < 3; i++) {
      g[i] = cell('normal', 'quality');
      g[i + 3] = cell('other_crop');
    }
  } else if (preset === 'stage3_3x3') {
    for (let i = 0; i < 9; i++) g[i] = cell('normal', 'quality');
    g[4] = cell('plump');
    g[3] = cell('strange');
  } else {
    g[0] = cell('plump');
    g[1] = cell('strange');
    g[3] = cell('normal', 'quality');
    g[4] = cell('normal', 'quality');
    if (preset.indexOf('radiant_') === 0) {
      const flowerColor = preset.slice('radiant_'.length);
      [2, 5, 6, 7].forEach(i => { g[i] = { ...cell('boost_flower'), flowerColor }; });
    }
  }
  return g;
}

function coordinate(i) {
  return 'ABC'[i % 3] + (Math.floor(i / 3) + 1);
}

function adjacent(a, b) {
  return a !== b && Math.abs(a % 3 - b % 3) <= 1 &&
    Math.abs(Math.floor(a / 3) - Math.floor(b / 3)) <= 1;
}

// 每株花只遍历一次。诊断传入所有区域的并集，实际染色只传融合的四格。
function adjacentFlowers(g, positions) {
  const counts = {};
  g.forEach((c, i) => {
    if (c.type === 'boost_flower' && positions.some(j => adjacent(i, j))) {
      counts[c.flowerColor] = (counts[c.flowerColor] || 0) + 1;
    }
  });
  return counts;
}

function isCrown(c) {
  return c.type === 'dreamcrown_root' || c.type === 'dreamcrown' || c.type === 'dreamcrown_part';
}

// 首次切换普通作物只沿用摆法。已合成的四格还原为原布局，变异结果不跨作物。
function freshLayout(g) {
  const grid = g.map(c => {
    if (isCrown(c)) return cell('empty');
    if (c.type === 'normal' || c.fromSeed) return cell('normal', c.fert);
    return { ...c };
  });
  const giant = g.find(c => c.type === 'dreamcrown_root');
  if (giant && giant.layout) {
    giant.span2x2.forEach((idx, pos) => { grid[idx] = { ...giant.layout[pos] }; });
  }
  return grid;
}

function growthDays(crop, c) {
  return Math.max(1, crop.growthDays - (c.fert === 'fast' ? 1 : 0));
}

function normalFert(g, indices, fert) {
  return indices.filter(i => g[i].type === 'normal' && g[i].fert === fert);
}

function uniqueCells(squares) {
  return Array.from(new Set([].concat(...squares)));
}

// 每次都从当前网格推导，同一份结果用于按钮、提示、结算和重播。
function planGrid(g) {
  const giant = g.find(c => isCrown(c) && c.type !== 'dreamcrown_part');
  if (giant) return { mode: 'success', giant, replant: [] };

  const normals = [];
  const others = [];
  g.forEach((c, i) => {
    if (c.type === 'normal') normals.push(i);
    if (c.type === 'other_crop') others.push(i);
  });
  const squares = SQUARES.filter(sq => sq.some(i => g[i].type === 'plump') &&
    sq.some(i => g[i].type === 'strange') && sq.filter(i => g[i].type === 'normal').length === 2);

  let candidates;
  let mode;
  if (squares.length) {
    candidates = uniqueCells(squares).filter(i => g[i].type === 'normal');
    mode = 'dreamcrown_ready';
  } else {
    // 从这批苗变异出来的母株仍占原种植位，余下的苗可继续培育。
    const produced = type => g.filter(c => c.type === type && c.fromSeed).length;
    if (others.length >= 3 && normals.length + produced('strange') >= 3) {
      candidates = normals.filter(i => others.some(j => adjacent(i, j)));
      mode = 'strange_ready';
    } else if (normals.length + produced('plump') >= 6) {
      candidates = normals;
      mode = 'plump_ready';
    }
  }
  if (!candidates || !candidates.length) {
    return { mode: 'incomplete', replant: [], separated: !!(normals.length && candidates) };
  }

  const replant = candidates.filter(i => g[i].grownNormal);
  const growing = candidates.filter(i => !g[i].grownNormal);
  if (!growing.length) return { mode: 'need_replant', replant };
  const validSquares = squares.filter(sq => sq.some(i => growing.includes(i)));
  return { mode, growing, replant, validSquares };
}

function advanceDay(g, crop) {
  const matured = [];
  const grid = g.map((c, i) => {
    if (c.type !== 'normal' || c.grownNormal) return c;
    const age = (c.age || 0) + 1;
    const grownNormal = age >= growthDays(crop, c);
    if (grownNormal) matured.push(i);
    return { ...c, age, grownNormal };
  });
  return { grid, matured };
}

function mergeChance(g, sq) {
  if (normalFert(g, sq, 'fast').length) return 0.06;
  const quality = normalFert(g, sq, 'quality').length;
  return quality >= 2 ? 0.56 : (quality === 1 ? 0.38 : 0.24);
}

function chooseTint(g, sq, variants, preferred, random) {
  const counts = adjacentFlowers(g, sq);
  const colors = Object.keys(counts).filter(key => variants.some(v => v.colorKey === key));
  if (!colors.length) return null;
  const color = preferred && counts[preferred.colorKey] ? preferred.colorKey :
    colors.reduce((a, b) => counts[b] > counts[a] ? b : a);
  const chance = counts[color] >= 3 ? 0.85 : (counts[color] === 2 ? 0.72 : 0.55);
  if (random() >= chance) return null;
  const pool = variants.filter(v => v.colorKey === color);
  if (pool.length === 1) return pool[0];
  const target = preferred && pool.find(v => v.id === preferred.id);
  return target && random() < 0.75 ? target : pool[Math.floor(random() * pool.length)];
}

// 同一天先推进所有普通苗的进度。仅当候选格刚成熟时才消耗随机数。
function settleDay(g, crop, plan, preferred, random) {
  const { grid, matured } = advanceDay(g, crop);
  const ready = matured.filter(i => plan.growing.includes(i));
  if (!ready.length) return { grid, outcome: 'growing' };

  if (plan.mode === 'dreamcrown_ready') {
    const square = plan.validSquares.find(sq =>
      sq.some(i => ready.includes(i)) && random() < mergeChance(grid, sq));
    if (!square) return { grid, outcome: 'miss' };

    const radiantVariant = chooseTint(grid, square, crop.radiantVariants || [], preferred, random);
    const rootIdx = square[0];
    // 仅保留本次融合占用的四格，方便收获后按原摆法重新播种。
    const layout = square.map(i => cell(g[i].type, g[i].fert));
    grid[rootIdx] = {
      ...cell('dreamcrown_root'),
      span2x2: square.slice(),
      cropKey: crop.key,
      sellPrice: radiantVariant ? crop.sellTintedCrown : crop.sellDreamcrown,
      radiantVariant,
      layout
    };
    square.slice(1).forEach(i => { grid[i] = { ...cell('dreamcrown_part'), rootIdx }; });
    return { grid, outcome: radiantVariant ? 'radiant' : 'crown' };
  }

  const mutated = ready.find(i => {
    const fert = grid[i].fert;
    return random() < (fert === 'quality' ? 0.42 : (fert === 'fast' ? 0.06 : 0.20));
  });
  if (mutated === undefined) return { grid, outcome: 'miss' };
  const type = plan.mode === 'plump_ready' ? 'plump' : 'strange';
  grid[mutated] = { ...cell(type), fromSeed: true };
  return { grid, outcome: type };
}

module.exports = {
  cell, createEmptyGrid, presetGrid, freshLayout, coordinate, adjacentFlowers, isCrown, growthDays,
  normalFert, uniqueCells, planGrid, settleDay
};
