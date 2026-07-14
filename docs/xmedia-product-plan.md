# xMedia Product Plan

版本：v0.1  
日期：2026-07-14  
定位：Physical Retail Media Verification & Attention Intelligence

## 1. Executive Summary

xMedia 不应定位为新的 Retail Media Network、Ad Platform、CMS 或屏幕内容管理系统。大型零售商通常已经拥有自己的 RMN 平台，并会把不同供应商的屏幕、购物车、ESL、店内 DOOH 等触点统一纳入自己的广告销售、排期、素材与审批体系。

xMedia 更适合定位为：

**实体门店零售媒体验证与注意力洞察平台。**

它服务于零售商 RMN、品牌商、代理商和 measurement partner，回答两个核心问题：

1. **Verify：广告是否真的按计划在正确门店、正确设备、正确商品环境下执行了？**
2. **Attention：广告执行时，附近是否存在真实购物路径、停留和可见机会？**

xMedia 的差异化来自汉朔独有的物理空间数据，而不是广告平台能力：门店 3D 地图、货架与商品位置、ESL/屏幕位置、NexShelf 陈列/缺货数据、BuyBoost 购物车轨迹和停留数据。这些数据让汉朔能够把传统的“播放日志”升级成“物理世界里的有效曝光证据”。

## 2. Why This Positioning

### 2.1 市场背景

Retail Media 正从站内搜索、商品推荐、offsite display/CTV，逐步延伸到实体门店媒体。零售商希望把门店流量货币化，品牌商也希望获得更靠近购买决策点的曝光。但实体门店媒体的主要障碍不是“能不能播放广告”，而是：

- 播放是否真实发生；
- 播放时设备是否在线、可见；
- 对应商品是否在架、价格/促销是否生效；
- 消费者是否经过或停留；
- 曝光是否具备可解释、可审计的证据；
- 线下媒体指标是否能与 RMN 报表、品牌预算和第三方测量体系对齐。

行业大方向也在强调标准化、透明度和隐私安全测量。IAB 近年关于 CTV CAPI 和 Open Measurement 的工作虽主要发生在数字视频与 CTV，但它反映了广告主对跨平台标准事件、可信测量、设备真实性和 privacy-safe 数据流的要求。xMedia 可以把这些原则映射到实体门店媒体：以标准事件、设备/空间证据和聚合级 attention 指标来提升线下 RMN 的可信度。

参考：

- [IAB CAPI / CTV measurement standardization discussion](https://www.tvtechnology.com/news/iab-urges-standards-for-ctv-ad-measurement)
- [IAB Tech Lab Open Measurement / device attestation update](https://www.tvtechnology.com/news/iab-tech-lab-launches-new-measures-to-combat-device-spoofing)
- [Privacy-safe campaign measurement research direction](https://arxiv.org/abs/2606.16878)

### 2.2 为什么不做 Ad Platform / CMS

不建议 xMedia 做完整广告平台，原因是：

- 零售商 RMN 已经掌握广告主关系、预算、受众、广告销售、campaign 管理；
- 大型零售商会统一适配多种硬件，而不是只围绕汉朔触点搭内容系统；
- CMS、DAM、素材审核、排期、投放平台属于零售商媒体经营主权区，汉朔进入会增加采购阻力；
- 做 Ad Platform 会把 xMedia 推向与零售商、广告技术伙伴、DOOH 平台竞争的位置。

xMedia 应成为这些平台的增强层：

> 你继续卖广告、管素材、做排期；xMedia 帮你证明线下广告真实执行，并估算实体门店里的可见机会。

### 2.3 差异化核心

普通 RMN 平台通常拥有：

- campaign plan；
- creative；
- ad schedule；
- playback log；
- POS / loyalty / online conversion data。

xMedia 额外拥有：

- 门店 3D 几何和区域语义；
- 货架、ESL、屏幕、商品位置；
- 实际陈列、缺货、gap、planogram compliance；
- 购物车轨迹、经过、停留；
- 设备状态和门店执行上下文。

因此 xMedia 的独特价值不是“播放了多少次”，而是：

**Qualified Exposure = verified play × device availability × product availability × shopper pass-by × dwell opportunity**

## 3. Available Data Sources

### 3.1 Map-Server

输入：

- `ods_map_info`：store / shelf / area 3D map geometry，字段包括 `store_code`, `map_info`, `coordinates`
- `ods_map_aoa_result`：ESL tag 与 shelf/product 绑定，字段包括 `map_id`, `shelf_code`, `esl_id`, `goods_id`

价值：

- 建立门店空间上下文；
- 识别广告触点、商品、货架之间的物理关系；
- 计算广告可见范围、距离、路径、区域归属；
- 支撑 2D/3D evidence view。

### 3.2 NexShelf

输入：

- `ods_ns_shelf`：货架层数和尺寸，字段包括 `shelf_code`, `store_code`, `level_count`, `shelf_width`, `shelf_height`
- `ods_ns_shelf_level`：计划陈列 vs 实际陈列，字段包括 `shelf_code`, `plan_unit_list`, `real_unit_list`
- `ods_ns_batch_shelf`：货架摄像头扫描、grid gap detection，字段包括 `shelf_code`, `gridIdx`, `layerIdx`, `goods_id`, `gapWeight`

价值：

- 证明商品是否在架；
- 识别缺货、空洞、陈列不合规；
- 判断广告播放是否发生在有效商品环境；
- 解释 campaign 损失原因。

### 3.3 BuyBoost

输入：

- `ods_cart_point`：实时购物车轨迹点，字段包括 `cart_code`, `x`, `y`, `capture_time`
- `ods_cart_monitor`：购物车/设备状态，字段包括 `cart_code`, `device_status`, `capture_time`

价值：

- 计算经过量、停留时长、路径；
- 估算广告触点附近的可见机会；
- 输出 shopper flow、traffic heatmap、attention score；
- 不需要识别个人身份，天然适合聚合级、隐私友好的门店测量。

### 3.4 Aggregated Metrics

输入：

- `dws_shelf_display_h`
- `dws_cart_point_h`
- 指标：`display_rate`, `oos_rate`, `dwell`, `traffic`

价值：

- 支持小时级 campaign reporting；
- 降低实时数据计算压力；
- 对接 RMN 报表、BI、品牌客户报告。

## 4. Product Architecture

### 4.1 xMedia Verify

目标：证明广告是否真实、完整、合规地执行。

核心能力：

- Campaign plan ingestion：从零售商 RMN 接收计划、门店、触点、时间、SKU、素材 ID；
- Playback verification：校验实际播放日志与计划；
- Device availability：识别设备在线、离线、异常、播放失败；
- Product context verification：结合 NexShelf 判断商品是否在架、陈列是否合规、缺货是否影响曝光；
- Store compliance：识别未执行门店、低执行门店、异常触点；
- Exception reason engine：输出失败原因，而不仅是失败状态；
- Verified Delivery Report：形成面向品牌和 RMN 的可审计报告。

核心指标：

- Planned Plays
- Verified Plays
- Play Completion Rate
- Device Availability Rate
- Product On-shelf Rate
- OOS Impacted Plays
- Planogram Compliance Rate
- Invalid / Lost Exposure Reasons

### 4.2 xMedia Attention

目标：估算广告是否产生真实的线下可见机会。

核心能力：

- Attention zone modeling：基于地图、设备、商品位置建立可见区域；
- Cart pass-by detection：计算广告播放窗口内经过触点附近的购物车数量；
- Dwell measurement：计算停留时间、停留分布、有效停留次数；
- Path-to-product analysis：判断购物路径是否靠近对应商品货架；
- Exposure qualification：将播放、商品在架、路径、停留组合为 qualified exposure；
- Attention heatmap：输出门店/货架/触点热力；
- Campaign attention score：面向品牌的综合注意力指数。

核心指标：

- Estimated Viewable Visits
- Cart Pass-by Count
- Average Dwell Time
- Attention Opportunity Index
- Qualified Exposure Rate
- Product-zone Traffic Lift
- High / Low Attention Stores

### 4.3 xMedia Map Evidence

目标：用 2D/3D 地图解释和证明指标，而不是替代 RMN 操作系统。

建议定位：

- 地图是 evidence interface；
- 不是 xPilot 的复制版；
- 不作为所有操作的主入口；
- 主要用于 drill-down、报告解释、销售演示和异常排查。

典型视图：

- Campaign evidence map：播放点位、商品位置、购物路径、attention zone 叠加；
- Store drill-down：按门店查看触点质量、客流、缺货和失效曝光；
- Location scoring：评估媒体点位价值，帮助零售商定价和优化库存；
- Exportable evidence：导出截图和报告给品牌或代理商。

## 5. Functional Design

### 5.1 Dashboard

面向 RMN 运营和零售商管理层：

- 本期 campaign 总览；
- Verified Play Rate；
- Qualified Exposure Rate；
- Attention Opportunity；
- Lost Exposure；
- Top / Bottom Stores；
- 关键异常和需要处理的问题。

### 5.2 Campaign Detail

面向广告运营和品牌报告：

- campaign plan vs actual；
- 门店、区域、设备维度执行漏斗；
- 商品在架、OOS、陈列合规影响；
- attention metrics；
- evidence map；
- report export。

### 5.3 Store Evidence View

面向门店 drill-down：

- 3D/2D 地图；
- 媒体触点位置；
- 商品/货架位置；
- 购物车路径与停留点；
- 可见区域；
- 缺货和异常设备；
- 单店 lost exposure 原因。

### 5.4 Media Location Scoring

面向零售商 RMN 商业化团队：

- 点位流量；
- 停留；
- 商品距离；
- 可视区域；
- 缺货风险；
- 历史执行稳定性；
- 推荐价格档位；
- 可售库存质量分层。

### 5.5 API & Data Products

面向零售商 RMN / BI / measurement partner：

- Campaign plan ingestion API；
- Playback event API；
- Verification result API；
- Attention metrics API；
- Store / shelf / product location API；
- Evidence export API；
- Aggregated hourly report table。

## 6. Customer Value Proposition

### 6.1 对零售商 RMN

价值主张：

- 提升门店媒体可信度，让品牌愿意把更多预算放到 in-store；
- 不替代现有 RMN，而是增强线下媒体 inventory 的证明能力；
- 帮助建立更高质量的门店媒体 rate card；
- 降低品牌对线下执行黑箱的质疑；
- 用缺货、陈列、路径数据解释 campaign 表现。

销售话术：

> xMedia turns in-store media from playback logs into verified, shelf-aware, attention-aware media evidence.

### 6.2 对品牌商

价值主张：

- 知道广告是否真的执行；
- 知道执行时商品是否在架；
- 知道是否存在购物路径和停留支撑曝光；
- 看到门店级、货架级、触点级证据；
- 更好判断预算是否被浪费，以及哪些门店值得加投。

销售话术：

> You are not just buying screen time. You are buying verified shelf-level exposure opportunities.

### 6.3 对代理商 / Measurement Partner

价值主张：

- 获得标准化、可接入的线下门店测量事件；
- 可与现有品牌报表、MMM、营销实验结合；
- 不依赖个人身份识别；
- 支持隐私友好的聚合级 attribution。

### 6.4 对汉朔

价值主张：

- 为 ESL、购物车、NexShelf、xPilot 地图能力增加媒体商业化价值；
- 从硬件一次性收入延展到数据服务和 SaaS 收入；
- 提升硬件采购理由：买的不只是设备，而是零售媒体 measurement infrastructure；
- 在不挑战零售商 RMN 主权的情况下进入广告预算链条。

## 7. Ecosystem Positioning

| 玩家 | 他们做什么 | xMedia 如何互补 | xMedia 如何差异化 |
|---|---|---|---|
| 零售商 RMN | 广告销售、受众、排期、素材、报表 | 提供线下执行验证和 attention 指标 | 拥有门店物理空间、商品、购物车轨迹数据 |
| Ad Platform / DSP / SSP | 投放、竞价、程序化交易 | 接收/回传标准事件，证明线下库存质量 | 不参与竞价，不抢广告销售主权 |
| DOOH CMS | 屏幕内容管理和播放 | 使用其播放日志作为 verify 输入 | 叠加商品在架、路径和停留，升级为 qualified exposure |
| Measurement Partner | 第三方测量与归因 | 提供门店空间级、聚合级 measurement feed | 数据来自真实门店 IoT 与购物车轨迹 |
| 品牌 / 代理商 | 购买媒体、评估 ROI | 获得可信执行和注意力证据 | 报告从“播放次数”升级为“货架级有效曝光机会” |

## 8. Go-to-Market Strategy

### 8.1 第一阶段：验证型 PoC

目标客户：

- 已有 RMN 的大型零售商；
- 已部署汉朔 ESL / NexShelf / BuyBoost 的客户；
- 门店媒体收入增长诉求强、但品牌质疑线下测量的客户。

PoC 设计：

- 选择 20-50 家门店；
- 选择 1-3 个品牌 campaign；
- 接入 campaign plan、播放日志、地图、货架、购物车轨迹；
- 输出 verified delivery 和 attention report；
- 对比原 RMN 报表与 xMedia qualified exposure。

成功标准：

- 发现并解释无效播放或低质量曝光；
- 证明门店媒体点位质量差异；
- 让品牌接受新的报告指标；
- 支持零售商提升 rate card 或预算续投。

### 8.2 第二阶段：RMN Enhancement Package

产品化包装：

- xMedia Verify Package；
- xMedia Attention Package；
- Map Evidence Add-on；
- Measurement API Add-on；
- Location Scoring Add-on。

合作方式：

- 与零售商 RMN 平台集成；
- 与 DOOH/CMS 播放日志集成；
- 与 BI / data warehouse 集成；
- 与品牌 measurement partner 联合输出报告。

### 8.3 第三阶段：Benchmark & Standard

长期方向：

- 建立门店媒体点位质量评分体系；
- 形成 Hanshow-powered in-store media verification standard；
- 为零售商提供跨门店、跨品类、跨触点 benchmark；
- 让汉朔设备成为可验证门店媒体的基础设施。

## 9. Pricing Strategy

### 9.1 定价原则

- 不从第一天就按广告 GMV 抽成，避免零售商抵触；
- 先按能力、门店、数据量、报告收费；
- 当价值被证明后，再讨论 revenue share 或 campaign-based fee；
- 不把 xMedia 定价成硬件附属小功能，而是 measurement SaaS。

### 9.2 推荐定价包

**Starter: Verify**

- 按门店/月收费；
- 包含计划 vs 播放验证、设备状态、商品在架/OOS 影响、基础报告；
- 适合 RMN 初期验证线下媒体可信度。

**Professional: Verify + Attention**

- 按门店/月 + 数据量收费；
- 包含购物车轨迹、pass-by、dwell、qualified exposure、attention score；
- 适合已售卖门店媒体的零售商。

**Enterprise: Measurement Intelligence**

- 平台年费 + 门店规模费 + API/报告费；
- 包含 3D evidence、location scoring、API、定制 benchmark、品牌报告模板；
- 适合大型零售商 RMN 和区域集团。

### 9.3 可选增值项

- Campaign report fee：按 campaign 生成品牌报告；
- API access fee：按调用量或数据表输出；
- Evidence export fee：按品牌/季度报告；
- Location scoring module：按门店/点位；
- Integration service：一次性项目费；
- Revenue share：成熟后按门店媒体增量收入或验证媒体库存收费。

## 10. MVP Scope

### 10.1 MVP 必做

- Campaign dashboard；
- Verify report；
- Attention report；
- Store evidence map；
- Lost exposure reason；
- Campaign export；
- 与现有三类数据源的批处理/小时级接入。

### 10.2 MVP 暂不做

- 完整 ad serving；
- CMS / DAM；
- 素材审批；
- 竞价系统；
- 用户级身份识别；
- 复杂归因；
- 替代 xPilot 的完整地图操作。

### 10.3 第一版 Demo 信息架构

- Overview：首页总览；
- Verify：执行验证；
- Attention：注意力估算；
- Store Map：地图证据；
- Location Score：点位价值评分；
- Reports：报告导出。

## 11. Map Recommendation

xMedia 应该呈现地图，但地图不是产品本体。

推荐角色：

- **Evidence layer**：证明广告、商品、购物路径之间的物理关系；
- **Explanation layer**：解释为什么某些播放无效、为什么某些门店 attention 高；
- **Sales layer**：帮助 RMN 团队向品牌展示门店媒体质量；
- **Optimization layer**：帮助零售商优化点位定价和库存包装。

不推荐：

- 复制 xPilot 的全量运维地图；
- 让用户在 3D 地图里完成复杂配置；
- 把地图放成所有页面的主交互；
- 过度强调 3D 炫技而弱化指标结论。

最佳做法：

> Dashboard 用指标驱动，Campaign / Store drill-down 用地图证明。

## 12. Product Narrative

一句话：

**xMedia helps retailers prove which in-store ads actually ran, which exposures were physically valid, and which media locations deserve more brand budget.**

中文：

**xMedia 帮助零售商证明门店广告真实执行、具备有效可见机会，并把门店物理触点转化为更可信、更可定价的零售媒体资产。**

