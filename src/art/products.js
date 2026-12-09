/** Original orthographic product drawings. Every print is composed from the
 * current vector tile, including its source paths and local pattern/clip defs. */
export const products = Object.freeze({
  tote: "帆布包",
  scarf: "丝巾",
  mug: "马克杯",
  phone: "手机壳",
  pillow: "抱枕",
  notebook: "笔记本",
  box: "文创包装",
  fabric: "服饰面料",
});

const DEFAULT_BASE = "#e7dbc5";
const path = (d, fill, more = "") => `<path d="${d}" fill="${fill}" ${more}/>`;
const stroke = (d, color, width, more = "") =>
  path(
    d,
    "none",
    `stroke="${color}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round" ${more}`,
  );
const ellipse = (x, y, rx, ry, color, more = "") =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${color}" ${more}/>`;
const rect = (x, y, w, h, r, color) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}"/>`;
const shade = (d, opacity) => path(d, "#392e25", `opacity="${opacity}"`);
const light = (d, opacity) => path(d, "#fff", `opacity="${opacity}"`);
const clamp = (v, min, max, fallback) =>
  Number.isFinite(+v) ? Math.min(max, Math.max(min, +v)) : fallback;

// The illustration can appear alongside other variable previews in one DOM.
// Scope both the product definitions and the incoming tile's fragment links.
function scopeFor(value) {
  let h = 2166136261;
  for (let i = 0; i < value.length; i++)
    h = Math.imul(h ^ value.charCodeAt(i), 16777619);
  return "ws" + (h >>> 0).toString(36) + "-";
}
function nestedTile(source, scope, size) {
  const root = source.match(/<svg\b([^>]*)>([\s\S]*)<\/svg\s*>\s*$/i);
  if (!root) throw new Error("请输入工作台生成的 SVG 纹样");
  const viewport =
    root[1].match(/\bviewBox\s*=\s*["']([-+.\d,\seE]+)["']/i)?.[1] ||
    "0 0 512 512";
  const scoped = root[2]
    .replace(
      /\bid=(["'])([\w:.-]+)\1/g,
      (_, q, id) => `id=${q}${scope}${id}${q}`,
    )
    .replace(
      /url\(\s*(['"]?)#([\w:.-]+)\1\s*\)/g,
      (_, q, id) => `url(#${scope}${id})`,
    )
    .replace(
      /\bhref=(["'])#([\w:.-]+)\1/g,
      (_, q, id) => `href=${q}#${scope}${id}${q}`,
    );
  return `<svg x="0" y="0" width="${size}" height="${size}" viewBox="${viewport}" overflow="hidden">${scoped}</svg>`;
}

function tote(a) {
  const body =
    "M154 205Q219 210 297 206L447 201L459 468Q455 486 434 490L194 502Q171 498 167 482Z";
  const print = "M177 265L431 256L438 449L187 461Z";
  const handle =
    "M211 244L207 182C204 98 241 63 283 60C339 55 373 96 374 173L377 238";
  let s = stroke(
    "M227 212L226 172C228 96 257 74 291 74C339 72 360 113 358 174L361 213",
    "#9d9080",
    13,
  );
  s += path("M148 208l15 -8 19 9 11 290-24 -10z", a.base);
  s += shade("M148 208l15 -8 19 9 11 290-24 -10z", 0.22);
  s += path(body, a.base, 'stroke="#837767" stroke-width="1.7"');
  s += path(body, a.paper);
  s += path(print, a.ink);
  s += path(body, a.cloth);
  s += stroke(
    "M155 219q98 5 146 0l144 -6M172 477l20 13 247 -13",
    "#776b59",
    1.1,
    'stroke-dasharray="3 3" opacity=".65"',
  );
  s += shade("M165 213l15 8 11 249 23 24-23 2-16 -13Z", 0.11);
  s += stroke(handle, "#8e816e", 18) + stroke(handle, a.base, 15);
  s += stroke(handle, "#8c806f", 1.1, 'stroke-dasharray="3 3" opacity=".75"');
  for (const [x, y] of [
    [201, 207],
    [367, 201],
  ]) {
    s += path(
      `M${x} ${y}l19 -1 2 39 -20 1Z`,
      a.base,
      'stroke="#a6957f" stroke-width=".8"',
    );
    s += stroke(
      `M${x + 3} ${y + 4}l14 30m-1 -32l-12 32`,
      "#94816c",
      1,
      'stroke-dasharray="2 2"',
    );
  }
  return `<g transform="rotate(-3 300 300)">${s}</g>`;
}

function scarf(a) {
  const body =
    "M142 139L469 141L457 430Q403 448 349 443Q267 434 186 463L133 475L145 272Z";
  const print =
    "M153 152L454 153L444 417Q400 433 350 430Q263 420 183 448L149 456L159 268Z";
  let fringe = "";
  for (let i = 0; i < 47; i++) {
    const x = 136 + i * 6.9;
    const y =
      i < 8
        ? 474 - i * 1.7
        : i < 25
          ? 461 - (i - 8) * 1.1
          : 442 - Math.sin((i - 25) * 0.28) * 3.5 - (i - 25) * 0.48;
    fringe += `M${x.toFixed(1)} ${y.toFixed(1)}l-3 ${8 + (i % 3) * 2}`;
  }
  let s = stroke(fringe, "#9d907c", 1.2) + path(body, a.base);
  s += path(print, a.ink) + path(body, a.silk);
  s += stroke(
    "M145 465Q268 423 350 438Q407 443 453 425M148 148L464 149",
    "#5a5049",
    1,
    'opacity=".5"',
  );
  s += shade(
    "M142 139Q204 218 218 322Q230 411 254 440Q221 353 217 286Q210 216 174 139Z",
    0.12,
  );
  s += light(
    "M297 140Q345 244 329 338Q326 386 345 438Q312 382 317 337Q334 237 285 140Z",
    0.26,
  );
  s += shade("M454 306l5 3-2 121-32 9Q445 407 448 384Z", 0.15);
  return `<g transform="rotate(-10 300 300)">${s}</g>`;
}

function mug(a) {
  const body =
    "M137 197Q276 167 413 196L405 393C403 433 364 461 284 461C198 457 153 435 148 396Z";
  let s = stroke(
    "M396 229C501 176 506 309 450 339Q427 352 402 350",
    "#a69987",
    29,
  );
  s += stroke("M398 225C492 182 503 305 448 335Q424 349 403 345", a.base, 23);
  s += stroke("M412 223C489 203 488 292 461 317", "#fff", 3, 'opacity=".57"');
  s += path(body, a.base);
  s += path("M139 227Q278 258 411 226L406 369Q279 410 146 369Z", a.ink);
  s += path(body, a.glaze);
  s += ellipse(
    275,
    196,
    138,
    27,
    a.base,
    'stroke="#968a79" stroke-width="1.4"',
  );
  s += ellipse(275, 195, 127, 19, a.inside);
  s += stroke(
    "M150 199Q279 239 401 200M177 404Q186 429 218 440",
    "#fff",
    3,
    'opacity=".63"',
  );
  s += stroke("M174 238Q176 288 179 339", "#fff", 5, 'opacity=".25"');
  return `<g transform="rotate(-5 300 300)">${s}</g>`;
}

function phone(a) {
  let s =
    rect(198, 105, 205, 382, 34, "#655e55") +
    rect(195, 99, 205, 382, 34, a.base);
  s +=
    rect(202, 106, 191, 367, 28, a.ink) + rect(202, 106, 191, 367, 28, a.silk);
  s +=
    rect(210, 114, 76, 87, 20, "#6e665d") + rect(212, 115, 72, 82, 18, a.base);
  const lens = (x, y) =>
    ellipse(x, y, 14.8, 14.8, "#c6beb0") +
    ellipse(x, y, 13, 13, "#252927") +
    ellipse(x, y, 8.8, 8.8, "#141b21") +
    ellipse(x - 3, y - 3, 2.8, 2.2, "#667784");
  s +=
    lens(232, 137) +
    lens(258, 172) +
    ellipse(261, 137, 6, 6, "#f5e9c7") +
    ellipse(230, 174, 3, 3, "#4c4741");
  s += stroke("M397 185v36M195 166v15m0 17v30", "#655e55", 3);
  s += stroke("M211 450q2 14 18 16h119", "#fff", 1.1, 'opacity=".55"');
  return `<g transform="rotate(11 300 300)">${s}</g>`;
}

function pillow(a) {
  const body =
    "M126 147Q154 138 182 148Q313 121 427 152Q461 140 481 149Q471 174 472 200Q495 310 470 412Q478 444 472 459Q446 455 421 451Q317 478 188 450Q145 461 124 454Q131 430 129 405Q108 312 132 205Q132 176 126 147Z";
  const panel =
    "M144 166Q162 158 184 164Q306 137 427 167L459 161L457 202Q479 308 455 410L457 440L420 435Q307 461 189 434L143 442L146 404Q125 311 149 205Z";
  let s =
    path(body, a.base, 'stroke="#918572" stroke-width="1.3"') +
    path(panel, a.ink);
  s += path(body, a.padded) + path(body, a.cloth);
  s += stroke(
    "M139 158Q163 152 185 157Q313 131 429 159L468 155M137 447l50 -8Q323 465 419 443l46 7",
    "#756650",
    1.4,
    'stroke-dasharray="3 3" opacity=".8"',
  );
  s += shade(
    "M126 147q26 10 59 41l-37 -13zM480 149q-35 19-57 47l39 -22zM470 458l-49 -39 23 12zM128 449l49 -34-22 26z",
    0.17,
  );
  return `<g transform="rotate(-7 300 300)">${s}</g>`;
}

function notebook(a) {
  const cover =
    "M183 107Q184 102 190 102H409Q422 102 422 115V452Q422 461 413 461H190Q181 460 181 450Z";
  let s =
    rect(184, 110, 244, 359, 12, "#827464") +
    rect(192, 111, 232, 352, 9, "#f3e8cf");
  s += stroke("M197 466h214q14 0 14 -9M423 132v308", "#c3b69e", 1.4);
  s += path("M349 433h13v47l-7 -5-6 5Z", "#a24b37");
  s +=
    path(cover, a.base) +
    path("M205 106h202q10 0 10 10v330q0 10-10 10H205Z", a.ink);
  s += path(cover, a.cloth) + path(cover, a.paper);
  s += shade("M182 109h19v350h-13q-7 0-7 -10z", 0.18);
  s += stroke("M200 109v345", "#f6eee0", 1.3, 'opacity=".65"');
  s +=
    rect(379, 100, 9, 362, 3, "#534e40") +
    stroke("M381 106v347", "#837c6a", 1.1);
  return `<g transform="rotate(10 300 300)">${s}</g>`;
}

function box(a) {
  const left = "M112 214L293 292V457L117 367Z";
  const right = "M293 292L478 211L473 366L293 457Z";
  const top = "M112 214L299 130L478 211L293 292Z";
  let s = path(left, a.base) + path(right, a.base) + shade(right, 0.19);
  // Each printing plate has its own local axes. The motifs follow the
  // perspective of the cardboard instead of continuing flat across a fold.
  s += `<g transform="matrix(1 .439 .024 1 121 241)">${rect(0, 0, 164, 112, 0, a.ink)}</g>`;
  s += `<g transform="matrix(1 -.44 -.035 1 302 314)">${rect(0, 0, 166, 113, 0, a.ink)}</g>`;
  s += shade("M302 314l166 -73-4 113-162 78Z", 0.21) + path(left, a.paper);
  s += path(
    "M108 211l185 79 190 -80-1 29-189 83-183 -81Z",
    a.base,
    'stroke="#897c68" stroke-width="1"',
  );
  s += shade("M293 290l190 -80-1 29-189 83Z", 0.18);
  s +=
    path(top, a.base) +
    `<g transform="matrix(.912 .412 -.959 .429 299 141)">${rect(0, 0, 170, 170, 0, a.ink)}</g>`;
  s +=
    light(top, 0.11) +
    stroke("M115 215l178 77 184 -80M294 326v123", "#fff", 1.5, 'opacity=".65"');
  return s;
}

function fabric(a) {
  const front =
    "M115 313Q194 293 240 257Q285 221 315 197L481 256Q425 304 400 353Q371 410 337 440Q277 452 208 423Q153 401 92 419Q104 376 115 313Z";
  const roll =
    "M152 232Q170 196 207 174Q239 155 278 166L473 233Q490 240 481 258L315 231Q285 269 246 291Q195 320 135 311Q128 282 152 232Z";
  let s = path(
    "M99 419q56 -18 119 7t118 14l-4 9q-38 14-109 -13T92 429Z",
    a.base,
  );
  s +=
    path(front, a.base) +
    path(front, a.ink) +
    path(front, a.silk) +
    path(front, a.cloth);
  s += shade("M140 306Q205 285 245 259Q216 327 151 375Z", 0.16);
  s += light(
    "M305 210Q268 287 221 337Q194 371 197 420Q209 381 232 351Q301 278 322 217Z",
    0.27,
  );
  s +=
    path(roll, a.base) +
    path(roll, a.ink) +
    path(roll, a.glaze) +
    path(roll, a.cloth);
  s += path(
    "M316 197Q323 172 348 178L475 222Q500 229 494 250Q490 266 472 267L318 218Q309 216 316 197Z",
    a.base,
  );
  s +=
    ellipse(478, 245, 16, 22, a.inside, 'transform="rotate(26 478 245)"') +
    ellipse(479, 245, 7, 12, "#8c7c66", 'transform="rotate(26 479 245)"');
  s += stroke(
    "M96 414q49 -15 107 5t87 21M139 305q54 6 103 -20",
    "#e6d8bf",
    2,
    'stroke-dasharray="3 3"',
  );
  return s;
}
const drawings = { tote, scarf, mug, phone, pillow, notebook, box, fabric };

/** @param {string} type @param {string} tileMarkup The studio's SVG output.
 * @param {{scale?:number,x?:number,y?:number,angle?:number,repeat?:number,base?:string}} settings */
export function productSVG(type, tileMarkup, settings = {}) {
  const key = Object.hasOwn(drawings, type) ? type : "tote";
  const scale = clamp(settings.scale, 0.1, 6, 1);
  const repeat = clamp(settings.repeat, 1, 20, 3);
  const size = +((292 * scale) / repeat).toFixed(3);
  const x = clamp(settings.x, -600, 600, 0),
    y = clamp(settings.y, -600, 600, 0);
  const angle = clamp(settings.angle, -360, 360, 0);
  const base = /^#[a-f\d]{6}$/i.test(settings.base)
    ? settings.base
    : DEFAULT_BASE;
  const id = scopeFor([key, base, size, x, y, angle, tileMarkup].join("|"));
  const stops = (rows) =>
    rows
      .map(
        ([offset, color, opacity]) =>
          `<stop offset="${offset}" stop-color="${color}" stop-opacity="${opacity}"/>`,
      )
      .join("");
  const linear = (name, rows, x2 = "100%", y2 = "0%") =>
    `<linearGradient id="${id}${name}" x1="0%" y1="0%" x2="${x2}" y2="${y2}">${stops(rows)}</linearGradient>`;
  const ref = (name) => `url(#${id}${name})`;
  const weave = `<pattern id="${id}cloth" patternUnits="userSpaceOnUse" width="4" height="4"><path d="M0 .6h4M1 2.6h2" stroke="#191b19" opacity=".12" stroke-width=".45"/><path d="M1.2 0v4" stroke="#fff" opacity=".32" stroke-width=".5"/></pattern>`;
  const ink = `<pattern id="${id}ink" patternUnits="userSpaceOnUse" width="${size}" height="${size}" patternTransform="translate(${x} ${y}) rotate(${angle} 300 300)">${nestedTile(tileMarkup, id + "t-", size)}</pattern>`;
  const defs =
    ink +
    weave +
    linear("paper", [
      [0, "#2d231f", 0.14],
      [0.15, "#fff", 0.15],
      [0.55, "#fff", 0],
      [0.9, "#514132", 0.06],
      [1, "#292521", 0.19],
    ]) +
    linear("glaze", [
      [0, "#271f19", 0.32],
      [0.1, "#fff", 0.21],
      [0.24, "#fff", 0.03],
      [0.53, "#fff", 0],
      [0.79, "#49382b", 0.13],
      [0.94, "#231d1b", 0.29],
      [1, "#fff", 0.19],
    ]) +
    linear(
      "silk",
      [
        [0, "#28241f", 0.12],
        [0.19, "#fff", 0.17],
        [0.39, "#fff", 0],
        [0.64, "#40372c", 0.17],
        [0.81, "#fff", 0.19],
        [1, "#514437", 0.16],
      ],
      "100%",
      "70%",
    ) +
    linear(
      "inside",
      [
        [0, "#7e7164", 1],
        [0.47, "#b2a797", 1],
        [1, base, 1],
      ],
      "20%",
      "100%",
    ) +
    `<radialGradient id="${id}padded" cx="43%" cy="39%" r="70%">${stops([
      [0, "#fff", 0.16],
      [0.55, "#fff", 0],
      [0.82, "#695342", 0.14],
      [1, "#302720", 0.38],
    ])}</radialGradient>` +
    `<filter id="${id}blur" x="-40%" y="-120%" width="180%" height="340%"><feGaussianBlur stdDeviation="11"/></filter>`;
  const a = {
    base,
    ink: ref("ink"),
    paper: ref("paper"),
    silk: ref("silk"),
    cloth: ref("cloth"),
    glaze: ref("glaze"),
    padded: ref("padded"),
    inside: ref("inside"),
  };
  const floorY = {
    tote: 499,
    scarf: 464,
    mug: 458,
    phone: 478,
    pillow: 462,
    notebook: 473,
    box: 458,
    fabric: 448,
  }[key];
  const shadow = ellipse(
    309,
    floorY,
    130,
    11,
    "#797362",
    `opacity=".26" filter="${ref("blur")}"`,
  );
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="600" height="600" viewBox="0 0 600 600" role="img" aria-label="${products[key]}纹样应用效果图"><title>${products[key]} · 原创矢量产品模型</title><defs>${defs}</defs><rect width="600" height="600" fill="#e9e6de"/><path d="M0 0h600v42L0 340Z" fill="#fff" opacity=".12"/>${shadow}${drawings[key](a)}</svg>`;
}
