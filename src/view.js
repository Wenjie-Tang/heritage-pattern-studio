import { svgURL } from "./services/design.js";
import { patternSVG } from "./engine/pattern.js";
import { recipe, palettes } from "./data/catalog.js";
export const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (x) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        x
      ],
  );
const icons = {
  loom: '<path d="M3 7h18M3 12h18M3 17h18M7 3v18M12 3v18M17 3v18"/>',
  grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
  spark:
    '<path d="m12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z"/>',
  book: '<path d="M3 4q6-1 9 2 4-3 9-2v15q-5-1-9 2-4-3-9-2zM12 6v15"/>',
  shuffle:
    '<path d="M3 6h3c6 0 6 12 12 12h3m-3-3 3 3-3 3M3 18h3c2 0 4-3 5-5m2-3c2-3 3-4 5-4h3m-3-3 3 3-3 3"/>',
  down: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
  save: '<path d="M4 3h13l3 3v15H4zM7 3v6h9V3m-9 18v-8h10v8"/>',
  undo: '<path d="M8 5 3 10l5 4M3 10h11a6 6 0 0 1 0 12"/>',
  redo: '<path d="m16 5 5 5-5 4m5-4H10a6 6 0 0 0 0 12"/>',
  expand: '<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
  heart: '<path d="M12 21 3.5 12A5.5 5.5 0 0 1 12 5a5.5 5.5 0 0 1 8.5 7z"/>',
  search: '<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  close: '<path d="m5 5 14 14M19 5 5 19"/>',
  layers: '<path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
  bag: '<path d="M4 8h16l1 13H3zM8 9V6a4 4 0 0 1 8 0v3"/>',
  sliders: '<path d="M4 3v18M12 3v18M20 3v18M1 9h6m2 7h6m2-9h6"/>',
  copy: '<rect x="8" y="8" width="13" height="13"/><path d="M16 8V3H3v13h5"/>',
  pin: '<path d="M12 21s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12z"/><circle cx="12" cy="9" r="2"/>',
  loop: '<path d="M4 12a8 8 0 1 0 2-5M3 3v6h6"/>',
  lock: '<rect x="5" y="10" width="14" height="11"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
};
export function icon(k) {
  return `<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${icons[k] || ""}</svg>`;
}
export function btn(text, act, cls = "", ic = "") {
  return `<button type="button" class="btn ${cls}" data-act="${esc(act)}">${ic ? icon(ic) : ""}${esc(text)}</button>`;
}
export function tool(name, id, ic, disabled = false) {
  return `<button title="${name}" aria-label="${name}" data-act="${id}" class="tool" ${disabled ? "disabled" : ""}>${icon(ic)}</button>`;
}
export const swatches = (c) =>
  `<span class="swatches" aria-label="色板">${c.map((x) => `<i style="background:${x}"></i>`).join("")}</span>`;
export const opts = (dict, key, field = "") =>
  Object.entries(dict)
    .map(
      ([k, v]) =>
        `<option value="${k}" ${k === key ? "selected" : ""}>${esc(field ? v[field] : v)}</option>`,
    )
    .join("");
export const select = (label, attr, options) =>
  `<label class="field"><span>${label}</span><select ${attr}>${options}</select></label>`;
export function range(label, attr, v, min, max, step = 1) {
  return `<label class="range"><span>${label}<output>${v}</output></span><input aria-label="${label}" type="range" ${attr} min="${min}" max="${max}" step="${step}" value="${v}"></label>`;
}
export const plate = (p, t = 1) => svgURL(patternSVG(p, t));
export function paperCard(i) {
  const { p, name } = recipe(i);
  return `<button class="paperCard" data-act="recipe:${i}"><img class="paperArt" src="${plate(p)}" alt="${esc(name)}生成织样"><div><span class="mono">WS / ${String(i + 1).padStart(3, "0")}</span>${swatches(p.colors)}<h3>${name}</h3><small>${palettes[p.palette].name} · 参数化生成</small></div></button>`;
}
