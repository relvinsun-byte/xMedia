import fs from "node:fs/promises";
import { Presentation, PresentationFile } from "@oai/artifact-tool";

const OUT = "/Users/nidan/Documents/xMedia/docs/xmedia-product-plan-presentation.pptx";
const W = 1280;
const H = 720;
const C = {
  ink: "#111827",
  muted: "#5B6472",
  light: "#F2F4F7",
  line: "#D3D8E0",
  blue: "#0D4DC7",
  cyan: "#00A6B2",
  green: "#0A9F58",
  gold: "#D89200",
  red: "#C73A3A",
  black: "#000000",
  white: "#FFFFFF",
};

function addText(slide, text, x, y, w, h, style = {}) {
  const s = slide.shapes.add({
    geometry: "textbox",
    position: { left: x, top: y, width: w, height: h },
    fill: "none",
    line: { style: "solid", fill: "none", width: 0 },
  });
  s.text = text;
  s.text.style = {
    fontSize: style.fontSize ?? 22,
    bold: style.bold ?? false,
    color: style.color ?? C.ink,
    alignment: style.alignment ?? "left",
    fontFace: "Helvetica Neue",
  };
  return s;
}

function addBox(slide, x, y, w, h, fill = C.light, line = C.line) {
  return slide.shapes.add({
    geometry: "rect",
    position: { left: x, top: y, width: w, height: h },
    fill,
    line: { style: "solid", fill: line, width: 1 },
  });
}

function addRule(slide, x, y, w, color = C.black) {
  slide.shapes.add({
    geometry: "rect",
    position: { left: x, top: y, width: w, height: 2 },
    fill: color,
    line: { style: "solid", fill: color, width: 0 },
  });
}

function addSlide(presentation, title, kicker = "xMedia") {
  const slide = presentation.slides.add();
  slide.background.fill = C.white;
  addText(slide, kicker, 56, 38, 260, 24, { fontSize: 16, bold: true, color: C.muted });
  addText(slide, title, 56, 74, 1040, 110, { fontSize: 42, bold: true, color: C.black });
  addRule(slide, 56, 190, 1168, C.line);
  return slide;
}

function addBullets(slide, items, x, y, w, h, fontSize = 22) {
  addText(slide, items.map((t) => `• ${t}`).join("\n"), x, y, w, h, {
    fontSize,
    color: C.ink,
  });
}

function metric(slide, value, label, x, y, w, color = C.blue) {
  addText(slide, value, x, y, w, 58, { fontSize: 44, bold: true, color });
  addText(slide, label, x, y + 60, w, 54, { fontSize: 18, color: C.muted });
}

function card(slide, title, body, x, y, w, h, accent = C.blue) {
  addBox(slide, x, y, w, h, C.white, C.line);
  slide.shapes.add({
    geometry: "rect",
    position: { left: x, top: y, width: 6, height: h },
    fill: accent,
    line: { style: "solid", fill: accent, width: 0 },
  });
  addText(slide, title, x + 24, y + 22, w - 44, 36, { fontSize: 24, bold: true, color: C.black });
  addText(slide, body, x + 24, y + 68, w - 44, h - 86, { fontSize: 18, color: C.ink });
}

function compactCard(slide, title, items, x, y, w, h, accent = C.blue) {
  addBox(slide, x, y, w, h, C.white, C.line);
  slide.shapes.add({
    geometry: "rect",
    position: { left: x, top: y, width: w, height: 6 },
    fill: accent,
    line: { style: "solid", fill: accent, width: 0 },
  });
  addText(slide, title, x + 22, y + 24, w - 44, 34, { fontSize: 22, bold: true, color: C.black });
  addBullets(slide, items, x + 22, y + 68, w - 44, h - 80, 17);
}

async function main() {
  const presentation = Presentation.create({ slideSize: { width: W, height: H } });

  {
    const slide = presentation.slides.add();
    slide.background.fill = C.white;
    addText(slide, "xMedia", 56, 56, 360, 68, { fontSize: 56, bold: true, color: C.blue });
    addText(slide, "把门店数据转化为可售卖的媒体级测量", 56, 166, 900, 116, {
      fontSize: 50,
      bold: true,
      color: C.black,
    });
    addText(slide, "Physical Retail Media Verification & Attention Intelligence", 58, 308, 880, 36, {
      fontSize: 24,
      color: C.muted,
    });
    addBox(slide, 56, 440, 1100, 110, C.light, C.light);
    addText(slide, "定位", 88, 465, 120, 30, { fontSize: 20, bold: true, color: C.blue });
    addText(
      slide,
      "不替代零售商 RMN、不做 CMS；接入播放日志，用门店地图、货架真实状态和购物路径判断播放是否形成有效物理曝光。",
      190,
      462,
      880,
      62,
      { fontSize: 24, color: C.ink },
    );
    addText(slide, "Hanshow xMedia product planning | v0.1", 56, 642, 500, 24, {
      fontSize: 16,
      color: C.muted,
    });
  }

  {
    const slide = addSlide(presentation, "零售商掌握播放日志，xMedia 证明物理有效性");
    card(slide, "已有玩家", "零售商 RMN、Ad Platform、DOOH CMS 已经覆盖广告销售、素材、排期和播放。", 70, 210, 330, 250, C.blue);
    card(slide, "边界修正", "非汉朔屏幕的播放事实通常来自零售商 RMN、CMS、ad server 或第三方 verification。", 475, 210, 330, 250, C.gold);
    card(slide, "xMedia 机会", "接入上游播放日志，并用物理空间、货架真实状态和购物路径判断曝光是否有效。", 880, 210, 330, 250, C.green);
    addText(slide, "关键判断：xMedia 不是 Proof of Play 系统，而是播放事件的物理有效性测量层。", 88, 545, 1030, 42, {
      fontSize: 28,
      bold: true,
      color: C.black,
    });
  }

  {
    const slide = addSlide(presentation, "汉朔的数据优势来自真实门店空间，而不是广告技术栈");
    const xs = [70, 455, 840];
    const titles = ["Map-Server", "NexShelf", "BuyBoost"];
    const bodies = [
      "3D 门店/货架地图\nESL 与商品位置\n空间坐标与区域语义",
      "货架层级与尺寸\n计划陈列 vs 实际陈列\n缺货、空洞、gapWeight",
      "购物车轨迹点\n路径、经过、停留\n实时/准实时客流热力",
    ];
    const colors = [C.blue, C.cyan, C.green];
    xs.forEach((x, i) => {
      addBox(slide, x, 225, 320, 250, C.light, C.line);
      addText(slide, titles[i], x + 24, 250, 250, 34, { fontSize: 28, bold: true, color: colors[i] });
      addText(slide, bodies[i], x + 24, 315, 245, 120, { fontSize: 22, color: C.ink });
    });
    addText(slide, "三类数据合在一起，才能判断“广告、商品、购物路径”是否在同一个有效物理场景里发生。", 80, 545, 1080, 46, {
      fontSize: 28,
      bold: true,
      color: C.black,
    });
  }

  {
    const slide = addSlide(presentation, "产品主张收敛为两个问题：物理有效，是否被看见");
    addBox(slide, 90, 218, 470, 260, C.white, C.line);
    addBox(slide, 720, 218, 470, 260, C.white, C.line);
    addText(slide, "Physical Verify", 125, 250, 300, 42, { fontSize: 34, bold: true, color: C.blue });
    addText(slide, "上游上报的播放事件，是否发生在有效商品、货架和购物路径场景中？", 125, 320, 350, 90, {
      fontSize: 26,
      bold: true,
      color: C.black,
    });
    addText(slide, "输出：位置映射、商品在架、货架有效性、无效曝光原因。", 125, 430, 370, 44, {
      fontSize: 18,
      color: C.muted,
    });
    addText(slide, "Attention", 755, 250, 300, 42, { fontSize: 38, bold: true, color: C.green });
    addText(slide, "广告执行窗口内，附近是否有真实购物路径、停留和可见机会？", 755, 320, 360, 90, {
      fontSize: 26,
      bold: true,
      color: C.black,
    });
    addText(slide, "输出：Estimated Viewable Visits、Dwell、Attention Score。", 755, 430, 370, 44, {
      fontSize: 18,
      color: C.muted,
    });
    addText(slide, "xMedia 的最终指标不是播放次数，而是 qualified exposure。", 210, 550, 850, 42, {
      fontSize: 30,
      bold: true,
      color: C.black,
      alignment: "center",
    });
  }

  {
    const slide = addSlide(presentation, "Qualified Exposure 来自播放日志和物理场景的组合");
    const stages = [
      ["Reported plays", "1.24M"],
      ["Mapped touchpoints", "96.4%"],
      ["Shelf-valid plays", "86.1%"],
      ["Qualified exposure", "68.7%"],
    ];
    stages.forEach((stage, i) => {
      const x = 70 + i * 285;
      addBox(slide, x, 220, 230, 150, i === 3 ? "#E7F6EF" : C.light, C.line);
      addText(slide, stage[1], x + 20, 245, 185, 52, { fontSize: 42, bold: true, color: i === 3 ? C.green : C.blue });
      addText(slide, stage[0], x + 20, 306, 185, 34, { fontSize: 18, color: C.muted });
      if (i < 3) addText(slide, "→", x + 245, 270, 40, 42, { fontSize: 36, bold: true, color: C.line });
    });
    addText(slide, "xMedia 不争夺播放事实，而是补足物理上下文", 86, 445, 620, 34, { fontSize: 28, bold: true, color: C.black });
    addBullets(slide, ["播放日志来自 RMN / CMS / ad server", "xMedia 负责触点位置、商品在架和货架有效性", "购物车路径和停留决定 attention opportunity", "无效曝光必须给出可解释原因"], 90, 500, 700, 140, 22);
    metric(slide, "31.3%", "lost exposure explained by physical context", 820, 468, 320, C.red);
  }

  {
    const slide = addSlide(presentation, "Attention 用购物车轨迹估算广告的真实可见机会");
    addText(slide, "Qualified Exposure =", 92, 225, 360, 40, { fontSize: 32, bold: true, color: C.black });
    const parts = [
      ["Verified play", C.blue],
      ["Device visible", C.cyan],
      ["Product on-shelf", C.green],
      ["Cart pass-by", C.gold],
      ["Dwell threshold", C.red],
    ];
    parts.forEach((p, i) => {
      const x = 95 + i * 220;
      addBox(slide, x, 300, 170, 92, C.white, p[1]);
      addText(slide, p[0], x + 14, 326, 140, 38, { fontSize: 20, bold: true, color: p[1], alignment: "center" });
      if (i < parts.length - 1) addText(slide, "×", x + 182, 325, 34, 36, { fontSize: 30, bold: true, color: C.muted });
    });
    addBox(slide, 95, 470, 1080, 84, C.light, C.light);
    addText(slide, "注意力指标不承诺识别个人，也不声称精准观看人数；它提供基于空间、路径和停留的聚合级可见机会估算。", 125, 492, 1000, 38, {
      fontSize: 24,
      bold: true,
      color: C.black,
    });
  }

  {
    const slide = addSlide(presentation, "3D 地图应该成为证据界面，而不是另一个操作系统");
    addBox(slide, 80, 215, 650, 350, "#F7F8FA", C.line);
    addText(slide, "Store Evidence View", 112, 238, 300, 32, { fontSize: 24, bold: true, color: C.black });
    addBox(slide, 130, 315, 120, 170, "#263A5F", "#263A5F");
    addBox(slide, 310, 285, 120, 170, "#263A5F", "#263A5F");
    addBox(slide, 490, 255, 120, 170, "#263A5F", "#263A5F");
    addText(slide, "SKU", 170, 390, 60, 24, { fontSize: 18, bold: true, color: C.white, alignment: "center" });
    addText(slide, "AD", 345, 360, 60, 24, { fontSize: 18, bold: true, color: C.white, alignment: "center" });
    addText(slide, "AD", 525, 330, 60, 24, { fontSize: 18, bold: true, color: C.white, alignment: "center" });
    addText(slide, "cart paths + dwell + shelf reality", 170, 505, 430, 26, { fontSize: 18, color: C.muted, alignment: "center" });
    card(slide, "它应该证明什么", "广告点位、商品货架、购物路径和停留是否处在同一个有效空间关系里。", 790, 220, 360, 120, C.blue);
    card(slide, "它不应该变成什么", "不复制 xPilot 的完整运维地图，也不让用户在 3D 地图里完成复杂配置。", 790, 365, 360, 120, C.red);
    addText(slide, "Dashboard 看结论；Campaign / Store drill-down 用地图证明。", 790, 530, 360, 54, {
      fontSize: 24,
      bold: true,
      color: C.black,
    });
  }

  {
    const slide = addSlide(presentation, "产品形态应是 API-first，但必须有证据界面");
    const rows = [
      ["Data Access", "原始数据归属客户，但不应成为主要收费点"],
      ["Measurement Engine", "规则、模型、指标、质量监控和 exposure 计算"],
      ["Measurement API", "RMN / BI / data warehouse 可接入的标准事件"],
      ["Evidence Console", "地图证据、报告导出、规则配置、异常解释"],
      ["Commercial Suite", "点位评分、rate card 支撑、品牌报告和 benchmark"],
    ];
    rows.forEach((r, i) => {
      const y = 205 + i * 76;
      addBox(slide, 90, y, 250, 54, i % 2 === 0 ? C.light : C.white, C.line);
      addBox(slide, 340, y, 760, 54, i % 2 === 0 ? C.light : C.white, C.line);
      addText(slide, r[0], 112, y + 14, 180, 24, { fontSize: 22, bold: true, color: C.blue });
      addText(slide, r[1], 365, y + 14, 680, 24, { fontSize: 21, color: C.ink });
    });
    addText(slide, "核心表达：Raw data is owned by the retailer. Media-grade measurement is the xMedia product.", 92, 620, 1030, 30, {
      fontSize: 22,
      bold: true,
      color: C.red,
    });
  }

  {
    const slide = addSlide(presentation, "AI 应成为 Measurement Copilot，而不是创意生成噱头");
    const phases = [
      ["1", "解释指标", "回答为什么 qualified exposure 低\n指出播放、缺货、客流或点位问题"],
      ["2", "发现机会", "识别高流量低售卖点位\n发现 OOS 浪费和点位升级机会"],
      ["3", "生成报告", "自动生成品牌报告、QBR\n销售故事和优化建议"],
    ];
    phases.forEach((p, i) => {
      const x = 75 + i * 390;
      addText(slide, p[0], x, 222, 62, 62, { fontSize: 50, bold: true, color: C.blue });
      addText(slide, p[1], x + 82, 224, 260, 34, { fontSize: 26, bold: true, color: C.black });
      addRule(slide, x + 82, 268, 240, C.line);
      addText(slide, p[2], x + 82, 292, 265, 130, { fontSize: 20, color: C.ink });
    });
    addText(slide, "原则：规则模型负责计算，AI 负责解释、发现和建议；每条结论都要能回溯到数据证据。", 92, 545, 1030, 42, {
      fontSize: 28,
      bold: true,
      color: C.black,
    });
  }

  {
    const slide = addSlide(presentation, "与成熟 RMN 零售商合作：成为物理测量层，而不是替代平台");
    compactCard(
      slide,
      "零售商已有能力",
      ["RMN / ad server", "广告售卖、排期与结算", "CMS 与屏幕播放日志", "品牌客户与媒体库存"],
      70,
      218,
      330,
      275,
      C.blue,
    );
    compactCard(
      slide,
      "xMedia 补齐能力",
      ["门店地图、货架和商品位置", "播放事件的物理有效性验证", "购物路径与停留带来的 attention", "可回溯的 evidence report 与 API"],
      475,
      218,
      330,
      275,
      C.green,
    );
    compactCard(
      slide,
      "合作方式",
      ["零售商授权活动、触点和播放日志", "汉朔叠加物理门店数据", "输出 qualified exposure、lost reason 和 evidence_url", "结果回流 RMN / BI / 数据仓库"],
      880,
      218,
      330,
      275,
      C.gold,
    );
    addText(slide, "一句话：xMedia 让零售商现有 RMN 更可衡量、更可信，也更容易向品牌解释线下价值。", 88, 548, 1060, 56, {
      fontSize: 28,
      bold: true,
      color: C.black,
    });
  }

  {
    const slide = addSlide(presentation, "与 Agency 合作：提供活动证据工作台，而不是假设它们有平台");
    card(slide, "Agency 的现实", "很多 shopper marketing / field marketing agency 没有自己的广告投放平台，而是在操作零售商平台、管理门店执行、做品牌复盘。", 70, 215, 350, 250, C.gold);
    card(slide, "xMedia 给它们什么", "一个轻量 campaign evidence workspace：活动建档、执行验证、attention 估算、门店对比和品牌报告。", 465, 215, 350, 250, C.green);
    card(slide, "典型流程", "Agency 提供品牌、门店、周期和触点计划；零售商授权数据范围；xMedia 输出证据 dashboard 和品牌可读报告。", 860, 215, 350, 250, C.blue);
    addText(slide, "对 Agency 来说，xMedia 的价值不是帮它们投广告，而是帮它们证明活动真的发生、发生在对的位置，并产生可解释的注意力。", 88, 532, 1060, 68, {
      fontSize: 26,
      bold: true,
      color: C.black,
    });
  }

  {
    const slide = addSlide(presentation, "商业化从 Measurement Product 开始，而不是裸数据接口");
    card(slide, "Starter", "Physical Verify\n播放日志接入\n商品在架与货架有效性\n基础 evidence report", 70, 215, 340, 250, C.blue);
    card(slide, "Professional", "Verify + Attention\npass-by、dwell、attention score\nAI summary 与品牌报告", 470, 215, 340, 250, C.green);
    card(slide, "Enterprise", "Measurement Intelligence\nAPI + evidence console\nlocation scoring、benchmark\n深度 RMN 集成", 870, 215, 340, 250, C.gold);
    addText(slide, "建议 PoC：接入零售商播放日志，叠加汉朔物理数据，证明 media-grade measurement 能提升品牌预算信任。", 88, 532, 1060, 66, {
      fontSize: 26,
      bold: true,
      color: C.black,
    });
  }

  await fs.mkdir("/Users/nidan/Documents/xMedia/docs", { recursive: true });
  const pptx = await PresentationFile.exportPptx(presentation);
  await pptx.save(OUT);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
