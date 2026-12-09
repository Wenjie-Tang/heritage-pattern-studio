export const sources = {
  register: {
    title: "中国非物质文化遗产网 · 壮族织锦技艺",
    url: "https://www.ihchina.cn/project_details/14288.html",
  },
  textile: {
    title: "中国民族文化资源库 · 壮锦",
    url: "https://www.minwang.com.cn/mzwhzyk/663688/685875/685878/631671/index.html",
  },
};
export const motifs = {
  diamond: {
    name: "嵌套菱格",
    alias: "菱形纹",
    group: "几何",
    code: "DIA",
    desc: "沿经纬方向逐阶收放，以轮廓套叠建立中心与边界。",
    source: "register",
    note: "以织造格网为形式参照。此处的菱格层数与配色由设计者设定。",
    use: "织物满地、包面",
  },
  meander: {
    name: "折线回纹",
    alias: "回纹",
    group: "几何",
    code: "MEA",
    desc: "直角折线向内回转，在窄幅中组织连续的节奏。",
    source: "register",
    note: "名录提及广西罗泊湾汉墓出土的回纹锦残片。本条示意采用独立绘制的折线。",
    use: "衣缘、包装边带",
  },
  cross: {
    name: "交织十字",
    alias: "十字纹",
    group: "几何",
    code: "CRS",
    desc: "两条正交轴交会，沿轴复制短阶，形成向四方展开的单元。",
    source: "register",
    note: "经纬交错是设计参照。十字的比例为本项目的现代几何推演。",
    use: "抱枕、笔记本",
  },
  flower: {
    name: "叠瓣花纹",
    alias: "花卉纹",
    group: "植物",
    code: "FLR",
    desc: "以点为心，阶梯形花瓣沿轴旋转，外缘用相邻色组织。",
    source: "textile",
    note: "资料列举菊花纹等植物题材，本示意将花瓣归纳为几何单元。",
    use: "丝巾、服饰面料",
  },
  butterfly: {
    name: "对翅蝶纹",
    alias: "蝴蝶纹",
    group: "动物",
    code: "BTF",
    desc: "成对的翅面围绕纵向中轴展开，内部色块依次缩小。",
    source: "textile",
    note: "“蝴蝶朝花”提供题材参照。对翅轮廓为原创，具体寓意需结合实物语境。",
    use: "包面、手机壳",
  },
  bird: {
    name: "阶羽鸟纹",
    alias: "鸟纹",
    group: "动物",
    code: "BRD",
    desc: "用斜向阶梯表示羽、喙与尾，由平移或镜像构成成对图形。",
    source: "textile",
    note: "本项目原创的鸟形衍生单元。资料仅用于工艺背景，不对物种或传统寓意作认定。",
    use: "围巾、面料",
  },
};
export const layouts = {
  all: "四方连续",
  strip: "二方连续",
  center: "中心对称",
  mirror: "镜像对称",
  radial: "放射构图",
  border: "边饰构图",
};
export const layoutNotes = {
  all: "以正方形为基本周期，沿横纵两个方向平移。",
  strip: "主纹沿横向重复，横带之间保留间色边线。",
  center: "母题绕画面中心旋转半周成对布置。",
  mirror: "以竖直中轴反射原单元，组合成对称方格。",
  radial: "单元以等角度围绕中心排布，形成独幅团花。",
  border: "沿方形四边铺设连续边带，中央保留主纹。",
};
export const palettes = {
  vermilion: {
    name: "朱砂织锦",
    c: ["#941f28", "#e89c54", "#eddbac", "#302e42", "#638a80"],
  },
  indigo: {
    name: "靛蓝与朱红",
    c: ["#243b52", "#cc5546", "#e9d9ab", "#719799", "#c29b5e"],
  },
  black: {
    name: "黑底彩纹",
    c: ["#262627", "#c75252", "#dfbd71", "#83a59d", "#efdbb4"],
  },
  soft: {
    name: "现代低饱和",
    c: ["#e5ded3", "#987e85", "#6e8992", "#b8a77d", "#565f65"],
  },
  earth: {
    name: "山野大地",
    c: ["#454b36", "#c88756", "#dacb9a", "#779382", "#945847"],
  },
  traditional: {
    name: "传统高对比",
    c: ["#182f39", "#cc4740", "#e1b558", "#f1dfb2", "#468e82"],
  },
};
export const recipes = [
  ["榴红叠菱", "diamond", "vermilion", "all", 2681],
  ["靛地回环", "meander", "indigo", "strip", 7215],
  ["山野花信", "flower", "earth", "all", 3817],
  ["夜织十字", "cross", "black", "mirror", 4520],
  ["双蝶成行", "butterfly", "traditional", "all", 6293],
  ["山鸟对语", "bird", "soft", "mirror", 7302],
  ["金线回廊", "meander", "earth", "border", 4403],
  ["花心向晚", "flower", "vermilion", "radial", 1134],
  ["朱蓝小菱", "diamond", "indigo", "center", 2251],
  ["春蝶花带", "butterfly", "soft", "strip", 6021],
  ["青羽边章", "bird", "traditional", "border", 8612],
  ["墨地星格", "cross", "black", "all", 5049],
];
export const defaults = {
  motif: "diamond",
  layout: "all",
  palette: "vermilion",
  colors: palettes.vermilion.c.slice(),
  seed: 2681,
  density: 3,
  size: 86,
  symmetry: 4,
  repeat: 2,
  stroke: 2,
  angle: 0,
  complexity: 4,
  count: 5,
  spacing: 6,
  texture: 32,
  mirror: false,
  crop: 100,
};
export const limits = {
  seed: [0, 4294967295],
  density: [1, 5],
  size: [35, 115],
  symmetry: [1, 8],
  repeat: [1, 5],
  stroke: [1, 6],
  angle: [0, 360],
  complexity: [1, 5],
  count: [2, 5],
  spacing: [0, 35],
  texture: [0, 95],
  crop: [40, 100],
};
export const labels = {
  density: "纹样密度",
  size: "图形大小",
  symmetry: "对称阶数",
  repeat: "重复次数",
  stroke: "线条粗细",
  angle: "旋转角度",
  complexity: "构图复杂度",
  count: "色彩数量",
  spacing: "纹样间距",
  texture: "肌理强度",
  crop: "裁切范围",
};
export function normalize(raw = {}) {
  const p = { ...defaults, colors: defaults.colors.slice() };
  for (const [key, dict] of Object.entries({
    motif: motifs,
    layout: layouts,
    palette: palettes,
  }))
    if (Object.hasOwn(dict, raw[key])) p[key] = raw[key];
  if (raw.palette === "custom") p.palette = "custom";
  const cols = Array.isArray(raw.colors)
    ? raw.colors
    : palettes[p.palette]?.c || defaults.colors;
  p.colors = p.colors.map((c, i) =>
    typeof cols[i] === "string" && /^#[a-f0-9]{6}$/i.test(cols[i])
      ? cols[i]
      : c,
  );
  for (const [key, [min, max]] of Object.entries(limits)) {
    const v = raw[key];
    if (typeof v === "number" && Number.isFinite(v))
      p[key] = Math.max(min, Math.min(max, Math.round(v)));
  }
  p.mirror = raw.mirror === true;
  return p;
}
export function recipe(i) {
  const [name, motif, palette, layout, seed] = recipes[i];
  return {
    name,
    p: normalize({
      motif,
      palette,
      layout,
      seed,
      repeat: 2,
      complexity: 3 + (i % 3),
    }),
  };
}
export function basis(p) {
  const m = motifs[p.motif];
  return {
    生成方式: "浏览器参数化生成",
    母题: m.name,
    工艺: "壮族织锦技艺（形式研究）",
    来源: sources[m.source],
    参照与边界: m.note,
    保留形式: m.desc,
    辅助单元: ["all", "mirror", "border"].includes(p.layout)
      ? "嵌套小菱作为副纹；格网底线与织纹为原创设计衍生元素。"
      : "格网底线与织纹为原创设计衍生元素。",
    构成: layoutNotes[p.layout],
    现代调整:
      "以可调矢量网格重新组织比例、间距与配色；织物表面使用数字线纹模拟。",
    应用: m.use,
    色板: p.colors.slice(0, p.count),
    种子: p.seed,
    参数: p,
  };
}
export function parseBrief(text) {
  const patch = {},
    matched = [];
  function match(word, key, value) {
    if (text.includes(word)) {
      patch[key] = value;
      matched.push(word);
    }
  }
  for (const [k, m] of Object.entries(motifs))
    for (const word of [m.name, m.alias]) match(word, "motif", k);
  match("菱形", "motif", "diamond");
  match("靛蓝", "palette", "indigo");
  for (const [k, v] of Object.entries(palettes)) match(v.name, "palette", k);
  for (const [k, v] of Object.entries(layouts)) match(v, "layout", k);
  match("简约", "complexity", 2);
  match("密集", "density", 5);
  match("疏朗", "density", 1);
  if (patch.palette) patch.colors = palettes[patch.palette].c.slice();
  return { patch, matched: [...new Set(matched)] };
}
