// Run from the repository root with node --test tests/simulator.test.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { createRequire } = require('node:module');

const pageFile = path.resolve(__dirname, '../subpackages/simulator/pages/index/index.js');
const pageSource = fs.readFileSync(pageFile, 'utf8');
const crops = require('../subpackages/simulator/data/cropData').CROP_OPTIONS;
const wheat = crops.findIndex(c => c.key === 'wheat');
const event = dataset => ({ currentTarget: { dataset } });

function createPage() {
  let page;
  const hints = [];
  const math = Object.create(Math);
  let roll = 0.99;
  let rolls = 0;
  math.random = () => { rolls++; return roll; };
  vm.runInNewContext(pageSource, {
    require: createRequire(pageFile),
    Page: config => { page = config; },
    wx: { showToast: ({ title }) => hints.push(title), pageScrollTo() {} },
    Math: math
  }, { filename: pageFile });
  page.setData = patch => Object.assign(page.data, patch);
  page.lastHint = () => hints.at(-1);
  page.roll = value => { roll = value; };
  page.rolls = () => rolls;
  page.onLoad();
  return page;
}

function paint(p, idx, brush) {
  if (!p.data.editExpanded) p.onToggleEditBrushes();
  p.onSelectBrush(event({ brush }));
  p.onTapCell(event({ idx }));
}

function mature(p, roll = 0.99) {
  p.roll(roll);
  for (let i = 0; i < p.data.currentCrop.growthDays; i++) p.onSimulateDawn();
}

function customRadiant(p) {
  p.onToggleRadiantMode();
  paint(p, 2, 'plump');
  paint(p, 5, 'normal');
}

function state(p) {
  const { rawGrid, simDay, crownHarvested, radiantHarvested, selectedCropIndex,
    crownStage, crownSubLayout, radiantMode, selectedRadiantId, activePreset } = p.data;
  return structuredClone({ rawGrid, simDay, crownHarvested, radiantHarvested, selectedCropIndex,
    crownStage, crownSubLayout, radiantMode, selectedRadiantId, activePreset });
}

test('所有画笔和非编辑点击都不能误收果王或它的占位格', () => {
  const p = createPage();
  mature(p, 0);
  const before = state(p);
  assert.equal(before.rawGrid[0].type, 'dreamcrown_root');
  p.onTapCell(event({ idx: 0 }));
  assert.deepEqual(state(p), before);
  for (const brush of ['fert_quality', 'fert_yield', 'fert_fast', 'normal', 'empty', 'plump', 'flower_red']) {
    for (const i of [0, 1, 3, 4]) {
      paint(p, i, brush);
      assert.deepEqual(state(p), before);
      assert.match(p.lastHint(), /收获/);
    }
  }
});

test('收获仅清除合成的四格，能撤销，也能单独沿用上一轮布局', () => {
  const p = createPage();
  customRadiant(p);
  const initial = state(p);
  mature(p, 0);
  const before = state(p);
  assert.equal(before.radiantHarvested, 1);
  p.onSmartReplant();
  for (const i of [0, 1, 3, 4]) assert.equal(p.data.rawGrid[i].type, 'empty');
  for (const i of [2, 5, 6, 7, 8]) assert.deepEqual(state(p).rawGrid[i], before.rawGrid[i]);
  assert.equal(p.data.crownHarvested, 1);
  p.onUndoGrid();
  assert.deepEqual(state(p), before);
  p.onSmartReplant();
  p.onReuseLayout();
  for (const i of [0, 1, 3, 4]) assert.deepEqual(state(p).rawGrid[i], initial.rawGrid[i]);
  for (const i of [2, 5, 6, 7, 8]) assert.deepEqual(state(p).rawGrid[i], before.rawGrid[i]);
  assert.equal(p.data.radiantHarvested, 1);
});

test('切换作物按轮保存草莓果王和售价，小麦从第 1 天开始，选菜入口可返回', () => {
  const p = createPage();
  mature(p, 0);
  const strawberry = state(p);
  assert.match(p.data.gridCellsView[0].sub, /300/);
  p.onCropChange({ detail: { value: String(wheat) } });
  assert.equal(p.data.simDay, 1);
  assert.equal(p.data.crownHarvested, 0);
  assert.ok(p.data.rawGrid.every(c => !c.grownNormal && !c.type.includes('dreamcrown')));
  mature(p, 0);
  assert.match(p.data.gridCellsView[0].sub, /150/);
  p.onSwitchTab(event({ tab: 'profit' }));
  p.onJumpToCrownCrop(event({ idx: 0 }));
  assert.deepEqual(state(p), strawberry);
  assert.match(p.data.gridCellsView[0].title, /草莓/);
  assert.match(p.data.diagnostic.desc, /300/);
});

test('重播仅限判定区内已熟普通苗，不自动加肥，不动外侧新苗或成熟作物', () => {
  const p = createPage();
  paint(p, 8, 'normal');
  paint(p, 8, 'fert_yield');
  const fresh = state(p);
  p.onSmartReplant();
  assert.deepEqual(state(p), fresh);
  mature(p);
  const before = state(p);
  assert.equal(before.rawGrid[8].grownNormal, true);
  paint(p, 6, 'normal');
  paint(p, 6, 'fert_fast');
  const withSeedling = state(p);
  p.onSmartReplant();
  assert.match(p.lastHint(), /2 株/);
  for (const i of [3, 4]) {
    assert.equal(p.data.rawGrid[i].grownNormal, false);
    assert.equal(p.data.rawGrid[i].fert, 'none');
  }
  for (const i of [0, 1, 2, 5, 6, 7, 8]) assert.deepEqual(state(p).rawGrid[i], withSeedling.rawGrid[i]);
  p.onUndoGrid();
  assert.deepEqual(state(p), withSeedling);
});

test('17 种作物依次按首熟天数结算，未成熟前无法提前融合', () => {
  crops.forEach((crop, idx) => {
    const p = createPage();
    p.switchCrownCrop(idx);
    p.roll(0);
    for (let i = 1; i < crop.growthDays; i++) {
      p.onSimulateDawn();
      assert.equal(p.data.rawGrid[3].grownNormal, false, crop.name);
      assert.match(p.data.gridCellsView[3].sub, /1\/2/);
      assert.equal(p.data.crownHarvested, 0);
    }
    p.onSimulateDawn();
    assert.equal(p.data.simDay, crop.growthDays + 1);
    assert.equal(p.data.crownHarvested, 1, crop.name);
  });
});

test('速生肥逐格缩短多日首熟时间，未熟苗保留进度，成熟格不重复判定', () => {
  const p = createPage();
  paint(p, 3, 'fert_fast');
  p.onSimulateDawn();
  assert.equal(p.data.rawGrid[3].grownNormal, true);
  assert.equal(p.data.rawGrid[4].grownNormal, false);
  const old = state(p).rawGrid[4];
  p.onSmartReplant();
  assert.equal(p.data.rawGrid[3].grownNormal, false);
  assert.equal(p.data.rawGrid[3].fert, 'none');
  assert.deepEqual(state(p).rawGrid[4], old);
  p.onSimulateDawn();
  assert.equal(p.data.rawGrid[4].grownNormal, true);
  assert.equal(p.data.rawGrid[3].grownNormal, false);
});

for (const [stage, result] of [[1, 'plump'], [2, 'strange']]) {
  test('母株阶段 ' + stage + ' 同一批只判一次，重播后才可继续', () => {
    const p = createPage();
    p.onSelectCrownStage(event({ stage }));
    mature(p);
    assert.equal(p.data.diagnostic.mode, 'need_replant');
    const before = state(p);
    p.roll(0);
    p.onSimulateDawn();
    assert.deepEqual(state(p), before);
    p.onSmartReplant();
    mature(p, 0);
    assert.equal(p.data.rawGrid[0].type, result);
    p.onSmartReplant();
    assert.equal(p.data.rawGrid[0].type, result);
    assert.ok(p.data.rawGrid.some(c => c.type === 'normal' && !c.grownNormal));
    mature(p, 0);
    assert.equal(p.data.rawGrid[1].type, result);
  });

  test('母株阶段 ' + stage + ' 错峰成熟时不再抽取第一天已熟的格子', () => {
    const p = createPage();
    p.onSelectCrownStage(event({ stage }));
    paint(p, 0, 'fert_fast');
    p.onSimulateDawn();
    p.roll(0);
    p.onSimulateDawn();
    assert.equal(p.data.rawGrid[0].type, 'normal');
    assert.equal(p.data.rawGrid[1].type, result);
  });
}

test('诊断和融合判定使用同一组四格，阵外速生肥、硕果肥不报警', () => {
  for (const idx of [null, 8, 4]) {
    const p = createPage();
    p.switchCrownCrop(wheat);
    if (idx === 8) {
      paint(p, idx, 'normal');
      paint(p, idx, 'fert_yield');
      assert.doesNotMatch(p.data.diagnostic.desc, /硕果/);
    }
    if (idx !== null) paint(p, idx, 'fert_fast');
    const { title, desc } = p.data.diagnostic;
    assert.equal(/速生/.test(title + desc), idx === 4);
    if (idx === 4) assert.match(title + desc, /B2/);
    mature(p, 0.30);
    assert.equal(p.data.crownHarvested, idx === 4 ? 0 : 1);
  }
});

test('重叠区域按格去重，只标记受速生肥影响的区域', () => {
  const p = createPage();
  customRadiant(p);
  assert.equal(p.data.diagnostic.validSquares.length, 2);
  assert.match(p.data.diagnostic.desc, /2 株黄系花/);
  paint(p, 3, 'fert_fast');
  assert.match(p.data.diagnostic.desc, /2 株黄系花/);
  assert.match(p.data.diagnostic.desc, /A2/);
  assert.match(p.data.diagnostic.desc, /1 个/);
});

test('隔整行空地或跨行首尾不算相邻，斜角算相邻', () => {
  const p = createPage();
  p.onClearGrid();
  for (const i of [0, 1, 2]) paint(p, i, 'normal');
  for (const i of [6, 7, 8]) paint(p, i, 'other_crop');
  assert.equal(p.data.diagnostic.mode, 'incomplete');
  p.onSimulateDawn();
  assert.equal(p.data.simDay, 1);
  // 2 和 3 在数组里相邻，实际隔了两列。3 与 0、1 才相邻。
  paint(p, 3, 'other_crop');
  mature(p);
  p.onSmartReplant();
  assert.equal(p.data.rawGrid[0].fert, 'none');
  assert.equal(p.data.rawGrid[1].fert, 'none');
  assert.equal(p.data.rawGrid[2].grownNormal, true);
});

test('重复点阶段、布局或焕彩目标都不覆盖修改，切换与重套可撤销', () => {
  const p = createPage();
  paint(p, 8, 'other_crop');
  const before = state(p);
  p.onSelectCrownSubLayout(event({ layout: 'stage3_2x2' }));
  p.onSelectCrownStage(event({ stage: '3' }));
  assert.deepEqual(state(p), before);
  p.onSelectCrownSubLayout(event({ layout: 'stage3_3x3' }));
  assert.equal(p.data.rawGrid[8].type, 'normal');
  p.onUndoGrid();
  assert.deepEqual(state(p), before);
  p.onApplyExample();
  assert.equal(p.data.rawGrid[8].type, 'empty');
  p.onUndoGrid();
  assert.deepEqual(state(p), before);
  p.onToggleRadiantMode();
  p.onUndoGrid();
  assert.deepEqual(state(p), before);
  customRadiant(p);
  const radiant = state(p);
  p.onSelectRadiantVariant(event({ id: p.data.selectedRadiantId }));
  assert.deepEqual(state(p), radiant);
  p.onSelectRadiantVariant(event({ id: 'base' }));
  p.onUndoGrid();
  assert.deepEqual(state(p), radiant);
});

test('清空布局保留本轮天数和两项计数，重置本轮一并归零，两者都能撤销', () => {
  const p = createPage();
  p.onToggleRadiantMode();
  mature(p, 0);
  const before = state(p);
  p.onClearGrid();
  assert.ok(p.data.rawGrid.every(c => c.type === 'empty'));
  assert.deepEqual([p.data.simDay, p.data.crownHarvested, p.data.radiantHarvested], [3, 1, 1]);
  p.onUndoGrid();
  assert.deepEqual(state(p), before);
  p.onResetRound();
  assert.deepEqual([p.data.simDay, p.data.crownHarvested, p.data.radiantHarvested], [1, 0, 0]);
  assert.ok(p.data.rawGrid.every(c => !c.type.includes('dreamcrown')));
  p.onUndoGrid();
  assert.deepEqual(state(p), before);
});

test('进出编辑时格子提示同步更新，非编辑点击不改动布局', () => {
  const p = createPage();
  p.onToggleEditBrushes();
  assert.match(p.data.gridCellsView[2].sub, /种植/);
  paint(p, 8, 'normal');
  p.onToggleEditBrushes();
  assert.doesNotMatch(p.data.gridCellsView[2].sub, /种植/);
  p.onTapCell(event({ idx: 2 }));
  assert.equal(p.data.rawGrid[2].type, 'empty');
  assert.match(p.lastHint(), /自由编辑/);
});

test('自定义格首次换作物继承摆法，生长和撤销历史独立，另开页面无残留', () => {
  const p = createPage();
  paint(p, 8, 'normal');
  paint(p, 8, 'fert_yield');
  p.onSimulateDawn();
  paint(p, 7, 'other_crop');
  const strawberry = state(p);
  p.switchCrownCrop(wheat);
  assert.equal(p.data.canUndo, false);
  assert.equal(p.data.rawGrid[7].type, 'other_crop');
  assert.equal(p.data.rawGrid[8].age, 0);
  assert.equal(p.data.rawGrid[8].fert, 'yield');
  paint(p, 7, 'empty');
  const saved = state(p);
  p.switchCrownCrop(0);
  assert.deepEqual(state(p), strawberry);
  p.onUndoGrid();
  assert.equal(p.data.rawGrid[7].type, 'empty');
  assert.equal(p.data.rawGrid[8].age, 1);
  p.switchCrownCrop(wheat);
  assert.deepEqual(state(p), saved);
  p.onUndoGrid();
  assert.equal(p.data.rawGrid[7].type, 'other_crop');
  const other = createPage();
  assert.equal(other.data.rawGrid[7].type, 'empty');
  assert.equal(other.data.selectedCropIndex, 0);
  assert.equal(other.data.canUndo, false);
});

test('切换模板与模式保留各自的布局，重置清除当前作物的全部草稿', () => {
  const p = createPage();
  paint(p, 8, 'other_crop');
  p.onSelectCrownStage(event({ stage: 1 }));
  paint(p, 6, 'normal');
  p.onSelectCrownStage(event({ stage: 3 }));
  assert.equal(p.data.rawGrid[8].type, 'other_crop');
  p.onToggleRadiantMode();
  p.onSelectRadiantVariant(event({ id: 'base' }));
  paint(p, 7, 'flower_blue');
  p.onToggleRadiantMode();
  assert.equal(p.data.rawGrid[8].type, 'other_crop');
  p.onToggleRadiantMode();
  assert.equal(p.data.selectedRadiantId, 'base');
  assert.equal(p.data.rawGrid[7].flowerColor, 'blue');
  p.onResetRound();
  p.onToggleRadiantMode();
  assert.equal(p.data.rawGrid[8].type, 'empty');
  p.onSelectCrownStage(event({ stage: 1 }));
  assert.equal(p.data.rawGrid[6].type, 'empty');
});

test('四个角都能收获、沿用原位，编辑后不会覆盖新内容', () => {
  for (const start of [0, 1, 3, 4]) {
    const p = createPage();
    const square = [start, start + 1, start + 3, start + 4];
    p.onClearGrid();
    ['plump', 'strange', 'normal', 'normal'].forEach((brush, i) => paint(p, square[i], brush));
    const outside = [0, 2, 6, 8].find(i => !square.includes(i));
    paint(p, outside, 'other_crop');
    const initial = state(p).rawGrid;
    mature(p, 0);
    const crown = state(p).rawGrid[start];
    assert.equal(crown.cropKey, p.data.currentCrop.key);
    assert.deepEqual(crown.span2x2, square);
    p.onSmartReplant();
    assert.equal(p.data.rawGrid.filter(c => c.type === 'empty').length, 8);
    p.onReuseLayout();
    assert.deepEqual(state(p).rawGrid, initial);
    p.onUndoGrid();
    paint(p, start, 'other_crop');
    const edited = state(p);
    p.onReuseLayout();
    assert.deepEqual(state(p), edited);
    assert.equal(p.data.reuseLayout, null);
  }
});

test('所有焕彩目标保留各自的图、售价、四格和计数，换作物不会串色', () => {
  const p = createPage();
  p.onToggleRadiantMode();
  for (const [idx, crop] of crops.entries()) {
    p.switchCrownCrop(idx);
    assert.equal(p.data.simDay, 1);
    assert.equal(p.data.radiantHarvested, 0);
    for (const [n, variant] of crop.radiantVariants.entries()) {
      p.onSelectRadiantVariant(event({ id: variant.id }));
      mature(p, 0);
      const root = p.data.rawGrid[0];
      assert.equal(root.radiantVariant.id, variant.id);
      assert.equal(p.data.gridCellsView[0].iconImg, variant.iconImg);
      assert.equal(root.sellPrice, crop.sellTintedCrown);
      assert.equal(p.data.crownHarvested, n + 1);
      assert.equal(p.data.radiantHarvested, n + 1);
    }
  }
  p.switchCrownCrop(0);
  assert.equal(p.data.crownHarvested, crops[0].radiantVariants.length);
  assert.equal(p.data.rawGrid[0].cropKey, crops[0].key);
  assert.equal(p.data.rawGrid[0].radiantVariant.name, crops[0].radiantVariants.at(-1).name);
});

test('普通苗、空地随当前工具显示提示，误点未成熟幼苗不丢进度和肥料', () => {
  const p = createPage();
  p.onSimulateDawn();
  const before = state(p);
  paint(p, 3, 'normal');
  assert.deepEqual(state(p), before);
  paint(p, 2, 'fert_fast');
  assert.match(p.data.gridCellsView[2].sub, /先种苗/);
  assert.deepEqual(state(p), before);
  paint(p, 2, 'empty');
  assert.match(p.data.gridCellsView[2].sub, /已是空地/);
  p.onToggleEditBrushes();
  assert.doesNotMatch(p.data.gridCellsView[2].sub, /种植|施肥|先种苗/);
});

test('阵外作物先成熟不消耗随机数，不启用阵内重播按钮', () => {
  const p = createPage();
  paint(p, 8, 'normal');
  paint(p, 8, 'fert_fast');
  p.roll(0);
  p.onSimulateDawn();
  assert.equal(p.rolls(), 0);
  assert.equal(p.data.canReplant, false);
  assert.match(p.data.replantBtnText, /阵内/);
  assert.match(p.data.gridCellsView[8].sub, /阵外/);
  assert.equal(p.data.canAdvance, true);
  p.onSimulateDawn();
  assert.equal(p.rolls(), 1);
  assert.equal(p.data.canAdvance, false);
  assert.equal(p.data.canUndo, false);
  const result = state(p);
  p.onSimulateDawn();
  p.onUndoGrid();
  assert.deepEqual(state(p), result);
  assert.equal(p.rolls(), 1);
});
