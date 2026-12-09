import {
  defaults,
  normalize,
  recipe,
  motifs,
  layouts,
  palettes,
  parseBrief,
} from "./data/catalog.js";
import { patternSVG, tileNote } from "./engine/pattern.js";
import { products, productSVG } from "./art/products.js";
import {
  design,
  loadDesigns,
  readLocal,
  writeLocal,
  freshSeed,
  imageURL,
  tileForProduct,
  svgURL,
  png,
  downloadText,
  summary,
  provenance,
  thumbnail,
} from "./services/design.js";
import {
  home,
  library,
  libResults,
  detail,
  research,
} from "./pages/catalog.js";
import { studio, lab, gallery, provenanceView } from "./pages/studio.js";
import { btn, icon, esc, opts, select } from "./view.js";
const $ = (s) => document.querySelector(s);
const blank = () => design({ name: "榴红叠菱", p: defaults });
let initial = blank();
try {
  initial = design(readLocal("draft", initial));
} catch {}
const s = {
  d: initial,
  history: loadDesigns("history"),
  works: loadDesigns("works"),
  favs: readLocal("motifs", []),
  group: "全部",
  query: "",
  hero: 0,
  tiles: 1,
  zoom: 72,
  resolution: 1024,
  advanced: false,
  lock: false,
  undo: [],
  redo: [],
  brief: "",
  parseInfo: "",
  onlyFav: false,
};
if (!Array.isArray(s.favs)) s.favs = [];
const routes = {
  home: "首页",
  library: "纹样图鉴",
  studio: "设计工作台",
  lab: "文创实验室",
  gallery: "作品库",
  research: "研究手记",
};
const route = () => location.hash.slice(1).split("?")[0] || "home";
function header() {
  const r = route();
  return `<div class="mast"><a class="brand" href="#home"><img src="./icon.svg" alt=""><strong>纹生</strong><i></i><span>WENSHENG<small>PATTERN STUDIO</small></span></a><button class="mobileMenu tool" aria-label="打开导航菜单" aria-expanded="false" data-act="menu">${icon("menu")}</button><nav aria-label="主导航">${Object.entries(
    routes,
  )
    .map(
      ([k, v]) =>
        `<a href="#${k}" ${r === k ? 'aria-current="page"' : ""}>${v}</a>`,
    )
    .join(
      "",
    )}</nav><a class="mastBtn" href="#studio">${icon("loom")} 工作台</a></div>`;
}
function render(scroll = false) {
  $("#header").innerHTML = header();
  const r = route();
  const pages = {
    home: () => home(s.hero),
    library: () => library(s.favs, s.group, s.query),
    studio: () => studio(s),
    lab: () => lab(s),
    gallery: () => gallery(s),
    research,
  };
  $("#main").innerHTML = Object.hasOwn(pages, r)
    ? pages[r]()
    : '<section class="wrap empty"><h1>页面未找到</h1><a class="btn" href="#home">返回首页</a></section>';
  $("#footer").innerHTML =
    '<div><b>纹生 <small>WENSHENG</small></b><span>非商业课程研究 · 广西壮锦形式研究</span><a href="#research">关于项目与资料来源</a></div>';
  document.title = (routes[r] || "未找到") + " · 纹生 WENSHENG";
  if (scroll) window.scrollTo(0, 0);
}
function go(r) {
  closeDialog();
  if (route() === r) render();
  else location.hash = r;
}
let timer;
function toast(message) {
  const t = $("#status");
  t.textContent = message;
  t.classList.add("show");
  clearTimeout(timer);
  timer = setTimeout(() => t.classList.remove("show"), 3000);
}
function persist(k, v) {
  try {
    writeLocal(k, v);
    return true;
  } catch {
    toast("本机存储空间或权限不足，请导出 JSON 留存。");
    return false;
  }
}
function draft() {
  persist("draft", s.d);
}
function record() {
  s.undo.push(structuredClone(s.d));
  if (s.undo.length > 60) s.undo.shift();
  s.redo = [];
}
function setDesign(d) {
  record();
  s.d = design(d);
  draft();
}
function addHistory(d) {
  s.history.unshift({
    ...structuredClone(d),
    time: new Date().toISOString(),
    id: crypto.randomUUID(),
    favorite: false,
  });
  s.history = s.history.slice(0, 24);
  persist("history", s.history);
}
function modal(html) {
  const dlg = $("#modal");
  $("#dialogBody").innerHTML =
    '<button class="close tool" aria-label="关闭对话框" data-act="close">' +
    icon("close") +
    "</button>" +
    html;
  if (!dlg.open) dlg.showModal();
  dlg.scrollTop = 0;
}
function closeDialog() {
  const dlg = $("#modal");
  if (dlg.open) dlg.close();
  $("#dialogBody").replaceChildren();
  if (document.fullscreenElement === dlg)
    document.exitFullscreen().catch(() => {});
}
function markRender() {
  draft();
  render();
}
function updatePreview() {
  if ($("#canvasArt")) $("#canvasArt").src = imageURL(s.d, s.tiles);
  if ($("#tileNote") && s.d.engine === "rule")
    $("#tileNote").textContent = tileNote(s.d.p);
  if ($("#productArt"))
    $("#productArt").src = svgURL(
      productSVG(s.d.product.type, tileForProduct(s.d), s.d.product),
    );
}
function exportPanel() {
  modal(
    `<p class="eyebrow"><b></b>EXPORT</p><h2>导出设计成果</h2><p>${esc(s.d.name)} · ${summary(s.d)}</p>${select("PNG 分辨率", 'id="resolution"', opts({ 1024: "1024 × 1024", 2048: "2048 × 2048" }, String(s.resolution)))}<div class="exportChoices">${btn("下载 PNG", "png", "primary", "down")}${s.d.engine === "rule" ? btn("下载矢量 SVG", "svg", "", "down") : ""}${btn("下载参数 JSON", "json", "", "down")}${btn("下载设计说明卡", "card", "", "book")}</div>`,
  );
}
function jsonDownload(d) {
  downloadText(
    JSON.stringify({ ...design(d), provenance: provenance(d) }, null, 2),
    d.name + ".json",
    "application/json",
  );
}
function card(d) {
  const table = Object.entries(provenance(d))
    .filter(([k]) => !["参数", "来源"].includes(k))
    .map(
      ([k, v]) =>
        "<dt>" +
        esc(k) +
        "</dt><dd>" +
        esc(Array.isArray(v) ? v.join(" · ") : v) +
        "</dd>",
    )
    .join("");
  const b = provenance(d),
    src = b["来源"];
  downloadText(
    `<!doctype html><html lang="zh-CN"><meta charset="UTF-8"><title>${esc(d.name)} · 设计说明卡</title><style>body{max-width:760px;margin:40px auto;padding:32px;font:16px/1.65 system-ui;color:#282820;background:#f6f2e8}img{width:250px;max-width:100%}dt{font-weight:bold;color:#94382f}dd{margin:0 0 12px}a{color:#344f46}</style><h1>${esc(d.name)}</h1><p>纹生 WENSHENG · 设计说明卡</p><img alt="设计纹样" src="${imageURL(d)}"><dl>${table}</dl>${src ? '<a href="' + src.url + '">' + src.title + "</a>" : ""}<h3>复现参数</h3><pre>${esc(JSON.stringify(d.p, null, 2))}</pre></html>`,
    d.name + "-设计说明卡.html",
    "text/html;charset=utf-8",
  );
}
async function act(action) {
  const [a, k] = action.split(":");
  const d = s.d,
    p = d.p;
  switch (a) {
    case "menu": {
      const n = $("nav"),
        b = $(".mobileMenu");
      n.classList.toggle("open");
      b.setAttribute("aria-expanded", String(n.classList.contains("open")));
      break;
    }
    case "close":
      closeDialog();
      break;
    case "heroNext":
      s.hero = (s.hero + 1) % 3;
      render();
      break;
    case "recipe":
      setDesign(recipe(+k));
      go("studio");
      break;
    case "group":
      s.group = k;
      render();
      break;
    case "detail":
      modal(detail(k));
      break;
    case "favmotif":
      s.favs = s.favs.includes(k)
        ? s.favs.filter((i) => i !== k)
        : [...s.favs, k];
      persist("motifs", s.favs);
      render();
      break;
    case "use":
      setDesign({
        ...d,
        engine: "rule",
        name: motifs[k].name,
        p: { ...p, motif: k },
      });
      go("studio");
      break;
    case "generate":
      record();
      if (!s.lock) p.seed = freshSeed();
      d.name =
        d.engine === "vae"
          ? "织格采样 " + p.seed
          : motifs[p.motif].name + " " + p.seed;
      addHistory(d);
      markRender();
      toast(d.engine === "vae" ? "本地 VAE 推理完成" : "新纹样已生成");
      break;
    case "random": {
      const pick = (o) =>
        Object.keys(o)[Math.floor(Math.random() * Object.keys(o).length)];
      record();
      const pal = pick(palettes);
      d.p = normalize({
        ...p,
        motif: pick(motifs),
        palette: pal,
        colors: palettes[pal].c,
        layout: pick(layouts),
        complexity: 1 + Math.floor(Math.random() * 5),
        seed: s.lock ? p.seed : freshSeed(),
        repeat: 1 + Math.floor(Math.random() * 4),
      });
      d.name = "探索织样 " + d.p.seed;
      addHistory(d);
      markRender();
      break;
    }
    case "batch": {
      record();
      const variants = Array.from({ length: 4 }, (_, i) => {
        const v = structuredClone(d);
        v.p.seed = s.lock ? p.seed : freshSeed();
        v.p.repeat = 1 + i;
        if (d.engine === "rule") v.p.complexity = Math.min(5, i + 2);
        v.name = "织样变体 " + (i + 1);
        return v;
      });
      for (const v of variants.slice().reverse()) addHistory(v);
      s.d = variants[0];
      markRender();
      modal(
        '<p class="eyebrow"><b></b>VARIATION STUDY</p><h2>四组生成变体</h2><div class="variantGrid">' +
          variants
            .map(
              (v, i) =>
                `<button data-act="history:${i}"><img src="${imageURL(v)}" alt="${v.name}"><strong>${v.name}</strong><small>SEED / ${v.p.seed}</small></button>`,
            )
            .join("") +
          "</div>",
      );
      break;
    }
    case "history":
      setDesign(s.history[+k]);
      closeDialog();
      render();
      break;
    case "reset":
      setDesign(blank());
      s.tiles = 1;
      s.zoom = 72;
      render();
      break;
    case "undo":
    case "redo": {
      const from = s[a],
        to = s[a === "undo" ? "redo" : "undo"];
      if (from.length) {
        to.push(structuredClone(d));
        s.d = from.pop();
        markRender();
      }
      break;
    }
    case "tiles":
      s.tiles = Number(k);
      render();
      break;
    case "full":
      modal(
        '<h2>纹样大图预览</h2><img class="fullArt" src="' +
          imageURL(d, s.tiles) +
          '" alt="全屏纹样预览">',
      );
      $("#modal").classList.add("fullModal");
      break;
    case "provenance":
      modal(provenanceView(d));
      break;
    case "export":
      exportPanel();
      break;
    case "json":
      jsonDownload(d);
      break;
    case "card":
      card(d);
      break;
    case "png":
      await png(imageURL(d), d.name, s.resolution);
      toast("纹样 PNG 已生成");
      break;
    case "svg":
      if (d.engine === "rule")
        downloadText(patternSVG(p), d.name + ".svg", "image/svg+xml");
      break;
    case "productDownload":
      await png(
        svgURL(productSVG(d.product.type, tileForProduct(d), d.product)),
        d.name + "-" + products[d.product.type],
        s.resolution,
      );
      toast("产品效果图已生成");
      break;
    case "parse": {
      const t = parseBrief(s.brief);
      s.parseInfo = t.matched.length
        ? "已映射「" +
          t.matched.join("、") +
          "」。其余描述可手动调整或在产品页设置。"
        : "未识别到支持的关键词，请手动选择母题、配色与构图。";
      if (t.matched.length) {
        record();
        d.p = normalize({ ...p, ...t.patch });
        draft();
      }
      render();
      break;
    }
    case "save":
      modal(
        `<h2>保存当前方案</h2><label class="field"><span>作品名称</span><input id="workName" maxlength="60" value="${esc(d.name)}"></label><p class="hint">纹样、种子、色板和当前产品设置将保存在此浏览器。</p>${btn("确认保存", "confirmSave", "primary", "save")}`,
      );
      break;
    case "confirmSave": {
      d.name = $("#workName").value.trim() || "未命名织样";
      const w = {
        ...structuredClone(d),
        id: crypto.randomUUID(),
        favorite: false,
        time: new Date().toISOString(),
      };
      const saved = { ...w, thumbnail: await thumbnail(w) };
      const next = [saved, ...s.works];
      if (!persist("works", next)) break;
      s.works = next;
      draft();
      closeDialog();
      render();
      toast("方案已保存到作品库");
      break;
    }
    case "load": {
      const w = s.works.find((v) => v.id === k);
      if (w) {
        setDesign(w);
        go("studio");
      }
      break;
    }
    case "fav": {
      const w = s.works.find((v) => v.id === k);
      if (w) w.favorite = !w.favorite;
      persist("works", s.works);
      render();
      break;
    }
    case "workjson":
      jsonDownload(s.works.find((v) => v.id === k));
      break;
    case "galleryAll":
    case "galleryFav":
      s.onlyFav = a === "galleryFav";
      render();
      break;
    case "delete":
      modal(
        "<h2>删除这份本地作品？</h2><p>请先导出需要保留的设计参数。</p>" +
          btn("确认删除", "confirmDelete:" + k, "primary") +
          btn("取消", "close"),
      );
      break;
    case "confirmDelete":
      s.works = s.works.filter((v) => v.id !== k);
      persist("works", s.works);
      closeDialog();
      render();
      break;
    case "import":
      $("#importFile").click();
      break;
  }
}
document.addEventListener("click", (e) => {
  if (/** @type {HTMLElement} */ (e.target).closest?.(".skip")) {
    e.preventDefault();
    $("#main").focus();
    return;
  }
  const el = /** @type {HTMLElement} */ (e.target).closest("[data-act]");
  if (el) act(el.getAttribute("data-act")).catch((err) => toast(err.message));
});
let dragging = null;
document.addEventListener("input", (e) => {
  const el = /** @type {HTMLInputElement} */ (e.target);
  if (el.id === "catalogSearch") {
    s.query = el.value;
    $("#libraryGrid").innerHTML = libResults(s.favs, s.group, s.query);
    return;
  }
  if (el.id === "brief") {
    s.brief = el.value;
    return;
  }
  if (el.type !== "range" && el.type !== "color") return;
  const k = el.dataset.param,
    h = el.dataset.product,
    c = el.dataset.color;
  if (!k && !h && c === undefined) return;
  if (dragging !== el) {
    record();
    dragging = el;
  }
  if (k) s.d.p[k] = Number(el.value);
  if (h) s.d.product[h] = el.type === "color" ? el.value : Number(el.value);
  if (c !== undefined) {
    s.d.p.colors[+c] = el.value;
    s.d.p.palette = "custom";
  }
  const o = el.closest("label")?.querySelector("output");
  if (o) o.textContent = el.value;
  updatePreview();
});
document.addEventListener("change", async (e) => {
  const el = /** @type {HTMLInputElement} */ (e.target),
    k = el.dataset.param,
    h = el.dataset.product;
  try {
    if (el.id === "importFile") {
      const f = el.files?.[0];
      if (!f) return;
      if (f.size > 128000 || !f.name.toLowerCase().endsWith(".json"))
        throw Error("请选择 128 KB 以内的设计 JSON 文件");
      const v = design(JSON.parse(await f.text()));
      setDesign(v);
      go("studio");
      toast("设计参数已载入");
      return;
    }
    if (el.id === "lockSeed") {
      s.lock = el.checked;
      return;
    }
    if (el.id === "resolution") {
      s.resolution = Number(el.value);
      return;
    }
    if (el.id === "zoom") {
      s.zoom = Number(el.value);
      $("#canvasArt").style.width = s.zoom + "%";
      return;
    }
    if (
      k ||
      h ||
      el.dataset.color !== undefined ||
      el.id === "seed" ||
      el.id === "engine"
    ) {
      if (dragging !== el) record();
      dragging = null;
      if (k === "palette") {
        s.d.p.colors = palettes[el.value].c.slice();
        s.d.p.palette = el.value;
      } else if (k)
        s.d.p[k] =
          el.type === "checkbox"
            ? el.checked
            : el.type === "range"
              ? Number(el.value)
              : el.value;
      if (h)
        s.d.product[h] = ["type", "base"].includes(h)
          ? el.value
          : Number(el.value);
      if (el.id === "engine") {
        s.d.engine = el.value;
        s.d.name = el.value === "vae" ? "织格 AI 采样" : "壮锦织样";
      }
      if (el.id === "seed") {
        s.d.p = normalize({ ...s.d.p, seed: Number(el.value) });
        s.lock = true;
      }
      const adv = $("#advanced");
      if (adv) s.advanced = adv.open;
      const identity = el.id;
      const attr = k
        ? '[data-param="' + k + '"]'
        : h
          ? '[data-product="' + h + '"]'
          : identity
            ? "#" + identity
            : '[data-color="' + el.dataset.color + '"]';
      markRender();
      $(attr)?.focus({ preventScroll: true });
    }
  } catch (err) {
    toast("操作未完成：" + err.message);
  } finally {
    if (el.id === "importFile") el.value = "";
  }
});
$("#modal").addEventListener("close", () => {
  if (!$("#modal").open) {
    $("#modal").classList.remove("fullModal");
    $("#dialogBody").replaceChildren();
  }
});
$("#modal").addEventListener("click", (e) => {
  if (e.target === $("#modal")) closeDialog();
});
window.addEventListener("hashchange", () => {
  closeDialog();
  render(true);
});
render();
