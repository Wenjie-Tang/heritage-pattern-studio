# 纹生 · 数智非遗纹样创新设计平台

**WENSHENG — AI Heritage Pattern Studio**

以数字智能重构传统纹样，以当代设计延续文化生命。面向《专题设计二》的免费壮锦形式研究与设计工具。打开工作台，选择母题、调整配色与构图，生成设计并导出文件。访客无需安装软件、注册或提供密钥。

**[在线体验](https://wenjie-tang.github.io/heritage-pattern-studio/)　[直接进入设计工作台](https://wenjie-tang.github.io/heritage-pattern-studio/#studio)　[课程提交说明](docs/SUBMISSION.md)**

![纹生网站实际运行首页](docs/presentation-assets/01-homepage.png)

## 设计与生成

- 图鉴提供六种母题的自绘示意、文化题材与设计推演边界，可搜索、筛选、收藏并载入工作台。
- 规则引擎生成矢量母题、六类构图与可复现的种子变体，支持配色替换、镜像旋转、裁切、织纹、单幅或平铺校样。
- 本地 AI 使用训练所得的 24 × 24 织格 VAE。模型与训练数据定义随源码公开，输出为格网位图。FLUX / LoRA 远程服务未接入。
- 产品实验室用八种原创模板合成当前设计，支持缩放、平移、旋转、底色与重复密度。作品库支持收藏、回载、删除、JSON 导入导出。
- 导出 1024 / 2048 像素 PNG、规则纹样原生 SVG、产品 PNG 和可离线打开的 HTML 设计说明卡。

## 本地运行

安装 Node.js 22+，在仓库根目录执行以下命令。

```shell
npm ci
npm run dev
```

默认地址为 `http://127.0.0.1:4173/heritage-pattern-studio/`。生成生产文件使用 `npm run build`。CI 运行 `npm run typecheck` 与 `npm test`。已安装 Chrome 的机器可在静态服务器运行时执行 `npm run e2e`。如需指定浏览器，设置 CHROME_PATH。

## 架构与来源

静态 ES 模块在浏览器内完成 SVG 规则生成、本地 VAE 推理、Canvas 导出与 LocalStorage 保存。Node 只用于开发、检查与打包。导航采用 hash，所有素材使用相对路径。GitHub Actions 将 dist 部署到 Pages。[部署步骤](docs/DEPLOYMENT.md) · [技术报告](docs/TECHNICAL_REPORT.md)

项目参考 zhuangjin-pattern-ai 的应用研究方向，独立实现生成算法、训练实验、产品合成与页面。未复制上游 AGPL 程序、训练材料、论文图版和权重。来源、许可与贡献分别记载于 [上游审查](docs/UPSTREAM.md)、[资料来源](DATA_SOURCES.md)、[第三方署名](NOTICE.md)、[课程贡献](CONTRIBUTIONS.md) 和 [MIT 许可](LICENSE)。

## 课程资料

[设计报告](docs/DESIGN_REPORT.md) · [模型说明](MODEL_INFO.md) · [VAE 实验](docs/AI_EXPERIMENT.md) · [测试报告](docs/TEST_REPORT.md) · [提交说明](docs/SUBMISSION.md) · [运行截图与 PPT 素材](docs/presentation-assets/) · [12 套规则纹样](docs/presentation-assets/rule-designs/) · [独立 AI 样本](src/ai/samples/)

数字示意适用于构图研究，传统寓意、真实纱线材质与历史归属须结合具体织物及社区资料。作品保存在本浏览器。清理浏览数据前请导出 JSON。

## 验收结果

2026-12-09，八项单元测试、生产构建和 TypeScript 检查通过。已经用未登录的 Chrome 在公开 Pages 站点完成「菱形母题 → 调色 → 四方连续 → 帆布包 → 下载 PNG」，并实测本地 VAE 推理与位图下载。[公网实测记录](docs/verification/public-e2e.json) · [线上部署记录](https://github.com/Wenjie-Tang/heritage-pattern-studio/actions/workflows/pages.yml)
