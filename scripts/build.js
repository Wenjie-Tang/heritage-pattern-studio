import { cp, mkdir, writeFile, rm } from "node:fs/promises";
await rm("dist", { recursive: true, force: true });
await mkdir("dist", { recursive: true });
for (const f of ["index.html", "src", "icon.svg"])
  await cp(f, "dist/" + f, {
    recursive: true,
    filter: (s) => !s.includes("/samples") && !s.endsWith("training.json"),
  });
await writeFile("dist/.nojekyll", "");
await writeFile(
  "dist/404.html",
  '<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>页面未找到 · 纹生</title><body style="font:18px system-ui;padding:9vw;background:#f7f5ed"><h1>页面未找到</h1><p>请从工作台继续访问。</p><a id="back" href="/">返回纹生工作台</a><script>document.getElementById("back").href=(location.hostname.endsWith(".github.io")?"/heritage-pattern-studio/":"/")+"#studio"</script></html>',
);
await mkdir("dist/docs", { recursive: true });
for (const f of [
  "DATA_SOURCES.md",
  "NOTICE.md",
  "MODEL_INFO.md",
  "LICENSE",
  "CONTRIBUTIONS.md",
  "docs/UPSTREAM.md",
  "docs/AI_EXPERIMENT.md",
])
  await cp(f, "dist/docs/" + f.split("/").pop());
await cp(
  "docs/presentation-assets/10-system-architecture.svg",
  "dist/docs/10-system-architecture.svg",
);
console.log("Static production files written to dist/");
