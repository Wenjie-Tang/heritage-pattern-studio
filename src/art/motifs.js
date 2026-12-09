/** Original stepped motifs on a 100 × 100 drafting grid. The caller positions
 * the returned group about (0, 0). All elements remain editable SVG paths. */
const DEFAULT_COLORS = ["#263d52", "#bd4738", "#d8a55a", "#f4e7c9", "#68918a"];
const bounded = (value, min, max, initial) =>
  Number.isFinite(Number(value))
    ? Math.min(max, Math.max(min, Number(value)))
    : initial;
const path = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const line = (d, color, width = 1) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="square" stroke-linejoin="miter"/>`;
const quarterTurns = (shape) =>
  [0, 90, 180, 270]
    .map((a) => `<g transform="rotate(${a})">${shape}</g>`)
    .join("");
const across = (shape) => shape + `<g transform="scale(-1 1)">${shape}</g>`;
const lozenge = (x, y, r) => `M${x},${y - r}l${r},${r} -${r},${r} -${r},-${r}Z`;

// A stepped outline models counting warp and weft threads. Scale the integer
// draft as one shape so parallel nested outlines keep their corners aligned.
const STEPPED =
  "M-1 -9h2v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v2H8v1H7v1H6v1H5v1H4v1H3v1H2v1H1v1h-2V8h-1V7h-1V6h-1V5h-1V4h-1V3h-1V2h-1V1h-1v-2h1v-1h1v-1h1v-1h1v-1h1v-1h1v-1h1v-1h1Z";
const stepped = (radius, color) =>
  `<path transform="scale(${(radius / 9).toFixed(3)})" d="${STEPPED}" fill="${color}"/>`;
const CROSS = "M-4 -12H4V-6H6V-4H12V4H6V6H4V12H-4V6H-6V4H-12V-4H-6V-6H-4Z";
const crosslet = (size, color) =>
  `<path transform="scale(${size / 12})" d="${CROSS}" fill="${color}"/>`;

function diamond(c, level, weight, v) {
  const [ground, red, gold, ivory, leaf] = c;
  const rim = v & 1 ? gold : red;
  const body = v & 1 ? red : gold;
  let s = stepped(48, rim) + stepped(43 - weight / 2, ground);
  if (level > 1) s += stepped(39, ivory) + stepped(36 - weight / 3, ground);
  s += stepped(32, body) + stepped(26 - weight / 2, v & 2 ? leaf : red);
  if (level > 2) {
    // Four small angular hooks are laid on the diagonals of the outer band.
    s += quarterTurns(
      line("M-17 -20v-4h4v-4h4v-4h5", ivory, 1 + weight * 0.23),
    );
    s += quarterTurns(path("M-2 -38h4v3h-4zM-2 -25h4v4h-4z", leaf));
  }
  s += stepped(19, ground);
  if (level > 1) s += stepped(15, ivory);
  s += v & 4 ? stepped(11, leaf) : crosslet(12, leaf);
  s += path(lozenge(0, 0, 5 + weight / 3), gold);
  if (level > 3)
    s += quarterTurns(line("M8 -10v-4h4v-4", ground, weight * 0.55 + 0.8));
  if (level > 4)
    s += quarterTurns(
      path("M-2 -44h4v2h-4zM18 -23h2v2h-2zM23 -18h2v2h-2z", ivory),
    );
  return s;
}

function meander(c, level, weight, v) {
  const [ground, red, gold, ivory, leaf] = c;
  const route = "M-7 -4V-39H35V-12H13V-26H24";
  const arm = line(route, v & 1 ? leaf : red, 7 + weight);
  let s = quarterTurns(arm);
  if (level > 1)
    s += quarterTurns(line(route, v & 2 ? gold : ivory, 1 + weight / 2));
  if (level > 2)
    s += quarterTurns(path("M-4 -49h23v3H-4zM23 -49h5v3h-5z", gold));
  if (level > 3) s += quarterTurns(path(lozenge(24, -19, 3), leaf));
  if (level > 4) s += quarterTurns(line("M-15 -22v-9h-6", ivory, 1.5));
  return (
    s +
    stepped(12, ground) +
    (v & 4 ? crosslet(9, gold) : stepped(8, gold)) +
    path(lozenge(0, 0, 3), red)
  );
}

function cross(c, level, weight, v) {
  const [ground, red, gold, ivory, leaf] = c;
  let s = crosslet(46, v & 1 ? gold : red) + crosslet(38 - weight / 2, ground);
  s += quarterTurns(
    path("M-8 -34h16v8h5v7H7v8H-7v-8h-6v-7h5Z", v & 2 ? leaf : red),
  );
  if (level > 1)
    s += quarterTurns(path("M-2 -33h4v7h5v3H2v6h-4v-6h-5v-3h5Z", ivory));
  if (level > 2)
    s += quarterTurns(
      path(lozenge(22, 22, 6), gold) + path(lozenge(22, 22, 3), ground),
    );
  if (level > 3)
    s += quarterTurns(line("M14 -17h6v-6", leaf, 1.5 + weight * 0.35));
  if (level > 4)
    s += quarterTurns(path("M-6 -43h12v2H-6zM29 27h3v3h-3z", ivory));
  return (
    s +
    stepped(14, gold) +
    (v & 4 ? stepped(8, ground) : crosslet(8, ground)) +
    path(lozenge(0, 0, 3), ivory)
  );
}

function flower(c, level, weight, v) {
  const [ground, red, gold, ivory, leaf] = c;
  const petal = "M-4 -45h8v5h6v5h5v12h-5v6H5v6H-5v-6h-5v-6h-5v-12h5v-5h6Z";
  let arm = path(petal, v & 1 ? gold : red);
  if (level > 1)
    arm += line(
      "M-8 -30v5h4v6H0v5m8 -16v5H4v6H0",
      v & 2 ? gold : ivory,
      1 + weight * 0.45,
    );
  if (level > 2) arm += path(lozenge(0, -32, 4.5), v & 1 ? red : gold);
  arm += path("M11 -12v-8h6v-6h10v9h-6v5Z", leaf);
  if (level > 3) arm += line("M14 -15l9 -8", ivory, 1.5);
  if (level > 4) arm += path("M-2 -42h4v4h-4zM29 -28h4v4h-4z", gold);
  return (
    quarterTurns(arm) +
    stepped(14, ground) +
    stepped(10, ivory) +
    (v & 4 ? crosslet(6, red) : stepped(6, red))
  );
}

function butterfly(c, level, weight, v) {
  const [ground, red, gold, ivory, leaf] = c;
  let wing = path(
    "M3 -5V-17h6v-6h8v-6h9v-6h11v-5h9v19h-5v11h-7v7h-6v6H14L5 6Z",
    v & 1 ? gold : red,
  );
  wing += path(
    "M7 7h12V4h12v5h8v9h-4v8h-7v7h-7v5h-7V28h-5V17H5Z",
    v & 2 ? gold : leaf,
  );
  if (level > 1)
    wing += line(
      "M10 -9h8v-6h8v-6h8v-6h7M12 14h9v6h5v5",
      ivory,
      1 + weight * 0.55,
    );
  if (level > 2)
    wing += path(lozenge(29, -15, 5), gold) + path(lozenge(21, 13, 3), red);
  if (level > 3) wing += line("M12 -18h6v-6h7m-9 46v5h4", ground, 2);
  if (level > 4)
    wing += path("M38 -33h4v3h-4zM30 8h3v3h-3zM20 31h3v3h-3z", ivory);
  let body =
    across(wing) + across(line("M1 -15v-8h4v-6h5", ivory, 1.6 + weight * 0.22));
  body += path(
    "M-3 -18h6v5h2V7H3v13H1v6h-2v-6h-2V7h-2v-20h2Z",
    v & 4 ? red : gold,
  );
  if (level > 1) body += line("M-2 -9h4m-4 7h4m-4 7h4", ground, 1.6);
  return body;
}

function bird(c, level, weight, v) {
  const [ground, red, gold, ivory, leaf] = c;
  let s = path(
    "M-8 23h-6v-5h-7V9h-7V3h-7v-7h-7v-9h7v5h7v4h9v-8h11v-7H6v-11h7v-7h14v6h6v11l14 4-14 5h-5v9h-6v8h-8v8H2v5Z",
    v & 1 ? leaf : red,
  );
  s += path("M-42 -15h8v5h7v4h8v9h-8v-5h-8v-6h-7Z", v & 2 ? ivory : gold);
  s += path("M29 -22l18 6-18 5Z", gold);
  s += line("M-5 22v10h-8m21-11v11H1", gold, weight * 0.45 + 1.5);
  s += path("M-16 -6h23v-5h9v11h-5v6H4v6H-6V8h-6V2h-4Z", v & 2 ? gold : leaf);
  if (level > 1) s += line("M-11 -2h17v-3h4M-5 4h9V1", ivory, 1 + weight * 0.4);
  if (level > 2) s += line("M9 -23h8v-4h9M17 -9h7", ivory, 2);
  if (level > 3) s += path("M-17 7h4v3h-4zM-11 13h4v3h-4zM0 16h4v3H0z", gold);
  if (level > 4) s += path("M11 -37v-6h4v6zm7 -2v-6h4v6z", red);
  s += path(lozenge(23, -25, 3.7), ivory) + path(lozenge(23, -25, 1.8), ground);
  return v & 4 ? `<g transform="scale(-1 1)">${s}</g>` : s;
}

const motifs = { diamond, meander, cross, flower, butterfly, bird };

/** @param {string} type @param {string[]} colors
 * @param {{complexity?:number,stroke?:number,variant?:number}} options */
export function motifMarkup(type, colors = DEFAULT_COLORS, options = {}) {
  const palette = DEFAULT_COLORS.map((fallback, i) =>
    /^#[\da-f]{6}$/i.test(colors?.[i]) ? colors[i] : fallback,
  );
  const draw = Object.hasOwn(motifs, type) ? motifs[type] : diamond;
  return draw(
    palette,
    Math.round(bounded(options.complexity, 1, 5, 3)),
    bounded(options.stroke, 1, 6, 2),
    Math.round(bounded(options.variant, 0, 7, 0)),
  );
}
