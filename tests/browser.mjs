import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
const base =
  process.env.STUDIO_URL || "http://127.0.0.1:4173/heritage-pattern-studio/";
const out = process.env.QA_DIR || ".artifacts/qa";
await mkdir(out, { recursive: true });
const browser = await chromium.launch({
  channel: process.env.CHROME_PATH ? undefined : "chrome",
  executablePath: process.env.CHROME_PATH,
  headless: true,
});
const ctx = await browser.newContext({
  viewport: { width: 1440, height: 960 },
  acceptDownloads: true,
});
const page = await ctx.newPage();
page.setDefaultTimeout(14000);
const issues = [],
  checks = [],
  files = [];
page.on("pageerror", (e) => issues.push(e.message));
page.on("console", (m) => {
  if (m.type() === "error") issues.push(m.text());
});
page.on("response", (r) => {
  if (r.url().startsWith(base) && r.status() >= 400)
    issues.push(r.status() + " " + r.url());
});
const ok = (s) => {
  checks.push(s);
  console.log("PASS " + s);
};
const click = (a) =>
  page
    .locator('[data-act="' + a + '"]')
    .first()
    .click();
const hash = (x) => createHash("sha256").update(x).digest("hex");
const current = () => page.locator("#canvasArt").getAttribute("src");
async function getFile(act, file) {
  const wait = page.waitForEvent("download");
  await click(act);
  const download = await wait;
  await download.saveAs(out + "/" + file);
  const b = await readFile(out + "/" + file);
  files.push({ file, bytes: b.length, sha256: hash(b) });
  return b;
}
function pngSize(b, px) {
  assert.equal(b.subarray(1, 4).toString(), "PNG");
  assert.deepEqual([b.readUInt32BE(16), b.readUInt32BE(20)], [px, px]);
}
try {
  const resp = await page.goto(base, { waitUntil: "networkidle" });
  assert.equal(resp.status(), 200);
  await page.getByRole("heading", { name: /纹由古生/ }).waitFor();
  ok("首页访问与渲染");
  await click("heroNext");
  await page.getByText("靛地回环", { exact: true }).first().waitFor();
  for (const k of ["library", "gallery", "research", "lab", "studio"]) {
    await page.locator('nav a[href="#' + k + '"]').click();
    await page.locator("h1").waitFor();
    assert.equal(new URL(page.url()).hash, "#" + k);
  }
  await page.reload();
  await page.locator("#canvasArt").waitFor();
  ok("全部导航与工作台深链接刷新");
  await page.locator('nav a[href="#library"]').click();
  await page.locator("#catalogSearch").fill("蝶");
  assert.equal(await page.locator(".libcard").count(), 1);
  await click("group:动物");
  await click("detail:butterfly");
  await page.getByText("文化资料与设计边界").waitFor();
  await click("close");
  await click("favmotif:butterfly");
  await click("group:已收藏");
  assert.equal(await page.locator(".libcard").count(), 1);
  ok("图鉴搜索、分类、详情和收藏");
  await page.locator('nav a[href="#studio"]').click();
  await page
    .getByLabel("非遗工艺", { exact: true })
    .selectOption({ label: "壮锦" });
  await page.locator('[data-param="motif"]').selectOption("diamond");
  await page.locator('[data-param="palette"]').selectOption("traditional");
  await page.locator("#seed").fill("2681");
  await page.locator("#seed").press("Tab");
  await page.locator("#lockSeed").check();
  await click("generate");
  const same = await current();
  await click("generate");
  assert.equal(await current(), same);
  ok("锁定种子重复生成结果一致");
  await page.locator('[data-param="layout"]').selectOption("strip");
  assert.notEqual(await current(), same);
  await page.locator('[data-param="layout"]').selectOption("all");
  await click("tiles:3");
  assert.notEqual(await current(), same);
  const delta = await page.locator("#canvasArt").evaluate(async (im) => {
    await im.decode();
    const c = document.createElement("canvas");
    c.width = c.height = 384;
    const x = c.getContext("2d");
    x.drawImage(im, 0, 0, 384, 384);
    const b = x.getImageData(0, 0, 384, 384).data;
    let sum = 0;
    for (let y = 0; y < 128; y++)
      for (let x = 0; x < 128; x++)
        for (let k = 0; k < 3; k++)
          sum += Math.abs(
            b[(y * 384 + x) * 4 + k] - b[((y + 128) * 384 + x + 128) * 4 + k],
          );
    return sum / (128 * 128 * 3);
  });
  assert.ok(delta < 4, "3x3 pixel periodicity: " + delta);
  await click("tiles:5");
  assert.match(await page.locator(".canvasBar").innerText(), /5 × 5/);
  await click("tiles:3");
  ok("构图变更与 3×3、5×5 平铺，重复单元像素比较通过");
  const proof = await current();
  await page.locator('[data-color="1"]').fill("#da7638");
  assert.notEqual(await current(), proof);
  await click("undo");
  assert.equal(await current(), proof);
  await click("redo");
  ok("即时自定义配色及撤销重做");
  await click("provenance");
  await page.getByRole("heading", { name: "纹样设计依据" }).waitFor();
  await click("close");
  await click("export");
  await page.locator("#resolution").selectOption("2048");
  pngSize(await getFile("png", "pattern-2048.png"), 2048);
  const svg = (await getFile("svg", "pattern.svg")).toString();
  assert.match(svg, /<path/);
  assert.doesNotMatch(svg, /<image|<script/);
  const raw = JSON.parse((await getFile("json", "pattern.json")).toString());
  assert.equal(raw.p.seed, 2681);
  assert.match((await getFile("card", "card.html")).toString(), /设计说明卡/);
  await click("close");
  ok("2048 PNG、原生矢量 SVG、参数 JSON、设计说明卡");
  await page
    .locator('a[href="#lab"]')
    .filter({ hasText: "应用到产品" })
    .click();
  await page.locator('[data-product="type"]').selectOption("tote");
  let old = await page.locator("#productArt").getAttribute("src");
  await page.locator('[data-product="scale"]').fill("1.5");
  assert.notEqual(await page.locator("#productArt").getAttribute("src"), old);
  await page.locator("#resolution").selectOption("1024");
  pngSize(await getFile("productDownload", "tote.png"), 1024);
  ok("当前纹样套印帆布包、调整缩放并下载 1024 PNG");
  await click("save");
  await page.locator("#workName").fill("端到端验收");
  await click("confirmSave");
  await page.locator('nav a[href="#gallery"]').click();
  await page.reload();
  await page.getByRole("heading", { name: "端到端验收" }).waitFor();
  assert.match(
    await page.locator(".libimg img").getAttribute("src"),
    /^data:image\/png/,
  );
  await page.locator(".fav").click();
  await click("galleryFav");
  assert.equal(await page.locator(".libcard").count(), 1);
  await page.locator(".libimg").click();
  assert.equal(await page.locator("#seed").inputValue(), "2681");
  ok("作品本地持久化、收藏和重新编辑");
  await page.locator("#brief").fill("简约、靛蓝与朱红、花卉纹");
  await click("parse");
  assert.equal(
    await page.locator('[data-param="motif"]').inputValue(),
    "flower",
  );
  await page.locator("#brief").fill("xyz");
  await click("parse");
  assert.match(await page.locator("#parseInfo").innerText(), /未识别/);
  await click("batch");
  assert.equal(await page.locator(".variantGrid img").count(), 4);
  await page.locator('dialog [data-act="history:2"]').click();
  await click("full");
  await page.locator(".fullArt").waitFor();
  await click("close");
  ok("关键词映射、未知词反馈、变体、历史回载、大图预览");
  assert.match(
    await page.locator("#engine option:disabled").innerText(),
    /FLUX.*未连接/,
  );
  await page.locator("#engine").selectOption("vae");
  await page.locator("#seed").fill("377");
  await page.locator("#seed").press("Tab");
  await click("generate");
  const a = await current();
  assert.match(a, /^data:image\/png/);
  await page.locator("#seed").fill("731");
  await page.locator("#seed").press("Tab");
  await click("generate");
  assert.notEqual(await current(), a);
  await click("export");
  assert.equal(await page.locator('[data-act="svg"]').count(), 0);
  await page.locator("#resolution").selectOption("1024");
  pngSize(await getFile("png", "vae-seed-731.png"), 1024);
  await getFile("json", "vae-seed-731.json");
  await click("close");
  ok("真实 VAE 浏览器推理，两种种子得到不同位图并下载");
  await page.locator('nav a[href="#gallery"]').click();
  await page.locator("#importFile").setInputFiles(out + "/pattern.json");
  await page.locator("#canvasArt").waitFor();
  assert.equal(await page.locator("#seed").inputValue(), "2681");
  assert.equal(await page.locator("#engine").inputValue(), "rule");
  ok("回导设计 JSON");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  assert.equal(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
    true,
  );
  await click("menu");
  await page.locator('nav a[href="#lab"]').click();
  await page.locator('[data-product="type"]').selectOption("scarf");
  await page.locator("#productArt").waitFor();
  ok("390px 移动端导航、工作台宽度及产品切换");
  assert.deepEqual(issues, []);
  ok("无页面脚本异常、控制台错误和同源 HTTP 错误");
  await writeFile(
    out + "/results.json",
    JSON.stringify(
      {
        tested: new Date().toISOString(),
        base,
        browser: browser.version(),
        checks,
        files,
        issues,
      },
      null,
      2,
    ) + "\n",
  );
} finally {
  await browser.close();
}
