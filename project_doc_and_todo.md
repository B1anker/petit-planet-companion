# 《星布谷地》种星人工具箱 · 项目架构文档与遗留 TODO 清单

**文档更新时间**：2026-12-05  
**关联代码仓库**：[B1anker/petit-planet-companion](https://github.com/B1anker/petit-planet-companion)  
**当前阶段**：双端 MVP 原型已完成，待完成代码上传、小程序提审与公测全量图鉴数据核验

## 一、 项目背景与双端产品定位

《星布谷地》（国际服 *Petit Planet*）于 2026 年 12 月 4 日正式开启全球公测（S1 沐雪季）。针对公测初期中文结构化攻略稀缺、鱼虫赶海受现实时间与天气双重限制、「果王（Dreamcrown）」培育前置条件隐晦等高频痛点，本项目采用**「轻量级单点交互工具 + 社媒视觉速报卡」**切入小红书、B站与微信搜一搜流量池。

目前项目维护**两套同源前端工程**，分别服务公域网页引流与微信私域留存：

| 终端版本 | 交付载体 | 核心受众与渠道 | 合规与架构策略 |
| :--- | :--- | :--- | :--- |
| **Web 共创完整版** | GitHub 仓库 `petit-planet-companion` | B站专栏/简介、TapTap、NGA、海外社区 | 纯静态 HTML/CSS/JS，保留万象图鉴截图预览表单、共创鸣谢墙与 JSON 导入导出工作台 |
| **微信小程序过审版** | `zhongxing-miniprogram.zip`（提审名建议：《种星生态钟 · 果王笔记》） | 小红书菊花码引流、微信搜一搜、微信玩家群裂变 | 纯本地原生 WXML/WXSS/JS，零外部 CDN、零服务器依赖，裁剪公开 UGC 表单并替换为合规剪贴板反馈口令 |

## 二、 目录结构与模块职责

### 1. Web 版仓库结构（GitHub Pages 就绪）

- `index.html`：单页响应式主程序，包含「实时生态钟」「九宫格果王与花田模拟」「万象图鉴众包与 JSON 数据台」三大视图及社媒引流海报弹窗。
- `assets/hero-planet.jpg`：星球微缩生态头图（独立静态资源引用，便于 CDN 缓存）。
- `data/omnidex_seed.json`：抽离出的生物图鉴标准 JSON 种子库，便于社区玩家通过 GitHub Pull Request 协同补充词条。
- `.nojekyll`：告知 GitHub Pages 跳过 Jekyll 构建直接托管静态资源。
- `README.md`：项目说明与 30 秒开启静态托管指南。

### 2. 微信小程序原生版结构（个人主体合规包）

- `app.json` / `app.js` / `app.wxss`：全局路由、窗口配色与通用卡片样式，标题采用规避商标审核的通用名称。
- `project.config.json`：微信开发者工具工程配置，已将本地说明文档加入 `packOptions.ignore` 排除列表以压缩上传包体积。
- `sitemap.json`：开放全页面索引，承接微信「搜一搜」自然长尾词流量。
- `utils/seedData.js`：内置物种种子库（`DEFAULT_CREATURES`）、作物字典（`CROP_OPTIONS`）与露卡树农田容量阶梯表（`LUCA_PLOT_STEPS`）。
- `pages/index/index.{wxml,wxss,js,json}`：核心页面视图与状态机逻辑，所有视图衍生字段均在 `index.js` 预计算后通过 `setData` 渲染，避免 WXML 表达式兼容问题，并接入 `onShareAppMessage` 与 `onShareTimeline` 原生转发。

## 三、 核心业务规则与数据字典

### 1. 已固化的游戏底层机制

1. **服务器每日刷新锚点**：统一按每日 `06:00` 计算剩余倒计时；跨午夜物种（如 `18:00` 至次日 `04:00`）通过 `startHour > endHour` 分支判定。
2. **露卡树与耕种前置校验**：
   - 露卡树 `Lv.1` 开放海滩赶海，`Lv.2` 开启耕种（初始 `27` 块田，按实测阶梯递增至 `Lv.31` 满额 `75` 块田），`Lv.5` 解锁天气变化（冬季降雪）。
   - AskSprout 耕种技能 `Lv.2` 解锁堆肥箱，`Lv.6` 解锁「果王（Dreamcrown）」变异资格（未勾选时前端触发防踩坑预警）。
3. **果王四步合成与防误摘循环**：扫描九宫格内全部 4 个 `2×2` 子方阵，检测是否同时包含同品种 `1 株饱满母株 (plump) + 1 株奇异母株 (strange) + ≥1 株普通苗 (normal)`；次日结算未变异时，「仅重播普通苗」按钮严格保护变异母株不被误铲除。
4. **染发花卉防退化精算**：按每次单色染发消耗 `30` 朵同色花计算总需求，提示留存母花防止连续采摘退回初始花色，并提供好友协力浇水异色率提示。

### 2. 生物图鉴 JSON 数据表结构（Schema）

| 字段名 | 类型 | 取值示例 | 说明 |
| :--- | :--- | :--- | :--- |
| `id` | `string` | `"white_prawn"` | 唯一英文标识符，用于本地点亮进度缓存键值 |
| `nameZh` | `string` | `"沐雪白虾"` | 国服简体中文正式名称 |
| `nameEn` | `string` | `"White Prawn"` | 国际服英文名称，用于对齐海外数据库 |
| `category` | `string` | `"fish"` / `"bug"` / `"sea"` | 对应钓鱼（钓竿）、捕虫（捕虫网）、海滩赶海（拾贝夹） |
| `tier` | `string` | `"Common"` / `"Rare"` / `"Stellar"` | 品质梯度（星耀鱼大型个体售价锚定 160–290 金币） |
| `startHour` | `number` | `16` | 出没起始小时（0–23，全天填 `0`） |
| `endHour` | `number` | `6` | 出没结束小时（0–24，全天填 `24`，小于起始值代表跨午夜） |
| `season` | `string` | `"winter"` / `"all"` | 季节限定（`"winter"` 对应 S1 沐雪季） |
| `weather` | `string` | `"snow"` / `"clear"` / `"rain"` / `"all"` | 天气限定条件 |
| `price` | `number` | `145` | 实测出售金币（Dough）参考价 |
| `habitat` | `string` | `"海滩潮间带"` | 刷新地形、星屿类型及露卡树解锁等级备注 |
| `tip` | `string` | `"举钳时停步潜行"` | 捕捞操作手法或料理用途提示 |
| `verified` | `string` | `"sample_schedule"` / `"crowdsourced"` | 数据核验状态标签 |

## 四、 已完成进度与遗留 TODO 事项

### 已完成里程碑

- [x] 完成《星布谷地》核心循环拆解与国内外社区五大高频痛点提炼
- [x] 完成 Web 端《生态钟与果王杂交工坊》单文件交互原型开发与桌面端渲染验证
- [x] 创建 GitHub 公开仓库 [B1anker/petit-planet-companion](https://github.com/B1anker/petit-planet-companion) 并生成标准静态代码包 `petit-planet-companion.zip`
- [x] 完成微信小程序原生化重写、头图体积压缩与个人主体过审裁剪，生成 `zhongxing-miniprogram.zip`

### P0：上线部署与提审必做项（建议 48 小时内完成）

- [ ] **推送代码并开启 GitHub Pages**：将 `petit-planet-companion.zip` 解压提交至 [B1anker/petit-planet-companion](https://github.com/B1anker/petit-planet-companion) 的 `main` 分支，在仓库 `Settings → Pages` 开启静态部署；若面向国内移动网络分发，建议同步将该 GitHub 仓库一键关联至 Cloudflare Pages 或 Vercel 提升国内打开速度。
- [ ] **注册个人小程序并发起备案与首审**：在微信公众平台注册个人小程序账号，将 `project.config.json` 中的 `touristappid` 替换为真实 `AppID`；服务类目选择 `工具 → 信息查询`，在后台「用户隐私保护指引」声明剪贴板用途（复制速报与反馈模板），同步提交个人小程序人脸核身备案与 `1.0.0` 版本审核。
- [ ] **修改默认账号水印与反馈引导文案**：将 Web 版海报默认水印 `@星布谷地生态观测站` 以及小程序 `index.js` 中 `copyFeedbackTemplate` 的留言引导替换为你实际运营的小红书 / B站账号名。

### P1：公测全量图鉴核验与云端热更新（第 1–2 周）

- [ ] **核实并替换预置的 10 条示例出没时段（高优先级）**：当前种子库中 10 个物种的名称、工具与冬季机制已核实，但具体起止小时为原型示例值（`sample_schedule`）。需结合游戏内「万象图鉴（Omnidex）」实机面板及海外 [Petitorial 数据库](https://www.reddit.com/r/PetitPlanet/comments/1wr5eev/i_built_petitorial_a_petit_planet_database/)、[Fandom Petit Planet Wiki](https://petit-planet.fandom.com/wiki/Petit_Planet_Wiki) 逐条校准，并将词库扩充至 S1 沐雪季全物种（约 60–100 条）。
- [ ] **搭建「万象图鉴截图 → JSON」本地批量提取脚本**：针对粉丝在小红书评论区或微信群投递的「万象图鉴」截图，编写一段调用多模态视觉接口的 Python 脚本，自动识别中文名、活跃时段、天气与售价并合并进 `omnidex_seed.json` 与 `utils/seedData.js`。
- [ ] **小程序接入「微信云开发（CloudBase）」实现免发版更新**：待小程序 `1.0.0` 首审通过后，在微信开发者工具开通云开发，将 `DEFAULT_CREATURES` 迁移至云数据库集合；前端启动时拉取云端最新表并缓存在本地，后续调整鱼虫时段或新增赛季物种无需重新提交代码审核。
- [ ] **补齐全作物果王售价与成熟周期表**：在模拟器 `CROP_OPTIONS` 中补充各作物种子购买成本（格伦商店解锁等级）、生长耗时与果王实测售价，增加种田金币收益计算指标。

### P2：引流工具矩阵扩展与商业化变现（第 3 周起）

- [ ] **扩展模块 A —— 10+ 货币兑换流向与染发/抽卡精算页**：针对公测玩家吐槽最多的货币繁杂痛点（金币、足迹币、露卡、星果、露芽、图纸币、街乐果冻等），新增一张可点击的兑换优先级速查图与「星海唤舟」保底计算器。
- [ ] **扩展模块 B —— 小程序端 Canvas 2D 海报直出（带小程序码）**：目前小程序版速报卡为弹窗阅读 + 一键复制文案，后续可用微信小程序 `Canvas 2D` 接口直接绘制长图并印上你的专属小程序菊花码，调用 `wx.saveImageToPhotosAlbum` 保存相册发小红书实现闭环裂变。
- [ ] **扩展模块 C —— 社恐友好型「种星人找搭子/串门名片」生成器**：支持勾选在线时段、星球特产、联机偏好（如「仅互浇花免打字」），承接开服初期庞大的加好友任务流量。
- [ ] **打通双端变现通道**：用引流账号报名《星布谷地》官网「创想星计划」与 S1 四季创作激励活动；待小程序累计独立访客（UV）满 500 人后，在公众平台后台开通「流量主」，在页面底部挂载低打扰 Banner 广告获取被动收益。
