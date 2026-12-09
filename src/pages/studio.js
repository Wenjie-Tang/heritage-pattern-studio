import {
  esc,
  btn,
  icon,
  tool,
  select,
  opts,
  range,
  swatches,
} from "../view.js";
import { motifs, palettes, layouts, labels, limits } from "../data/catalog.js";
import { products, productSVG } from "../art/products.js";
import { tileNote } from "../engine/pattern.js";
import {
  summary,
  imageURL,
  provenance,
  tileForProduct,
  svgURL,
} from "../services/design.js";
import { heading, link } from "./catalog.js";
export function colorEditor(p) {
  return `<div class="colorEdit">${p.colors.map((c, i) => `<label title="${i === 0 ? "背景色" : "替换色 " + i}"><input type="color" data-color="${i}" value="${c}" aria-label="${i === 0 ? "背景颜色" : "替换色 " + i}"></label>`).join("")}</div>`;
}
export function historyCards(s) {
  return (
    s.history
      .slice(0, 12)
      .map(
        (d, i) =>
          `<button class="historyItem" data-act="history:${i}" title="加载 ${esc(d.name)}"><img src="${imageURL(d)}" alt=""><span>${esc(d.name)}<small>#${d.p.seed}</small></span></button>`,
      )
      .join("") || '<p class="muted">生成后，点击缩略图可恢复对应方案。</p>'
  );
}
export function preview(s) {
  return imageURL(s.d, s.tiles);
}
const paletteOptions = (p) =>
  opts(palettes, p.palette, "name") +
  (p.palette === "custom"
    ? '<option selected value="custom">自定义色板</option>'
    : "");
export function studio(s) {
  const d = s.d,
    p = d.p,
    vae = d.engine === "vae",
    m = motifs[p.motif];
  return `<div class="studioWrap"><div class="workTop"><div><p class="eyebrow"><b></b>DESIGN WORKBENCH</p><h1>纹样设计工作台</h1></div><div class="actions">${tool("撤销", "undo", "undo", !s.undo.length)}${tool("重做", "redo", "redo", !s.redo.length)}${btn("保存方案", "save", "", "save")}${btn("导出", "export", "primary", "down")}</div></div>
 <div class="workspace"><aside class="control panel"><div class="panelHead">${icon("sliders")}生成参数</div><div class="panelBody">${select("生成引擎", 'id="engine"', opts({ rule: "文化规则 · 参数化生成", vae: "本地 AI · 织格 VAE" }, d.engine) + "<option disabled>FLUX / LoRA · 未连接</option>")}${btn(vae ? "运行 AI 推理" : "生成纹样", "generate", "primary", "spark")}${!vae ? `${select("非遗工艺", 'aria-label="非遗工艺"', "<option>壮锦</option>")}${select("纹样母题", 'data-param="motif"', opts(motifs, p.motif, "name"))}${select("构图形式", 'data-param="layout"', opts(layouts, p.layout))}` : '<p class="hint">模型学习自原创合成格网。每次采样解码一组新的几何概率场。</p>'}
 ${select("色彩体系", 'data-param="palette"', paletteOptions(p))}
 ${(vae ? ["repeat"] : ["density", "size"]).map((k) => range(labels[k], 'data-param="' + k + '"', p[k], ...limits[k])).join("")}
 ${vae ? "" : `<details ${s.advanced ? "open" : ""} id="advanced"><summary>更多构图与肌理参数</summary>${["repeat", "symmetry", "stroke", "angle", "complexity", "count", "spacing", "texture", "crop"].map((k) => range(labels[k], 'data-param="' + k + '"', p[k], ...limits[k])).join("")}<label class="check"><input data-param="mirror" type="checkbox" ${p.mirror ? "checked" : ""}>水平镜像</label></details>`}
 <label class="field"><span>随机种子</span><input id="seed" type="number" min="0" max="4294967295" value="${p.seed}"></label><label class="check"><input type="checkbox" id="lockSeed" ${s.lock ? "checked" : ""}>锁定种子</label><div class="controlActions">${btn("随机探索", "random", "", "shuffle")}${btn("批量变体", "batch", "", "layers")}</div>${btn("恢复默认参数", "reset", "quiet", "loop")}</div></aside>
 <section class="canvasPanel"><div class="canvasBar"><span class="mono">${vae ? "VAE / RASTER" : "SVG / VECTOR"}</span><span>${s.tiles === 1 ? "单幅预览" : s.tiles + " × " + s.tiles + " 平铺"}</span>${tool("全屏预览", "full", "expand")}</div><div class="artboard" id="artboard"><img id="canvasArt" class="${vae ? "pixel" : ""}" style="width:${s.zoom}%" src="${preview(s)}" alt="当前设计的实时纹样画布"></div><div class="canvasFoot"><div class="segments">${[1, 3, 5].map((v) => btn(v === 1 ? "单幅" : v + "×" + v, "tiles:" + v, s.tiles === v ? "sel" : "")).join("")}</div><label class="zoom">缩放 <select id="zoom">${opts({ 45: "45%", 72: "72%", 92: "92%", 120: "120%" }, String(s.zoom))}</select></label></div></section>
 <aside class="inspector panel"><div class="panelHead">${icon("layers")}设计属性</div><div class="panelBody"><h4>当前配色</h4>${colorEditor(p)}<p class="hint">点击色块替换颜色，首色为底色。</p><hr><h4>${vae ? "模型与依据" : "母题与依据"}</h4><strong>${vae ? "织格 VAE · 24" : m.name}</strong><p class="hint">${vae ? "8 维潜变量 · 24 × 24 格网 · 本地解码。" : m.note}</p><button class="textLink" data-act="provenance">查看完整设计溯源</button><hr><h4>连续性检查</h4><p class="hint" id="tileNote">${vae ? "模型单元镜像后进行平移重复。" : tileNote(p)}</p><a href="#lab" class="btn wide">${icon("bag")}应用到产品</a></div></aside></div>
 <div class="lowerGrid"><section class="panel"><div class="panelHead">${icon("book")}设计需求 · 关键词映射</div><div class="panelBody"><textarea id="brief" rows="2" placeholder="例如：菱形纹、靛蓝与朱红、四方连续、简约" ${vae ? "disabled" : ""}>${esc(s.brief)}</textarea>${vae ? '<p class="hint">关键词控制适用于参数化引擎。</p>' : btn("应用识别的参数", "parse", "compact")}<p id="parseInfo" class="hint">${esc(s.parseInfo)}</p></div></section><section class="panel"><div class="panelHead">${icon("copy")}生成记录</div><div class="historyStrip">${historyCards(s)}</div></section></div></div>`;
}
export function provenanceView(d) {
  const b = provenance(d);
  return `<p class="eyebrow"><b></b>DESIGN PROVENANCE</p><h2>纹样设计依据</h2><div class="proofPreview"><img src="${imageURL(d)}" alt="所选纹样"><div><h3>${esc(d.name)}</h3><p>${summary(d)}</p>${swatches(d.p.colors)}<p class="mono">SEED / ${d.p.seed}</p></div></div><dl class="facts">${Object.entries(
    b,
  )
    .filter(([k]) => !["参数", "色板", "种子", "配色", "来源"].includes(k))
    .map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`)
    .join(
      "",
    )}${b["来源"] ? `<dt>文献来源</dt><dd>${link(b["来源"].url, b["来源"].title)}</dd>` : ""}</dl><details><summary>完整生成参数</summary><pre>${esc(JSON.stringify(d.p, null, 2))}</pre></details>${btn("下载设计说明卡", "card", "", "down")}`;
}
export function lab(s) {
  const d = s.d,
    v = d.product;
  return `<div class="wrap">${heading("APPLICATION LAB", "文创应用实验室", "将当前织样映射到产品表面，调整印花尺度与位置，导出应用效果图。")}<div class="labLayout"><div class="labCanvas"><div class="canvasBar"><span class="mono">PRODUCT STUDY</span><span>自制矢量模板</span></div><img id="productArt" src="${svgURL(productSVG(v.type, tileForProduct(d), v))}" alt="${products[v.type]}纹样效果图"></div><div class="panel"><div class="panelHead">${icon("bag")}产品设置</div><div class="panelBody">${select("产品类型", 'data-product="type"', opts(products, v.type))}<div class="sourceTile"><img src="${imageURL(d)}" alt="当前纹样"><span>${esc(d.name)}<small>${summary(d)}</small></span></div>${[
    ["scale", "纹样缩放", 0.4, 2.5, 0.1],
    ["repeat", "重复密度", 1, 8, 1],
    ["x", "横向位置", -120, 120, 1],
    ["y", "纵向位置", -120, 120, 1],
    ["angle", "旋转角度", 0, 360, 1],
  ]
    .map(([k, l, a, b, step]) =>
      range(l, 'data-product="' + k + '"', v[k], a, b, Number(step)),
    )
    .join(
      "",
    )}<label class="field inline">产品底色<input type="color" data-product="base" value="${v.base}"></label>${select("导出分辨率", 'id="resolution"', opts({ 1024: "1024 × 1024", 2048: "2048 × 2048" }, String(s.resolution)))}<div class="controlActions">${btn("下载产品效果图", "productDownload", "primary", "down")}${btn("保存应用方案", "save", "", "save")}</div><a class="textLink" href="#studio">返回纹样工作台</a></div></div></div></div>`;
}
export function gallery(s) {
  return `<div class="wrap">${heading("PERSONAL COLLECTION", "我的作品库", "方案保存在当前浏览器。导出参数文件后，可在其他设备重新打开。")}<div class="filters"><div class="tabs">${btn("全部作品", "galleryAll", !s.onlyFav ? "active" : "")}${btn("已收藏", "galleryFav", s.onlyFav ? "active" : "")}</div>${btn("导入设计参数", "import", "", "layers")}</div><div class="libgrid">${
    s.works
      .filter((w) => !s.onlyFav || w.favorite)
      .map(
        (w) =>
          `<article class="libcard"><button data-act="load:${esc(w.id)}" class="libimg"><img src="${w.thumbnail || imageURL(w)}" alt="${esc(w.name)}"></button><div><span class="mono">${esc(w.time.slice(0, 10))}</span><button data-act="fav:${esc(w.id)}" class="fav ${w.favorite ? "on" : ""}" aria-label="收藏作品" aria-pressed="${w.favorite}">${icon("heart")}</button><h3>${esc(w.name)}</h3><p>${summary(w)} · #${w.p.seed}<br>应用模板 · ${products[w.product.type]}</p><div class="actions">${btn("编辑", "load:" + w.id, "compact")}${btn("参数 JSON", "workjson:" + w.id, "compact")}${btn("删除", "delete:" + w.id, "quiet")}</div></div></article>`,
      )
      .join("") ||
    '<div class="empty"><h3>尚无' +
      (s.onlyFav ? "收藏" : "保存的作品") +
      '</h3><p>在工作台保存方案后，可在这里继续编辑。</p><a class="btn" href="#studio">进入工作台</a></div>'
  }</div></div>`;
}
