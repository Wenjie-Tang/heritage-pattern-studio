import { motifMarkup } from "../art/motifs.js";
import { normalize } from "../data/catalog.js";
export function randomStream(seed) {
  let x = seed >>> 0;
  return () => {
    x = (x + 0x6d2b79f5) >>> 0;
    let t = Math.imul(x ^ (x >>> 15), 1 | x);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const n = (v) => +v.toFixed(3);
export function patternSVG(input, tiles = 1) {
  const p = normalize(input),
    rng = randomStream(p.seed),
    c = p.colors.map((_, i) => p.colors[i % p.count]);
  const pick = Math.floor(rng() * 8),
    accent = rng() > 0.5 ? 1 : 2;
  const shape = (x, y, s, a = 0, flip = 1, id = "m") =>
    `<use href="#${id}" transform="translate(${n(x)} ${n(y)}) rotate(${n(a + p.angle)}) scale(${n(s * flip * (p.mirror ? -1 : 1))} ${n(s)})"/>`;
  const colors = c.slice();
  if (rng() > 0.5 && p.count > 3)
    [colors[1], colors[3]] = [colors[3], colors[1]];
  const body = motifMarkup(p.motif, colors, {
    variant: pick,
    complexity: p.complexity,
    stroke: p.stroke,
  });
  const space = (p.size / 100) * (1 - p.spacing / 85) * (0.96 + 0.08 * rng()),
    unit = 100,
    side = 200;
  let cell = '<rect width="200" height="200" fill="' + c[0] + '"/>';
  const step = 200 / p.density;
  // Every line meets its periodic copy at the opposite boundary.
  for (let j = -p.density; j <= p.density * 2; j++) {
    const k = n(j * step);
    cell += `<path d="M${k} 0l200 200m-200 0l200 -200" fill="none" stroke="${c[accent]}" stroke-width="${n(p.stroke * 0.38)}" opacity=".58"/>`;
  }
  const phase = n(rng() * 18);
  if (p.layout === "all" || p.layout === "mirror") {
    for (let y = 0; y <= 2; y++)
      for (let x = 0; x <= 2; x++) {
        const even = (x + y) % 2 === 0;
        cell += shape(
          x * unit,
          y * unit,
          space * (even ? 1.28 : 0.7),
          even ? 0 : 180,
          p.layout === "mirror" && x % 2 ? -1 : 1,
        );
      }
    for (let y = 0; y < 2; y++)
      for (let x = 0; x < 2; x++) {
        cell += shape(
          50 + x * 100,
          50 + y * 100,
          0.27 * space,
          (p.symmetry - 4) * 15,
          1,
          "sat",
        );
      }
  } else if (p.layout === "strip") {
    for (let j = 0; j < 2; j++) {
      let y = j * 100;
      cell += `<rect x="0" y="${y + 8}" width="200" height="3" fill="${c[2]}"/><rect x="0" y="${y + 88}" width="200" height="2" fill="${c[1]}"/>`;
      for (let x = -1; x < 3; x++)
        cell += shape(x * 100 + phase, y + 50, space * 0.8, 0, j % 2 ? -1 : 1);
    }
  } else if (p.layout === "border") {
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 4; j++)
        cell += `<g transform="rotate(${i * 90} 100 100)">${shape(25 + j * 50, 18, space * 0.33, 0, 1, "sat")}</g>`;
    cell += shape(100, 100, 1.3 * space);
  } else {
    const count =
      p.layout === "center" ? 2 * p.symmetry : Math.max(3, p.symmetry + 2);
    for (let i = 0; i < count; i++) {
      const deg = (i * 360) / count,
        rad = (deg * Math.PI) / 180;
      cell += shape(
        100 + Math.cos(rad) * 62,
        100 + Math.sin(rad) * 62,
        space * 0.56,
        deg + 90,
      );
    }
    cell += shape(100, 100, space * 0.69);
  }
  // A woven binding around the focal motif carries the seed and symmetry through all layouts.
  const dotRing = Array.from(
    { length: p.symmetry * 2 },
    (_, i) =>
      `<path transform="rotate(${(i * 180) / p.symmetry} 50 50)" d="M49 27h2v3h-2z" fill="${c[2]}"/>`,
  ).join("");
  cell += dotRing;
  const tex = `<pattern id="thread" patternUnits="userSpaceOnUse" width="4" height="4"><path d="M0 .5h4 M2 2.5h2" stroke="#fff" stroke-width=".65"/><path d="M.5 0v4 M2.5 1v2" stroke="#130d19" stroke-width=".7"/></pattern>`;
  cell += `<rect width="200" height="200" fill="url(#thread)" opacity="${n(p.texture / 100)}"/>`;
  const count = Math.min(5, Math.max(1, Math.round(tiles) || 1)),
    w = side * p.repeat * (p.crop / 100),
    offset = (side * p.repeat - w) / 2;
  // An edit crop becomes its own clipping window, also in the multi-tile proof.
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 ${n(w * count)} ${n(w * count)}"><defs><g id="m">${body}</g><g id="sat">${motifMarkup("diamond", [c[0], c[2], c[1], c[4], c[3]], { variant: (pick + 2) % 8, complexity: 2, stroke: p.stroke })}</g>${tex}<pattern id="cell" width="200" height="200" patternUnits="userSpaceOnUse">${cell}</pattern><pattern id="cut" width="${n(w)}" height="${n(w)}" patternUnits="userSpaceOnUse"><svg width="${n(w)}" height="${n(w)}" viewBox="${n(offset)} ${n(offset)} ${n(w)} ${n(w)}"><rect x="${n(offset)}" y="${n(offset)}" width="${n(w)}" height="${n(w)}" fill="url(#cell)"/></svg></pattern></defs><rect width="100%" height="100%" fill="url(#cut)"/></svg>`;
}
export function tileNote(p) {
  return p.crop < 100
    ? "裁切改变了周期边缘，请检查接缝。"
    : {
        strip: "横向带状周期，可沿横向连续。",
        center: "独幅中心构图，重复时保留单元边界。",
        radial: "独幅放射构图，重复时保留单元边界。",
        border: "边饰按方框闭合，平铺可见框线。",
      }[p.layout] || "完整周期 · 支持横纵双向平铺";
}
