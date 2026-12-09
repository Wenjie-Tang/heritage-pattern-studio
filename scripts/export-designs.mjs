import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { chromium } from 'playwright-core';
import { basis, defaults, layouts, palettes, recipe, recipes } from '../src/data/catalog.js';
import { patternSVG, tileNote } from '../src/engine/pattern.js';
import { design } from '../src/services/design.js';

const directory = fileURLToPath(new URL('../docs/presentation-assets/rule-designs/', import.meta.url));
const pixelSize = 512;
const descriptions = [
  '以榴红底衬托明亮阶梯轮廓，用主菱和小菱的交替建立满地节奏。',
  '将回折线压入横向条带，以靛蓝底色托出浅色线迹，适合观察衣缘设计的方向性。',
  '将阶梯花瓣与大地色板组合，用较小的填充单元连接四方重复的花心。',
  '在深底上以明亮十字标示节拍，相邻单元沿竖轴翻转，形成成对的格网。',
  '把双翅形态安排在深色连续底纹上，保留蝴蝶单元的中轴与阶梯转折。',
  '使用低饱和色板，与交替反射的鸟形构成一组相向或背向的剪影。',
  '以大地色系勾勒四边连续的小菱，中央的折线回纹承担主视觉。',
  '将花形围绕中心等角排列，在朱砂底色上形成可单独使用的团花构图。',
  '以靛青与朱红组织多层菱格，在中心四周配置相向的重复单元。',
  '将蝶形纳入横向花带，低饱和色板与平行边线共同强调带状方向。',
  '把鸟形置于正中，四边以小菱收束画幅，便于试印方形包装面。',
  '用深底凸显十字与小菱的尺寸差，在正交平移的单元中形成明暗交替。',
];

// Use the same browser-native SVG decoder and Canvas PNG encoding as the studio.
// Decoding the PNG a second time verifies that the saved image has visible ink.
async function renderPNG(page, source) {
  const base64 = await page.evaluate(async ({ source, pixelSize }) => {
    const vector = new Image();
    vector.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(source);
    await vector.decode();
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = pixelSize;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(vector, 0, 0, pixelSize, pixelSize);
    const dataURL = canvas.toDataURL('image/png');
    const bitmap = new Image();
    bitmap.src = dataURL;
    await bitmap.decode();
    if (bitmap.width !== pixelSize || bitmap.height !== pixelSize) throw Error('PNG 尺寸异常');
    ctx.clearRect(0, 0, pixelSize, pixelSize);
    ctx.drawImage(bitmap, 0, 0);
    const pixels = ctx.getImageData(0, 0, pixelSize, pixelSize).data;
    const colors = new Set();
    for (let i = 0; i < pixels.length; i += 16) {
      if (pixels[i + 3] > 0) colors.add((pixels[i] << 16) | (pixels[i + 1] << 8) | pixels[i + 2]);
      if (colors.size >= 5) return dataURL.split(',')[1];
    }
    throw Error('导出的纹样像素缺少可见变化');
  }, { source, pixelSize });
  return Buffer.from(base64, 'base64');
}

const index = [
  '# 壮锦形式研究 · 十二组参数化织样',
  '',
  '本组使用工作台的文化规则生成引擎。图形由项目绘制，依据来源记录工艺或题材参照。每组列出设计选择、构图、连续性及资料边界。',
  '',
  'PNG 为 512 × 512 像素汇报预览图。SVG 保留可编辑的矢量路径、重复单元和织物肌理。下载同名 JSON 后，可在网站的参数导入入口恢复设计，另行导出 1024 或 2048 像素图片。',
  '',
  '从项目根目录执行 `npm ci`，安装 Chrome 后运行 `node scripts/export-designs.mjs` 即可重新生成本目录。也可用环境变量 `CHROME_PATH` 指定本机 Chromium 可执行文件。脚本会校验参数回读、SVG 重现性和 PNG 像素。',
];

await mkdir(directory, { recursive: true });
const options = process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' };
const browser = await chromium.launch({ ...options, headless: true });
try {
  const page = await browser.newPage();
  for (let i = 0; i < recipes.length; i++) {
    const d = design({ ...recipe(i), engine: 'rule' });
    const { name, p } = d;
    const proof = basis(p);
    const stem = String(i + 1).padStart(2, '0') + '-' + name;
    const svg = patternSVG(p);
    const png = await renderPNG(page, svg);
    await writeFile(join(directory, stem + '.svg'), svg);
    await writeFile(join(directory, stem + '.png'), png);
    const jsonPath = join(directory, stem + '.json');
    await writeFile(jsonPath, JSON.stringify(d, null, 2) + '\n');
    const restored = design(JSON.parse(await readFile(jsonPath, 'utf8')));
    assert.deepEqual(restored, d);
    assert.equal(patternSVG(restored.p), svg);
    index.push('', '## ' + name, '',
      descriptions[i], '',
      `- ${proof.母题} · ${layouts[p.layout]} · ${palettes[p.palette].name} · 种子 \`${p.seed}\``,
      `- ${proof.构成}${tileNote(p)}`,
      `- ${proof.参照与边界} [${proof.来源.title}](${proof.来源.url})`,
      `- 建议试样场景为${proof.应用}。`,
      `- [PNG 预览](./${stem}.png) · [SVG 矢量图](./${stem}.svg) · [设计参数 JSON](./${stem}.json)`);
  }
  await writeFile(join(directory, 'README.md'), index.join('\n') + '\n');

  // Keep the labelled seed example in the presentation diagram in sync too.
  const diagramPath = join(directory, '..', '11-design-methodology.svg');
  const diagram = await readFile(diagramPath, 'utf8');
  const example = patternSVG({
    ...defaults, colors: ['#263d52', '#b65342', '#d7ad6d', '#f5e9ce', '#709887'],
    seed: 2048, repeat: 1,
  }).replace('width="1024" height="1024"', 'width="106" height="106"');
  const sampleArea = /<!-- Studio sample start -->[\s\S]*?<!-- Studio sample end -->/;
  assert.ok(sampleArea.test(diagram), '方法图缺少实际纹样的插入位置');
  await writeFile(diagramPath, diagram.replace(sampleArea,
    () => '<!-- Studio sample start -->' + example + '<!-- Studio sample end -->'));
  console.log(`已导出并验证 ${recipes.length} 组 SVG、${pixelSize} × ${pixelSize} PNG 和参数 JSON。`);
} finally {
  await browser.close();
}
