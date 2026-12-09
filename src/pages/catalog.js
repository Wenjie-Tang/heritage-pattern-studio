import {
  recipe,
  motifs,
  palettes,
  sources,
  normalize,
} from "../data/catalog.js";
import { btn, icon, plate, paperCard, esc, swatches } from "../view.js";
export const link = (url, label) =>
  `<a href="${url}" target="_blank" rel="noreferrer">${label}</a>`;
export function heading(k, h, t) {
  return `<div class="pageTitle"><p class="eyebrow"><b></b>${k}</p><h1>${h}</h1><p>${t}</p></div>`;
}
export function home(i) {
  const picked = recipe([0, 1, 2][i % 3]),
    key = picked.p;
  return `<div class="homeWrap"><section class="hero"><div class="heroText"><p class="eyebrow"><b></b> HERITAGE PATTERN STUDIO</p><h1>纹由古生<span class="red">，</span><br>锦向新织<span class="red">。</span></h1><div class="rule"></div><p class="intro">以数字智能重构传统纹样，以当代设计延续文化生命。</p><p class="subintro">从广西壮锦的经纬之间出发，探索母题、色彩与连续构图，织就属于你的设计作品。</p><div class="actions"><a class="btn primary" href="#studio">${icon("loom")}进入设计工作台</a><a class="btn" href="#library">${icon("book")}浏览纹样图鉴</a></div></div><div class="specimen"><div class="plateTop"><i></i>织样标本 <span>/ TEXTILE STUDY</span></div><div class="cloth backCloth" style="background-image:url(&quot;${plate(normalize({ ...recipe(1).p, repeat: 3 }))}&quot;)"></div><div class="cloth foreCloth" style="background-image:url(&quot;${plate({ ...key, repeat: 2 })}&quot;)"></div><div class="plateTag"><span>WS—${String(i + 1).padStart(3, "0")}</span><strong>${picked.name}</strong></div><button class="swap" data-act="heroNext" aria-label="切换织样标本" title="切换织样标本">${icon("shuffle")}</button></div></section><div class="stripInfo"><span>${icon("pin")} 广西 · 壮族织锦技艺</span><span>国家级非物质文化遗产 <i>/</i> Ⅷ-20</span><span>参数化设计 <i>×</i> 本地 AI 实验</span></div>
 <section class="selection"><div class="secthead"><div><p class="eyebrow"><b></b>STUDIO SELECTION</p><h2>织样选集</h2></div><a class="textLink" href="#library">查看纹样图鉴</a></div><div class="paperGrid">${[0, 1, 2, 3].map(paperCard).join("")}</div></section>
 <section class="methodIntro"><div><p class="eyebrow"><b></b>FROM LOOM TO SCREEN</p><h2>从织造知识到当代应用</h2></div><div><p>壮族织锦把色纬与经线组织成有节奏的纹面。纹生把文献中的题材与构图线索整理成可编辑单元，让每一次调整保留来源与生成记录。</p><p>查阅图鉴，选择母题与色板，在画布检验连续关系，再将织样套印到产品。浏览器负责实时生成和导出。</p><a href="#research" class="textLink">阅读研究与文化尊重声明</a></div></section></div>`;
}
const galleryColors = [
  "vermilion",
  "indigo",
  "black",
  "earth",
  "traditional",
  "soft",
];
export function libCard(k, i, favs) {
  const m = motifs[k],
    p = normalize({
      motif: k,
      palette: galleryColors[i],
      seed: 114 + i,
      repeat: 1,
    });
  return `<article class="libcard"><button data-act="detail:${k}" class="libimg"><img src="${plate(p)}" alt="${m.name}的原创设计示意"></button><div><span class="mono">${m.code} / ${m.group}</span><button class="fav ${favs.includes(k) ? "on" : ""}" aria-label="收藏${m.name}" aria-pressed="${favs.includes(k)}" data-act="favmotif:${k}">${icon("heart")}</button><h3>${m.name}</h3><p>${m.desc}</p><button class="textLink" data-act="detail:${k}">查看条目</button></div></article>`;
}
export function library(favs, group, query) {
  return `<div class="wrap">${heading("MOTIF ARCHIVE", "纹样图鉴", "围绕壮锦的织造规律，阅读母题、辨认形式，并以原创矢量示意开始设计。")}<div class="filters"><div class="tabs">${["全部", "几何", "植物", "动物", "已收藏"].map((k) => btn(k, "group:" + k, group === k ? "active" : "")).join("")}</div><label class="search">${icon("search")}<input id="catalogSearch" value="${esc(query)}" placeholder="搜索母题、题材或应用" aria-label="搜索纹样"></label></div><section id="libraryGrid" class="libgrid">${libResults(favs, group, query)}</section></div>`;
}
export function libResults(favs, group, query) {
  return (
    Object.entries(motifs)
      .map(([k, m], i) =>
        (group === "全部" ||
          group === m.group ||
          (group === "已收藏" && favs.includes(k))) &&
        [m.name, m.alias, m.desc, m.use].join(" ").includes(query.trim())
          ? libCard(k, i, favs)
          : "",
      )
      .join("") || '<p class="empty">暂无匹配条目。可以更换关键词或分类。</p>'
  );
}
export function detail(k) {
  const m = motifs[k],
    s = sources[m.source];
  return `<div class="detailGrid"><img src="${plate(normalize({ motif: k, repeat: 1 }))}" alt="原创设计示意"><div><p class="eyebrow">${m.code} / 壮锦形式研究</p><h2>${m.name}</h2><p>${m.desc}</p><h4>文化资料与设计边界</h4><p>${m.note}</p><h4>适用部位</h4><p>${m.use}</p><small>图为项目自绘的矢量设计示意，按项目 MIT 许可发布。</small><p>${link(s.url, s.title)}</p>${btn("使用该纹样创作", "use:" + k, "primary", "loom")}</div></div>`;
}
export function research() {
  return `<div class="wrap research">${heading("RESEARCH & COLOPHON", "研究与项目说明", "专题设计二 · 中国非物质文化遗产的数智化传承与创新设计")}<div class="article"><aside>研究档案<br><small>WENSHENG / FIELD NOTES</small></aside><div><h2>织造知识如何进入设计工具？</h2><p>壮族织锦技艺于 2006 年列入第一批国家级非物质文化遗产名录，项目编号 Ⅷ-20。传统织造的知识来自织者的操作、材料与使用情境。数字工具在这里承担记录形式关系、比较方案和辅助表达的工作。</p><p>${link(sources.register.url, sources.register.title)}　${link(sources.textile.url, sources.textile.title)}</p><h2>从母题到连续纹面</h2><p>格网约束折线与色块。平移、镜像与旋转将单元组织成连续画面，确定性种子记录局部变化。设计者可以比较不同尺度，并在真实产品轮廓中检查疏密关系。色板是现代屏幕配色，实物染织需要另行校色。</p><div class="flow"><b>文献与母题</b><span>→</span><b>格网与色彩</b><span>→</span><b>连续纹面</b><span>→</span><b>产品与导出</b></div><h2>浏览器中的两条生成路径</h2><p>静态页面直接运行 SVG 规则引擎，或从八维潜变量运行本地 VAE 解码器。VAE 在原创合成单元上训练，输出 24 × 24 亮纱概率，再由 Canvas 着色。两条路径均可保存、套印与下载。</p><figure class="diagram"><img src="./docs/10-system-architecture.svg" alt="双引擎系统架构：规则与 VAE 输入，经浏览器生成后进入产品合成、导出与本地存储" loading="lazy"><figcaption>纹生 · 实际系统架构</figcaption></figure><h2>上游、实现与局限</h2><p>原项目记录了 FLUX / LoRA、ComfyUI 与 Flask 的实验。纹生独立实现矢量生成、微型 VAE、双引擎界面、生成溯源、模板和导出。FLUX/LoRA 服务目前未连接。设计推演没有经过传承人评审，实物打样、田野访谈与色材校准是后续研究方向。</p><h2>文化尊重与资料来源</h2><p>本项目用于非商业课程研究。图鉴分别说明资料记载与设计者的重组。不同地方、织者与用途的差异，须结合具体物件和口述材料解释。</p><div class="docLinks"><a href="https://github.com/Wenjie-Tang/heritage-pattern-studio" target="_blank" rel="noreferrer">完整源代码</a>${[
    ["DATA_SOURCES.md", "文化与数据来源"],
    ["UPSTREAM.md", "上游项目核查"],
    ["MODEL_INFO.md", "模型说明"],
    ["NOTICE.md", "第三方署名"],
    ["CONTRIBUTIONS.md", "本次新增贡献"],
    ["LICENSE", "项目许可"],
  ]
    .map(([f, l]) => link("./docs/" + f, l))
    .join("")}</div></div></div></div>`;
}
