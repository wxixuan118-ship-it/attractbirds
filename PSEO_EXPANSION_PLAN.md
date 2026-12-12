# AttractBirds.app pSEO 扩展方案（迁徙时间 / 能不能吃 / 鸟屋尺寸）

制定日期：2026-12-12。来源授权条款均在当日打开原页面核实；未能核实的在文中标明。

## 0. 结论

| 顺序 | 模块 | 首批页数 | 数据源 | 上线期限 |
|---|---|---:|---|---|
| 1 | 候鸟到达/离开时间 × 州 | 约 100–150（过质量门槛后） | GBIF 上的 eBird 观测数据集（CC BY 4.0），按天聚合，自行推算 | 蜂鸟组 2027-01-15 前（春季搜索 2 月起量） |
| 2 | 鸟屋尺寸 / 洞口大小 | 约 40 | USFWS《For the Birds》尺寸表（美国联邦作品，公有领域） | 与模块 1 并行，2027-01 内 |
| 3 | 鸟能不能吃某食物 | 70 个食物页 + 约 150 个鸟×食物页（过质量门槛后） | 人工审核的结论表 + CC0 食性数据库 | 2027-02 起每周 20–30 页 |
| 4 | 某颜色的鸟 × 州 | 0（不建新 URL） | — | 暂缓，只在州页内加锚点小节 |

页数是过了第 1 节质量门槛之后的估计；门槛之前的理论数量更大，达不到门槛的组合并入上级页面，不单独成页。

全站的 SEO 架构、页面层级树、导航和内链规则见第二部分（第 10–14 节）。

三条贯穿全案的约束，都来自本站自己的历史：

1. **不做笛卡尔积。** 2026-10 已因 275 个 URL "已发现未收录" 砍掉 1,400 多个州×鸟页面。新页面只有在"有独立数据 + 有独立搜索意图"时才生成，规则仍写在 `lib/indexing.ts`，不合格的组合直接 404、不给内链。
2. **生产环境没有数据库。** 所有数据落成提交进仓库的 JSON / TS 文件（与 `data/occurrences/*.json` 同一做法），构建时静态生成。
3. **本站有广告与联盟链接，按商业用途对待授权。** 凡是"仅限非商业"的来源一律不用。

---

## 1. 每页的发布门槛（适用于全部模块）

一个页面必须**同时**通过下面六项才会生成。任何一项不过：重写，或并入上级页面的表格/小节；不降低门槛放行。

| # | 门槛 | 标准 | 怎么检查 |
|---|---|---|---|
| 1 | On-page audit | ≥ 95 分 | onpage-audit 技能，对构建产物逐页跑 |
| 2 | 正文词数 | ≥ 900 词 | 只数正文；导航、页脚、署名、图注、参考文献不计 |
| 3 | 图片 | ≥ 2 张，各有 alt、宽高、作者与授权标注 | 一张数据生成的 SVG 图，一张有授权的照片 |
| 4 | 结构化数据与富文本 | `BreadcrumbList` + `Article`；问答页加 `FAQPage`，鸟屋页加 `HowTo`；正文含表格和列表 | JSON-LD 必须与可见内容一致 |
| 5 | References | 每页列出所用数据集与引用页面，带链接与检索日期 | 至少 3 条，其中至少 1 条是该页数据的直接来源 |
| 6 | **正文相似度** | 与任何其他页面 ≤ 5% | content-similarity-audit 技能，见下 |

### 正文相似度的定义

- **比什么**：只比正文。全站固定块（导航、页脚、署名、图片授权行）不计。
- **怎么比**：取两页中较短一页的连续 6 词片段，看有多少出现在另一页上，算两遍——原文一遍，把州名、鸟名、食物名、数字遮掉后再一遍。**两遍都必须 ≤ 5%**。遮掉实体的那一遍专门抓"只换了州名和日期"的页面。
- **和谁比**：同批待发布页面之间，以及与全站已上线页面之间。
- 不使用向量语义相似度做门槛：同一个站里无关的段落向量相似度通常就有 0.7–0.9，5% 没有意义。

### 这条门槛对写法的要求

1. **所有页都一样的话只写一次。** 糖水比例、喂食器清洁、"提前两周挂出"这类通用内容只放在类群总览页或食物页，下级页用一句话加链接带过。
2. **900 词靠逐页内容，不靠模板句。** 数据本身只能撑起 300–400 词。其余来自该页特有的事实：州内地形与迁徙通道、南北到达差、当地蜜源植物与花期、逐年数据的解读、与邻州的差别。逐页撰写，人工抽查。
3. **小节标题和句式不固定。** 同一类页面共用信息结构，但不共用整句；FAQ 的问题按该页数据生成，不用同一组问题。
4. **写不出 900 词互不重复内容的组合不建页。** 例如数据几乎相同的相邻州、同一种鸟的两种相近食物——并入上级页面。

### 流程

每批：生成草稿 → 本地构建 → 跑词数与图片检查 → 跑 on-page audit → 跑正文相似度（批内 + 对全站）→ 不合格的重写或合并 → 全部通过后才进入 `lib/indexing.ts` 的发布名单。检查脚本放在 `scripts/quality-gate.mjs`，并在 `tests/` 里对已发布页面做回归。

---

## 2. 模块一：候鸟到达 / 离开时间 × 州

### 2.1 URL 与页面范围

```text
/migration                         总览
/migration/{group}                 例：/migration/hummingbirds  → "When Do Hummingbirds Arrive? State-by-State Dates"
/migration/{group}/{state}         例：/migration/hummingbirds/ohio
```

- **一个州一个鸟类只有一页**，同时回答"什么时候到""什么时候走""喂食器什么时候挂、什么时候收"。这四个问法不拆页，否则互相蚕食。
- 标题模板：`When Do Hummingbirds Arrive in Ohio (and When Do They Leave)?`
- 州页数量由第 1 节的质量门槛决定，达不到的州只在类群页的全国表格里列一行。
- 首批 6 个类群：hummingbirds、orioles、purple-martins、goldfinches（仅在该州为季节性时）、indigo-buntings、rose-breasted / black-headed grosbeaks。
- 类群页按州解析到具体物种：东部蜂鸟 = Ruby-throated，西部 = Rufous / Black-chinned / Broad-tailed 等，同一页可列 2–3 种。

### 2.2 数据源

| 用途 | 来源 | 授权 | 结论 |
|---|---|---|---|
| 逐日观测记录 | EOD – eBird Observation Dataset，经 GBIF 分发（数据集 `4fa7b334-…`） | CC BY 4.0；覆盖到 2025-12-31 | **主数据源**，署名后可商用。仓库已有同源管线 `scripts/fetch-state-occurrences.mjs` |
| 物候背景（可选） | USA National Phenology Network | CC BY 4.0 | 可用，用于"春季展叶提前/推迟"的补充说明 |
| eBird Status & Trends、eBird API、柱状图 | Cornell | 商业用途需书面许可 | **不用** |
| Journey North、Hummingbird Central、Purple Martin Conservation Association 首见数据 | 各自站点 | 禁止转载或需书面许可 | **不用**，也不抓取 |
| BirdCast | Cornell | 无复用授权 | 仅外链 |

已实测可行：对 GBIF `occurrence/search` 加 `facet=startDayOfYear`，**一次请求**即可得到某物种在某州一年中每一天的记录数。俄亥俄州 Ruby-throated Hummingbird 2019–2023 年共 79,610 条记录，第 101 天（4 月 11 日）起出现零星记录，第 121–135 天（5 月上中旬）集中到达。

### 2.3 推算方法（新脚本 `scripts/fetch-migration-timing.mjs`）

1. 每个"物种 × 州"按年取 2021–2025 的逐日记录数；每个州再取一次"全部物种"的逐日记录数作为观鸟努力量。
2. 用 **物种记录数 ÷ 全部记录数** 得到逐日占比，消除"周末和 5 月观鸟人多"造成的假峰值（与现有 `share` 字段同一思路）。
3. 每年分别计算，再取 5 年的中位数与范围：
   - 最早记录：累计占比达到 1% 的日期
   - 常规到达：累计达到 10%
   - 高峰：7 日滑动平均的最大值
   - 开始离开 / 基本离开：秋季累计 90% / 99%
4. 喂食器日期由规则派生：挂出 = 常规到达前 14 天；收起 = 基本离开后 14 天。规则本身引用 Audubon / Cornell 的公开建议作为出处。
5. 输出 `data/migration/{group}/{state}.json`，带 `source`、`license`、`years`、`retrievedAt`、每年样本量，格式对齐现有 occurrence 文件。

请求量：约 250 个组合 × 5 年 + 50 个州基线 × 5 年 ≈ 1,500 次，无需密钥。

### 2.4 生成门槛（不满足就不生成）

- 5 年合计记录数 ≥ 300，且每年 ≥ 30。
- 冬季（12–2 月）占比低于阈值。全年留居或有越冬种群的州（如加州的 Anna's、墨西哥湾沿岸）百分位法会失真：改用"全年可见"模板，或不生成。
- 页面必须能给出**具体日期**，否则只在类群页的全国表格里列一行，不单独成页。

### 2.5 页面的独有内容

- 开头一句直接回答：常规到达日期 + 最早记录 + 5 年范围。
- 逐日占比曲线图（自绘 SVG）与 2021–2025 逐年对照表。
- 相邻州日期对比、由南向北推进顺序（复用 `StateTileMap`）。
- 挂/收喂食器日期，链接到现有的 nectar calculator 和 hummingbird feeder 页。
- 明确说明：日期是基于历史记录的**典型日期**，不是当年预报；数据截至 2025 年。标题里不写"2027 dates"这类无法兑现的年份承诺。

---

## 3. 模块二：鸟屋尺寸 / 洞口大小

### 3.1 URL

```text
/birdhouses                        全表总览 + 可筛选尺寸表（目标词：birdhouse hole size chart）
/birdhouses/{bird}                 例：/birdhouses/house-wren → "Wren House Dimensions & Hole Size"
/birdhouses/hole-size/{size}       例：/birdhouses/hole-size/1-1-8-inch → 哪些鸟用这个洞口（约 8 页）
```

### 3.2 数据源

| 来源 | 覆盖 | 授权 | 用法 |
|---|---|---|---|
| USFWS《For the Birds》（2001；fws.gov 现存 PDF，Project Gutenberg #61796 有全文） | 28 行：底板、箱深、洞口高度、洞口直径、安装高度 | 美国联邦作品，文字与表格公有领域 | **基础数据表**，可直接录入 |
| Cornell NestWatch "Right Bird, Right House" | 61 种 | 未经书面授权不得转载内容与图纸 | 只核对数值并引用、外链；**不复制图纸** |
| Connecticut DEEP、Nebraska Extension G2002 | 24 种 / 18 种 | 有版权或未声明 | 交叉核对与引用 |
| USDA NRCS 各州巢箱文件 | 未能打开 | **未核实** | 核实前不依赖 |

注意：《Homes for Birds》原版小册子找不到官方全文，只找到第三方转录，因此以《For the Birds》为准。该小册子里的照片属第三方版权，不能用。

数据落在 `data/nest-boxes.ts`：每个物种一条记录，每个数值带 `sourceId`；两个来源数值不一致时两者都展示并说明差异，这本身就是对手页面没有的内容。

### 3.3 页面的独有内容

- 开头一句给出洞口直径（英寸 + 毫米）。
- **按尺寸参数自动绘制的 SVG 结构图**（正面、侧面、洞口位置）与下料清单——每页不同，且版权完全归本站。
- 安装高度、朝向、栖息地、何时挂出、防天敌与防麻雀/椋鸟的洞口限制。
- 该鸟在哪些州繁殖（复用 occurrence 数据），链接到 `/birds/{bird}` 与 `/how-to-attract/birds-to-a-birdhouse`。

首批约 40 页：28 行基础表拆到具体物种，加上 NestWatch 可核对的常见种。数据不全的物种不建页。

---

## 4. 模块三：鸟能不能吃某食物

### 4.1 URL 与分层

```text
/bird-food/{food}                  例：/bird-food/oats → "Can Birds Eat Oats?"（约 70 页）
/bird-food/{food}/{bird}           例：/bird-food/oats/american-robin → "Can Robins Eat Oats?"（约 150 页，按需求挑选并过质量门槛）
```

食物页先上，鸟×食物页后上。70 种食物 × 25 类鸟理论上有 1,750 个组合，**只发布通过第 1 节门槛、并同时满足以下两条的组合**：

- 有需求信号：Google 自动补全、GSC 曝光或关键词导出里确实存在这个问法；
- 有该鸟特有的可说内容：食性类型、取食方式或喂食器观察能支撑一个与食物页不同的回答。

### 4.2 数据源

| 用途 | 来源 | 授权 | 用法 |
|---|---|---|---|
| 天然食性构成 | Avian Diet Database（Hurlbert 实验室，GitHub） | CC0，建议引用 Hurlbert et al. 2021 | 可直接入库：给出"知更鸟食物中无脊椎动物与果实各占多少" |
| 食性类别与比例 | EltonTraits 1.0 | CC0 | 可直接入库 |
| 形态与营养级 | AVONET | CC BY 4.0 | 可入库，需署名 |
| 喂食器食物清单 | USFWS《For the Birds》 | 公有领域 | 可直接录入（约 40 类鸟、11 组食物） |
| 哪种鸟吃哪种喂食器食物 | Project FeederWatch "Common Feeder Birds"（约 97 种鸟 × 14 种食物） | Cornell 条款，禁止转载 | **只引用事实并外链，不复制矩阵和插图** |
| 厨余与不安全食物 | Audubon、RSPB、All About Birds 的文章 | 仅可引用 | 作为结论出处。其中 RSPB 与 All About Birds 的具体页面本次未能打开，录入前需人工确认 |

要点：三个开放数据库描述的是**天然食性**，不回答"面包、燕麦、巧克力安不安全"。安全结论只能来自人工审核的结论表。

### 4.3 结论表（`data/bird-food-verdicts.ts`）

每行：`food`、`bird`（可为空表示通用）、`verdict`（常吃 / 可以少量 / 不建议 / 有害）、`preparation`（生熟、是否加盐、是否切碎）、`season`、`reason`、`evidenceLevel`（物种级证据 / 类群推断 / 通用建议）、`sourceIds[]`、`reviewedAt`。

- `verdict` 为"有害"或涉及安全的行必须有至少一个权威出处并经人工复核，否则不发布。
- `evidenceLevel` 在页面上如实展示。多数厨余食物只有通用建议，没有物种级研究，页面不能装作有。
- 这类词点击率会被 AI 概览压低，靠的是长尾数量；每页必须有一句可被直接引用的明确答案和一张结论表，其余内容服务于停留和内链。

---

## 5. 模块四：某颜色的鸟 × 州（暂缓）

实测前排是 `.edu`、各地 Audubon 和 All About Birds。不新建 URL；在现有 50 个州页内，用 `pilot-birds` 已有的 `primaryColor` 字段加"Yellow birds in Texas"这类小节和锚点，先收集 GSC 曝光，有数据后再决定是否拆页。

---

## 6. 图片方案

### 6.1 来源与优先级

| 优先级 | 来源 | 可商用授权 | 用在哪 | 说明 |
|---|---|---|---|---|
| 1 | **自绘 SVG**：到达曲线、逐年对照、鸟屋结构图、州地图、OG 图 | 本站所有 | 三个模块的主视觉 | 每页由数据生成，天然不重复，无授权风险 |
| 2 | **Wikimedia Commons** | CC BY、CC BY-SA、CC0、公有领域 | 物种照、食物、喂食器、巢箱 | 沿用现有 `scripts/fetch-topic-images.mjs` 与 `lib/importers/wikimedia.ts`，授权信息取自 `extmetadata` |
| 3 | **iNaturalist API** | 仅 `photo_license=cc0,cc-by,cc-by-sa` | 物种照，尤其是**在该州拍摄的照片** | `quality_grade=research` 保证物种鉴定可靠；可按地点筛选。已实测该查询可用。默认授权 CC BY-NC 不可商用，必须过滤 |
| 4 | **Flickr API** | 授权编号 4、5、9、10、11、12、8 | "鸟在吃某食物"的场景照 | 编号 6、13 禁止裁剪，不用；编号 7 风险较高，不用 |
| 5 | USFWS / NPS / USDA 照片 | 多为公有领域 | 补充 | **逐张核对**使用权字段；FWS 明确说明并非全部内容属公有领域 |

**不使用**：Macaulay Library 与 eBird 图片（商用需授权）、NestWatch 图纸、《For the Birds》中的照片、Journey North 照片（BY-NC-SA）。Unsplash / Pexels / Pixabay 没有物种鉴定，且 API 对热链和缓存有各自限制，不用于物种照。

### 6.2 管线与合规

- 新增 `scripts/fetch-inat-images.mjs`，输出与 `data/topic-images.json` 同结构的清单：`src`、`width`、`height`、`credit`、`creditUrl`、`license`、`licenseUrl`，另加 `provider`、`observationUrl`、`retrievedAt`、`sha256`。
- 图片下载后转 WebP 存入 `public/images/`，不热链。
- 每张图下方显示作者与授权链接；新增 `/image-credits` 汇总页。BY-SA 图片裁剪后保持同一授权标注。
- 选图规则：宽度 ≥ 1280；沿用现有的排除词过滤（插画、标本、地图等）；脚本给出 3–5 张候选，**人工挑选**，不让脚本自动定稿。
- 现状：`public/images/birds` 只有 43 张，首批三个模块需要约 60 个物种的照片，缺口约 20–30 张。

---

## 7. 工程落点

| 文件 | 改动 |
|---|---|
| `lib/url-registry.ts` | 新增 `migration`、`birdhouses`，扩展 `birdFood` |
| `lib/indexing.ts` | 三个模块的生成门槛；`generateStaticParams`、内链、sitemap 都从这里取 |
| `data/migration/`、`data/nest-boxes.ts`、`data/foods.ts`、`data/bird-food-verdicts.ts` | 新数据文件 |
| `scripts/fetch-migration-timing.mjs`、`scripts/fetch-inat-images.mjs` | 新脚本 |
| `app/migration/…`、`app/birdhouses/…`、`app/bird-food/[food]/…` | 新路由与模板 |
| `tests/rendered-html.test.mjs` | 每类页面的 canonical、结构化数据、署名、门槛测试 |
| `URL_REGISTRY.md`、`KEYWORD_TO_URL_MAP.md` | 同步登记新 URL 族 |

内链：首页 → 三个模块 hub → 详情页；`/birds/{bird}` 增加"何时到达 / 鸟屋尺寸 / 能吃什么"三个入口；50 个州页链接到本州的迁徙页。每个新页上线前至少有 3 个上下文内链。

结构化数据：`BreadcrumbList` + `Article`，问答型页面加与可见内容一致的 `FAQPage`；鸟屋页可加 `HowTo`。

## 8. 上线节奏与止损

| 阶段 | 时间 | 内容 |
|---|---|---|
| 0 | 12 月第 3 周 | 两个数据脚本、图片管线、署名页 |
| 1 | 12 月第 4 周 – 1 月中 | 蜂鸟组全部合格州页 + `/birdhouses` 全表与约 40 个物种页 |
| 2 | 1 月下旬 – 2 月 | orioles、purple martins 及其余类群；食物页 70 个 |
| 3 | 2 月起 | 鸟×食物页，每周 20–30 个，按需求信号排序 |

每批上线后看 GSC 与 pvuv：

- 上线 6 周后该批收录率低于 60%，或"已发现未收录"持续增加 → 停止扩量，先提高已上线页面的内容和内链。
- 收录但 8 周无曝光的页面 → 合并回 hub 页并 301，不留薄页。

## 9. 未决事项

1. NRCS 巢箱表、RSPB 与 All About Birds 的厨余食物页本次未能打开，使用前需人工确认内容与条款。
2. 引用 GBIF 数据的规范做法是引用数据集 DOI；若后续改用批量下载，需要用 GBIF 账号生成下载 DOI（`.env.example` 已预留 `GBIF_USER`）。
3. 鸟×食物页的需求信号需要一份关键词来源（GSC 导出或现有的 99,715 词导出），目前仓库里没有这份文件。

---

# 第二部分：站点架构、导航与内链（2026-12-12 增补）

第 10–14 节覆盖全站，不只是三个新模块。第 2–9 节里的 URL 不变；**现有已收录的 URL 一个都不改**，所以这次重构不需要任何 301。

## 10. SEO 架构：照搬 seo-infra 的做法

参考实现是 `Documents/seo infra-colorize photos/seo-infra`（已读 README、`packages/schema`、`seo-engine/pages.ts`、`seo-engine/audit.ts`；README 里链接的设计文档没有读）。

它的核心是一条单向流水线，本站照搬这条流水线：

```text
注册表（所有实体 + 状态） → 页面模型（每个 URL 的 head、正文数据、内链全部算好）
      → 模板只负责渲染页面模型
      → sitemap、robots、301、导航、页脚 读同一份页面模型
      → 审计读同一份页面模型，有 error 则构建失败
```

### 10.1 不能原样复制的部分

seo-infra 的包是为 Astro 工具站写的（工具 / 分类 / 指南三种页面，多语言，YAML 内容）。本站是 vinext + React、单语言、内容在 `data/*.ts`。所以照搬的是**架构和规则**，代码在本仓库 `lib/seo/` 下重写，不引入它的包。

| seo-infra | 本站对应 | 说明 |
|---|---|---|
| `schema`：`status: draft / live / deprecated`、`primaryKeyword`、`redirectTo`、`updatedAt` | `lib/seo/registry.ts` | 每个页面一条记录，另加 `parent`、`pillar`、`archetype` |
| `pages.ts`：`PageModel`（`path`、`indexable`、`head`、`breadcrumbs`、`outLinks`、`uniqueText`、`lastmod`） | `lib/seo/pages.ts` | 模板从这里取 title、canonical、JSON-LD、面包屑和内链，不再各自拼 |
| `LocaleShell`：`nav`、`footer` 由注册表生成 | `lib/seo/shell.ts` | 取代 `Header.tsx` 里写死的数组 |
| `sitemap.ts`：按页面类型分片 + sitemap index | `app/sitemap.xml` 改读页面模型 | 每个 pillar 一个分片，便于在 GSC 里按栏目看收录率 |
| `redirects.ts`：下线页面自动 301 | 合并现有 `lib/retired-paths.ts` 与 `lib/indexing.ts` 里的重定向 | `deprecated` + `redirectTo` 自动生成 |
| `audit.ts`（模型级）+ `html-audit.ts`（产物级） | `lib/seo/audit.ts`、`scripts/seo-audit.mjs` | 见 10.2 |
| hreflang、语言切换 | 不做 | 单语言站 |

`lib/url-registry.ts` 保留为路径生成函数；`lib/indexing.ts` 的"发布名单"并入注册表的 `status`。

### 10.2 构建门禁（照搬 seo-infra 的规则，阈值按本站调整）

| 级别 | 规则 |
|---|---|
| **构建失败** | slug 冲突；`primaryKeyword` 重复（关键词蚕食）；title 重复；canonical 不是自身；断链；孤岛页（没有内链指向）；从首页不可达；构建出的 HTML 与模型的 title / H1 / canonical / robots / JSON-LD 不一致；面包屑与 `parent` 链不一致 |
| **构建失败（本站新增）** | 第 1 节六项发布门槛中的任何一项不过；点击深度 > 3；pillar 没有链到它的全部子页；子页首屏没有链回 pillar |
| 警告 | title 20–65 字符、description 50–165 字符之外；description 重复 |

两处与 seo-infra 不同，以本方案为准：

- 相似度：seo-infra 用词集合 Jaccard、阈值 0.6、只报警告。本站用第 1 节的定义（6 词片段、原文与遮蔽各算一遍、≤ 5%），不过即构建失败。
- 薄内容：seo-infra 默认 120 个独有词。本站 pSEO 页面类型为 900 词；hub 页不设 900 词要求，但必须有独有导语和完整的子页列表。

### 10.3 迁移顺序

1. **A 阶段**：建 `lib/seo/` 的注册表、页面模型、模型级审计；注册表先从现有 `data/` 和 `lib/indexing.ts` 读数，现有模板不动。先让审计跑起来，看现状有多少 error。
2. **B 阶段**：导航、页脚、面包屑、sitemap 改读页面模型（第 12 节）。
3. **C 阶段**：新模块（迁徙、鸟屋、食物）直接按页面模型写；旧模板逐个迁过来。

## 11. 页面架构树

Google 没有规定"最多几层"。它的公开要求是：层级有逻辑、URL 能看出层级、每个页面都能从别的可发现页面通过链接到达、重要页面离首页近、面包屑反映层级。"≤ 3 次点击"是 seo-infra 的默认门槛（`maxDepth: 3`），本站采用。

### 11.1 层级定义

| 层 | 角色 | 目标词 | 数量 |
|---|---|---|---:|
| L0 | 首页 = 全站 pillar | how to attract birds | 1 |
| L1 | **Pillar page**：一个主题的总览，链到该主题全部子页 | 主题大词 | 9 |
| L2 | **Sub-pillar**（只在需要第三层时存在）或 **Sub page** | 中等词 | 约 370 |
| L3 | **Sub page**：一个具体问题 | 长尾词 | 约 300 |

规则：URL 路径层数 = 面包屑层数 = 点击深度；任何页面最深 L3；每个页面只有一个 `parent`。

### 11.2 架构树

```text
/                                              L0  how to attract birds
│
├─ /birds                                      L1  Pillar：backyard birds / bird encyclopedia
│   ├─ /birds/{bird}                           L2  约 115 个物种档案
│   └─ /birds/oriole                           L2  类群消歧页
│
├─ /birds-by-location                          L1  Pillar：backyard birds by state
│   └─ /birds-by-location/{state}              L2  50 个州页
│
├─ /seasonal-birds                             L1  Pillar：seasonal birds
│   └─ /seasonal-birds/{season}                L2  4 个季节页
│
├─ /migration                          【新】   L1  Pillar：bird migration dates
│   └─ /migration/{group}                      L2  Sub-pillar ×6：when do hummingbirds arrive
│       └─ /migration/{group}/{state}          L3  when do hummingbirds arrive in ohio（约 100–150）
│
├─ /feeders                                    L1  Pillar：bird feeders
│   ├─ /feeders/{type}                         L2  9 个喂食器类型
│   ├─ /feeders/for/{target}                   L2  按鸟或食物选喂食器
│   └─ /feeders/compare/{a}-vs-{b}             L2  对比
│
├─ /bird-food                                  L1  Pillar：bird food / what do birds eat
│   └─ /bird-food/{food}                【新】  L2  Sub-pillar：can birds eat oats（约 70）
│       └─ /bird-food/{food}/{bird}     【新】  L3  can robins eat oats（约 150）
│
├─ /birdhouses                         【新】   L1  Pillar：birdhouse hole size chart / dimensions
│   ├─ /birdhouses/{bird}                      L2  wren house dimensions（约 40）
│   └─ /birdhouses/hole-size/{size}            L2  1 1/8 inch hole birdhouse（约 8）
│
├─ /plants                                     L1  Pillar：plants that attract birds
│   ├─ /plants/{plant}                         L2  约 18 个植物档案
│   └─ /plants/for/{bird}                      L2  按鸟选植物
│
├─ /how-to-attract                             L1  Pillar：bird attraction guides
│   ├─ /how-to-attract/{intent}                L2  11 篇情景指南
│   └─ /how-to-attract/{bird}                  L2  13 篇物种指南
│
├─ /tools                                      L1  工具总览
│   └─ /tools/{tool}                           L2  3 个工具
│
└─ 站务页                              【新】   L1  /about  /contact  /privacy  /terms
                                                   /sources（数据来源与方法）  /image-credits
```

### 11.3 Pillar 与 sub page 的分工

| 规则 | 要求 |
|---|---|
| 关键词不重叠 | pillar 吃大词，sub page 吃长尾；注册表里 `primaryKeyword` 全站唯一，重复即构建失败 |
| Pillar 的内容 | 独有导语 + 该主题的通用知识（只写这一次）+ **全部子页的可见列表或表格** |
| Sub page 的内容 | 只写这个页面特有的事实；通用知识一句话带过并链回 pillar |
| 上行链接 | 每个 sub page 首屏有面包屑，正文第一段内有一个指向 pillar 的文字链接 |
| 下行链接 | pillar 必须链到全部直接子页；子页超过 60 个时用表格或按字母/地区分组，不做分页 |

容易蚕食的三组，分工写死：

| 页面 | 归属的词 |
|---|---|
| `/birdhouses` | birdhouse dimensions、hole size chart |
| `/how-to-attract/birds-to-a-birdhouse` | how to attract birds to a birdhouse（讲位置和时机，尺寸链到 `/birdhouses`） |
| `/migration/hummingbirds` | when do hummingbirds arrive / leave（全国） |
| `/seasonal-birds/spring` | spring birds（全部鸟种的季节清单，迁徙日期链到 `/migration`） |
| `/bird-food` | bird food、what do birds eat |
| `/feeders/for/{food}` | 这种食物用什么喂食器（能不能吃链到 `/bird-food/{food}`） |

站务页是现状的缺口：仓库里没有 About、Contact、Privacy、数据来源页。这些页面对广告审核和可信度都是基本要求，列入 B 阶段。

## 12. 导航与页脚

### 12.1 现状的问题

- 顶部导航是 `Header.tsx` 里写死的 7 个平铺链接，没有 Tools；再加 Migration 和 Birdhouses 就是 9–10 个，放不下。
- 50 个州和 4 个季节的页脚目录只在首页显示（`showDirectory`），其他页面的页脚几乎没有站内链接。
- 手机菜单的链接在点开之前不在 HTML 里。桌面导航在，所以不影响抓取，但新导航要保证所有链接始终在 HTML 中。

### 12.2 新的顶部导航（5 组，全部由注册表生成）

| 一级 | 下拉项 |
|---|---|
| **Birds** | Bird Encyclopedia · Birds by State · Seasonal Birds · Migration Dates |
| **Feeding** | Bird Feeders · Bird Food · Can Birds Eat…? · Nectar Calculator |
| **Nesting & Plants** | Birdhouse Dimensions · Plants That Attract Birds |
| **Guides** | How to Attract Birds（总览）· 3 篇最重要的指南 |
| **Tools** | 3 个工具 |

右侧保留 "Plan My Yard" 按钮。

实现要求：下拉菜单是服务端渲染的 `<a href>`，用 CSS 展开，不依赖点击后才插入 DOM；一级项本身也是指向 pillar 的链接；锚文本用该页注册表里的 `navLabel`。

### 12.3 页脚（全站一致）

四列，全部页面都显示：

1. **Explore**：9 个 pillar。
2. **Migration dates**：6 个类群页。
3. **Birds by state**：50 个州（现有目录，从"仅首页"改为全站）。
4. **About**：About · Contact · Sources & Methodology · Image Credits · Privacy · Terms。

合作徽章维持现状，只在首页显示。

### 12.4 面包屑

每个非首页页面都有可见面包屑，由 `parent` 链生成，并输出与之完全一致的 `BreadcrumbList`。例：`Home › Migration Dates › Hummingbirds › Ohio`。

## 13. 内链规则

所有内链由页面模型计算，写入 `outLinks`，审计据此检查。四个方向：

| 方向 | 含义 |
|---|---|
| 上行 | 面包屑 + 正文内链回 pillar |
| 下行 | pillar / sub-pillar 链到全部子页 |
| 横向 | 同一父页下的兄弟页（邻州、同类鸟、同类食物） |
| 跨栏目 | 指向另一个 pillar 下的相关实体 |

### 13.1 各类页面的必备内链

| 页面类型 | 上行 | 横向 | 跨栏目 |
|---|---|---|---|
| `/migration/{group}/{state}` | 类群页、`/migration` | 邻州同类群 2–4 个；本州其他类群 | 本州州页；该鸟物种档案；对应喂食器页；nectar calculator |
| `/migration/{group}` | `/migration` | 其他 5 个类群 | 该类群的物种档案；对应的 how-to 物种指南 |
| `/bird-food/{food}/{bird}` | 食物页、`/bird-food` | 同一种鸟的其他食物 3–5 个；同一食物的其他鸟 3–5 个 | 物种档案；适用的喂食器页 |
| `/bird-food/{food}` | `/bird-food` | 同类食物 4–6 个 | `/feeders/for/{food}`；吃它的鸟的物种档案 |
| `/birdhouses/{bird}` | `/birdhouses` | 相同或相邻洞口尺寸的鸟 3–5 个；对应的 hole-size 页 | 物种档案；`/how-to-attract/birds-to-a-birdhouse`；该鸟繁殖的州页 |
| `/birds/{bird}`（现有，新增入口） | `/birds` | 相似物种 | **新增三个入口**：何时到达（迁徙页）、鸟屋尺寸、能吃什么；仅当目标页已发布时才显示 |
| `/birds-by-location/{state}`（现有，新增入口） | `/birds-by-location` | 邻州 | **新增**：本州全部已发布的迁徙页 |

### 13.2 数量与锚文本

- 每个新页面上线前至少有 **3 个来自正文的入链**（导航和页脚不计），其中至少 1 个来自 pillar 或 sub-pillar。
- 相关链接模块每组最多 6 个（seo-infra 的 `MAX_RELATED`），按相关性排序，不随机。
- 锚文本用目标页的关键词或其自然变体（"when hummingbirds arrive in Indiana"），不用 "click here" / "learn more"；同一锚文本不指向两个不同 URL。
- 只链接已发布的页面。目标页未过门槛时，链接不渲染——不留断链，也不链到 404。
- 正文内链写在句子里，不只堆在文末的链接块。

### 13.3 审计检查（并入 10.2 的门禁）

孤岛页、不可达页、断链、深度 > 3、pillar 缺子页链接、子页首屏缺上行链接、入链少于 3、同一锚文本指向多个 URL。

## 14. 对上线节奏的影响

第 8 节的时间表不变，前面加一段：

| 阶段 | 内容 |
|---|---|
| A（与阶段 0–1 并行） | `lib/seo/` 注册表、页面模型、模型级审计；跑出现状问题清单 |
| B（蜂鸟页上线前完成） | 新导航、全站页脚、面包屑、分片 sitemap、站务页 |
| C | 鸟屋、食物模块直接按页面模型实现；旧模板逐步迁移 |

迁徙模块的第一阶段已在另一个会话里实现中，它与 A、B 阶段会改到同一批文件（`lib/indexing.ts`、`lib/url-registry.ts`、`Header.tsx`、`Footer.tsx`、sitemap）。A、B 阶段在它结束后再开始，不并行。
