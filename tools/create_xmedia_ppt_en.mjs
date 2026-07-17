import fs from "node:fs/promises";
import { Presentation, PresentationFile } from "@oai/artifact-tool";

const OUT = "/Users/nidan/Documents/xMedia/docs/xmedia-product-plan-presentation-en.pptx";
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
  addText(slide, title, 56, 74, 1060, 110, { fontSize: 40, bold: true, color: C.black });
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

function card(slide, title, body, x, y, w, h, accent = C.blue, titleSize = 23, bodySize = 18) {
  addBox(slide, x, y, w, h, C.white, C.line);
  slide.shapes.add({
    geometry: "rect",
    position: { left: x, top: y, width: 6, height: h },
    fill: accent,
    line: { style: "solid", fill: accent, width: 0 },
  });
  addText(slide, title, x + 24, y + 22, w - 44, 38, { fontSize: titleSize, bold: true, color: C.black });
  addText(slide, body, x + 24, y + 70, w - 44, h - 88, { fontSize: bodySize, color: C.ink });
}

function compactCard(slide, title, items, x, y, w, h, accent = C.blue) {
  addBox(slide, x, y, w, h, C.white, C.line);
  slide.shapes.add({
    geometry: "rect",
    position: { left: x, top: y, width: w, height: 6 },
    fill: accent,
    line: { style: "solid", fill: accent, width: 0 },
  });
  addText(slide, title, x + 22, y + 24, w - 44, 34, { fontSize: 21, bold: true, color: C.black });
  addBullets(slide, items, x + 22, y + 68, w - 44, h - 80, 16);
}

async function main() {
  const presentation = Presentation.create({ slideSize: { width: W, height: H } });

  {
    const slide = presentation.slides.add();
    slide.background.fill = C.white;
    addText(slide, "xMedia", 56, 56, 360, 68, { fontSize: 56, bold: true, color: C.blue });
    addText(slide, "Turning store data into media-grade measurement", 56, 156, 960, 150, {
      fontSize: 46,
      bold: true,
      color: C.black,
    });
    addText(slide, "Physical Retail Media Verification & Attention Intelligence", 58, 328, 880, 36, {
      fontSize: 24,
      color: C.muted,
    });
    addBox(slide, 56, 440, 1100, 110, C.light, C.light);
    addText(slide, "Positioning", 88, 465, 150, 30, { fontSize: 20, bold: true, color: C.blue });
    addText(
      slide,
      "xMedia does not replace retailer RMNs or CMS platforms. It ingests playback logs and uses maps, shelf reality, and shopper paths to judge valid physical exposure.",
      235,
      459,
      845,
      66,
      { fontSize: 23, color: C.ink },
    );
    addText(slide, "Hanshow xMedia product planning | v0.1", 56, 642, 500, 24, {
      fontSize: 16,
      color: C.muted,
    });
  }

  {
    const slide = addSlide(presentation, "Retailers own playback logs; xMedia proves physical validity");
    card(slide, "Existing players", "Retailer RMNs, ad platforms, and DOOH CMS tools already cover media sales, creative, scheduling, and playback.", 70, 210, 330, 250, C.blue, 22, 17);
    card(slide, "Boundary", "For non-Hanshow screens, playback truth usually comes from the retailer RMN, CMS, ad server, or verifier.", 475, 210, 330, 250, C.gold, 22, 17);
    card(slide, "xMedia opportunity", "Ingest playback logs and use store space, shelf reality, and shopper paths to judge exposure validity.", 880, 210, 330, 250, C.green, 22, 17);
    addText(slide, "Core decision: xMedia is not a Proof of Play system. It is a physical validity measurement layer.", 88, 545, 1030, 48, {
      fontSize: 27,
      bold: true,
      color: C.black,
    });
  }

  {
    const slide = addSlide(presentation, "Hanshow’s data advantage comes from real store space");
    const xs = [70, 455, 840];
    const titles = ["Map-Server", "NexShelf", "BuyBoost"];
    const bodies = [
      "3D store and shelf maps\nESL and product positions\nSpatial coordinates and zones",
      "Shelf structure and dimensions\nPlanned vs. actual display\nOOS, gaps, and gapWeight",
      "Smart-cart trajectory points\nPath, pass-by, and dwell\nRealtime or near-realtime traffic",
    ];
    const colors = [C.blue, C.cyan, C.green];
    xs.forEach((x, i) => {
      addBox(slide, x, 225, 320, 250, C.light, C.line);
      addText(slide, titles[i], x + 24, 250, 250, 34, { fontSize: 28, bold: true, color: colors[i] });
      addText(slide, bodies[i], x + 24, 315, 245, 120, { fontSize: 21, color: C.ink });
    });
    addText(slide, "Together, these data sources show whether the ad, product, and shopper path existed in one valid physical context.", 80, 545, 1080, 50, {
      fontSize: 27,
      bold: true,
      color: C.black,
    });
  }

  {
    const slide = addSlide(presentation, "The product narrows to two questions: was it valid, and was it seen?");
    addBox(slide, 90, 218, 470, 260, C.white, C.line);
    addBox(slide, 720, 218, 470, 260, C.white, C.line);
    addText(slide, "Physical Verify", 125, 250, 300, 42, { fontSize: 34, bold: true, color: C.blue });
    addText(slide, "Was the reported playback event valid in the product, shelf, and shopper-path context?", 125, 315, 360, 100, {
      fontSize: 25,
      bold: true,
      color: C.black,
    });
    addText(slide, "Output: location mapping, on-shelf status, shelf validity, and invalid exposure reasons.", 125, 430, 370, 44, {
      fontSize: 18,
      color: C.muted,
    });
    addText(slide, "Attention", 755, 250, 300, 42, { fontSize: 38, bold: true, color: C.green });
    addText(slide, "During the ad window, was there real shopper pass-by, dwell, and viewable opportunity nearby?", 755, 315, 360, 100, {
      fontSize: 25,
      bold: true,
      color: C.black,
    });
    addText(slide, "Output: Estimated Viewable Visits, dwell, and campaign attention score.", 755, 430, 370, 44, {
      fontSize: 18,
      color: C.muted,
    });
    addText(slide, "The core metric is not plays. It is qualified exposure.", 225, 550, 825, 42, {
      fontSize: 30,
      bold: true,
      color: C.black,
      alignment: "center",
    });
  }

  {
    const slide = addSlide(presentation, "Qualified exposure combines playback logs with physical context");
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
    addText(slide, "xMedia does not compete for playback truth; it adds physical context", 86, 445, 730, 34, { fontSize: 27, bold: true, color: C.black });
    addBullets(slide, ["Playback logs come from RMN / CMS / ad server", "xMedia maps touchpoints, shelf reality, and product availability", "Cart paths and dwell determine attention opportunity", "Invalid exposure needs explainable reasons"], 90, 500, 700, 140, 20);
    metric(slide, "31.3%", "lost exposure explained by physical context", 820, 468, 320, C.red);
  }

  {
    const slide = addSlide(presentation, "Attention estimates real viewable opportunity from smart-cart movement");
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
    addText(slide, "The model does not identify individuals or claim exact view counts. It provides aggregated opportunity estimates based on space, path, and dwell.", 125, 490, 1000, 44, {
      fontSize: 24,
      bold: true,
      color: C.black,
    });
  }

  {
    const slide = addSlide(presentation, "The 3D map should be an evidence view, not another operating system");
    addBox(slide, 80, 215, 650, 350, "#F7F8FA", C.line);
    addText(slide, "Store Evidence View", 112, 238, 300, 32, { fontSize: 24, bold: true, color: C.black });
    addBox(slide, 130, 315, 120, 170, "#263A5F", "#263A5F");
    addBox(slide, 310, 285, 120, 170, "#263A5F", "#263A5F");
    addBox(slide, 490, 255, 120, 170, "#263A5F", "#263A5F");
    addText(slide, "SKU", 170, 390, 60, 24, { fontSize: 18, bold: true, color: C.white, alignment: "center" });
    addText(slide, "AD", 345, 360, 60, 24, { fontSize: 18, bold: true, color: C.white, alignment: "center" });
    addText(slide, "AD", 525, 330, 60, 24, { fontSize: 18, bold: true, color: C.white, alignment: "center" });
    addText(slide, "cart paths + dwell + shelf reality", 170, 505, 430, 26, { fontSize: 18, color: C.muted, alignment: "center" });
    card(slide, "What it proves", "Whether the media point, product shelf, shopper path, and dwell belong to the same valid physical context.", 790, 220, 360, 120, C.blue, 21, 16);
    card(slide, "What it should not become", "A full xPilot operations map or a complex 3D configuration interface.", 790, 365, 360, 120, C.red, 21, 16);
    addText(slide, "Dashboards show conclusions; campaign and store drill-downs use maps to prove them.", 790, 530, 360, 54, {
      fontSize: 23,
      bold: true,
      color: C.black,
    });
  }

  {
    const slide = addSlide(presentation, "The product should be API-first, with an evidence UI");
    const rows = [
      ["Data Access", "Raw data belongs to the retailer; it should not be the main fee"],
      ["Measurement Engine", "Rules, models, metrics, quality checks, and exposure calculation"],
      ["Measurement API", "Standard events for RMN, BI, and data warehouse integration"],
      ["Evidence Console", "Map evidence, report export, rule configuration, explanations"],
      ["Commercial Suite", "Location scoring, rate card support, brand reports, benchmarks"],
    ];
    rows.forEach((r, i) => {
      const y = 205 + i * 76;
      addBox(slide, 90, y, 250, 54, i % 2 === 0 ? C.light : C.white, C.line);
      addBox(slide, 340, y, 760, 54, i % 2 === 0 ? C.light : C.white, C.line);
      addText(slide, r[0], 112, y + 14, 180, 24, { fontSize: 22, bold: true, color: C.blue });
      addText(slide, r[1], 365, y + 14, 680, 24, { fontSize: 21, color: C.ink });
    });
    addText(slide, "Core message: Raw data is owned by the retailer. Media-grade measurement is the xMedia product.", 92, 620, 1030, 30, {
      fontSize: 22,
      bold: true,
      color: C.red,
    });
  }

  {
    const slide = addSlide(presentation, "AI should be a Measurement Copilot, not a creative gimmick");
    const phases = [
      ["1", "Explain metrics", "Answer why qualified exposure was low\nSeparate playback, OOS, traffic, and location issues"],
      ["2", "Find opportunities", "Detect high-traffic unsold locations\nSpot OOS waste and tier upgrade opportunities"],
      ["3", "Generate reports", "Create brand reports and QBRs\nWrite sales narratives and optimization actions"],
    ];
    phases.forEach((p, i) => {
      const x = 75 + i * 390;
      addText(slide, p[0], x, 222, 62, 62, { fontSize: 50, bold: true, color: C.blue });
      addText(slide, p[1], x + 82, 224, 260, 34, { fontSize: 26, bold: true, color: C.black });
      addRule(slide, x + 82, 268, 240, C.line);
      addText(slide, p[2], x + 82, 292, 265, 130, { fontSize: 19, color: C.ink });
    });
    addText(slide, "Principle: rules calculate; AI explains, detects, and recommends. Every conclusion must trace back to evidence.", 92, 545, 1030, 42, {
      fontSize: 28,
      bold: true,
      color: C.black,
    });
  }

  {
    const slide = addSlide(presentation, "For mature retailer RMNs, xMedia is the physical measurement layer");
    compactCard(
      slide,
      "What retailers already own",
      ["RMN / ad server", "Media sales, planning, and billing", "CMS and screen playback logs", "Brand relationships and inventory"],
      70,
      218,
      330,
      275,
      C.blue,
    );
    compactCard(
      slide,
      "What xMedia adds",
      ["Store maps, shelves, and product positions", "Physical validity for reported media events", "Attention from cart paths and dwell", "Evidence reports and measurement APIs"],
      475,
      218,
      330,
      275,
      C.green,
    );
    compactCard(
      slide,
      "How collaboration works",
      ["Retailer authorizes campaign, touchpoint, and playback data", "Hanshow enriches it with physical store data", "xMedia returns qualified exposure, lost reason, and evidence_url", "Results flow back into RMN, BI, or data warehouse"],
      880,
      218,
      330,
      275,
      C.gold,
    );
    addText(slide, "The point: xMedia makes the retailer’s existing RMN more measurable, more defensible, and easier to sell to brands.", 88, 548, 1060, 56, {
      fontSize: 27,
      bold: true,
      color: C.black,
    });
  }

  {
    const slide = addSlide(presentation, "For agencies, xMedia is a campaign evidence workspace");
    card(slide, "Agency reality", "Many shopper marketing and field marketing agencies do not own an ad platform. They operate retailer tools, manage execution, and report results to brands.", 70, 215, 350, 250, C.gold, 22, 17);
    card(slide, "What xMedia gives them", "A lightweight campaign evidence workspace for setup, execution validation, attention estimates, store comparison, and brand-ready reporting.", 465, 215, 350, 250, C.green, 22, 17);
    card(slide, "Typical workflow", "The agency provides brand, store list, period, and touchpoint plan. The retailer authorizes data scope. xMedia delivers dashboard evidence and a brand report.", 860, 215, 350, 250, C.blue, 22, 17);
    addText(slide, "For agencies, xMedia does not help them buy media. It helps them prove that in-store campaigns happened, happened in the right places, and created explainable attention.", 88, 532, 1060, 72, {
      fontSize: 25,
      bold: true,
      color: C.black,
    });
  }

  {
    const slide = addSlide(presentation, "Commercialize the measurement product, not raw data");
    card(slide, "Starter", "Physical Verify\nPlayback log ingestion\nOn-shelf and shelf-valid checks\nBasic evidence report", 70, 215, 340, 250, C.blue, 24, 18);
    card(slide, "Professional", "Verify + Attention\nPass-by, dwell, attention score\nAI summary and brand report", 470, 215, 340, 250, C.green, 24, 18);
    card(slide, "Enterprise", "Measurement Intelligence\nAPI + evidence console\nLocation scoring, benchmark\nDeep RMN integration", 870, 215, 340, 250, C.gold, 24, 18);
    addText(slide, "Recommended PoC: ingest retailer playback logs, enrich them with Hanshow physical data, and prove that media-grade measurement increases brand trust.", 88, 532, 1060, 66, {
      fontSize: 25,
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
