import { inferPixels, modelName, modelInfo } from "../ai/model.js";
import { patternSVG } from "../engine/pattern.js";
import { normalize, basis, layouts, motifs } from "../data/catalog.js";
import { products } from "../art/products.js";
export const defaultProduct = {
  type: "tote",
  scale: 1,
  x: 0,
  y: 0,
  angle: 0,
  repeat: 3,
  base: "#e5d9bf",
};
export function productSettings(raw = {}) {
  const r = { ...defaultProduct };
  for (const [k, a, b] of [
    ["scale", 0.4, 2.5],
    ["x", -120, 120],
    ["y", -120, 120],
    ["angle", 0, 360],
    ["repeat", 1, 8],
  ])
    if (Number.isFinite(raw?.[k]))
      r[k] = Math.min(Number(b), Math.max(Number(a), raw[k]));
  if (Object.hasOwn(products, raw?.type)) r.type = raw.type;
  if (/^#[0-9a-f]{6}$/i.test(raw?.base)) r.base = raw.base;
  return r;
}
export function design(raw) {
  if (
    !raw ||
    typeof raw !== "object" ||
    !raw.p ||
    typeof raw.p !== "object" ||
    !Object.hasOwn(raw.p, "seed")
  )
    throw Error("缺少设计参数或随机种子");
  return {
    version: 1,
    name: String(raw.name || "未命名织样").slice(0, 60),
    engine: raw.engine === "vae" ? "vae" : "rule",
    p: normalize(raw.p),
    product: productSettings(raw.product),
  };
}
export function provenance(d) {
  if (d.engine === "rule") return basis(d.p);
  return {
    生成方式: modelName,
    模型: modelInfo.id,
    训练资料: modelInfo.trainingData,
    种子: d.p.seed,
    形态: "八维高斯潜变量，经学习得到的解码器推理并镜像为 24 × 24 格网。",
    配色: "浏览器按概率阈值分色，重复次数控制平铺。",
    限制: "仅可追溯训练方法与种子。具体像素没有经核实的传统母题归属。",
    色板: d.p.colors,
    参数: { seed: d.p.seed, repeat: d.p.repeat, colors: d.p.colors },
  };
}
export function aiCanvas(p, tiles = 1) {
  const { width, pixels } = inferPixels(p.seed),
    unit = document.createElement("canvas");
  unit.width = unit.height = width;
  const ux = unit.getContext("2d");
  pixels.forEach((v, i) => {
    ux.fillStyle = p.colors[v < 0.35 ? 0 : v < 0.56 ? 1 : v < 0.75 ? 2 : 3];
    ux.fillRect(i % width, Math.floor(i / width), 1, 1);
  });
  const blocks = p.repeat * tiles,
    canvas = document.createElement("canvas");
  canvas.width = canvas.height = width * blocks;
  const ctx = canvas.getContext("2d");
  for (let y = 0; y < blocks; y++)
    for (let x = 0; x < blocks; x++) ctx.drawImage(unit, x * width, y * width);
  return canvas;
}
export const svgURL = (s) =>
  "data:image/svg+xml;charset=utf-8," + encodeURIComponent(s);
export function imageURL(d, tiles = 1) {
  return d.engine === "vae"
    ? aiCanvas(d.p, tiles).toDataURL()
    : svgURL(patternSVG(d.p, tiles));
}
export function tileForProduct(d) {
  if (d.engine === "rule") return patternSVG(d.p);
  const cv = aiCanvas(d.p);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><image width="512" height="512" image-rendering="pixelated" href="${cv.toDataURL()}"/></svg>`;
}
export function summary(d) {
  return d.engine === "vae"
    ? modelName + " · 合成格网训练"
    : motifs[d.p.motif].name + " · " + layouts[d.p.layout];
}
export const freshSeed = () => crypto.getRandomValues(new Uint32Array(1))[0];
export function download(blob, name) {
  const url = URL.createObjectURL(blob),
    a = document.createElement("a");
  a.download = name.replace(/[\\/:*?"<>|]/g, "_");
  a.href = url;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
export function downloadText(text, name, type = "text/plain;charset=utf-8") {
  download(new Blob([text], { type }), name);
}
export async function png(src, name, px) {
  const img = new Image();
  img.src = src;
  await img.decode();
  const c = document.createElement("canvas");
  c.width = c.height = px;
  const ctx = c.getContext("2d");
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(img, 0, 0, px, px);
  const blob = await new Promise((resolve) => c.toBlob(resolve, "image/png"));
  if (!blob) throw Error("设备未能生成 PNG");
  download(blob, name + ".png");
}
export function readLocal(key, fallback) {
  try {
    const raw = localStorage.getItem("ws-v1-" + key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}
export function writeLocal(key, value) {
  localStorage.setItem("ws-v1-" + key, JSON.stringify(value));
}
export async function thumbnail(d) {
  const img = new Image();
  img.src = imageURL(d);
  await img.decode();
  const c = document.createElement("canvas");
  c.width = c.height = 144;
  c.getContext("2d").drawImage(img, 0, 0, 144, 144);
  return c.toDataURL("image/png");
}
export function loadDesigns(key) {
  const a = readLocal(key, []);
  return (Array.isArray(a) ? a : []).flatMap((v) => {
    try {
      return [
        {
          ...design(v),
          thumbnail:
            typeof v.thumbnail === "string" &&
            v.thumbnail.length < 180000 &&
            /^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(v.thumbnail)
              ? v.thumbnail
              : "",
          id: String(v.id || ""),
          time: String(v.time || ""),
          favorite: v.favorite === true,
        },
      ];
    } catch {
      return [];
    }
  });
}
