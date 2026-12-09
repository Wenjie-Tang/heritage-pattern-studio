# 《专题设计二》课程提交

## 纹生 · 数智非遗纹样创新设计平台

WENSHENG — AI Heritage Pattern Studio  
以数字智能重构传统纹样，以当代设计延续文化生命。

**[公开体验](https://wenjie-tang.github.io/heritage-pattern-studio/)　[直接进入工作台](https://wenjie-tang.github.io/heritage-pattern-studio/#studio)　[源代码](https://github.com/Wenjie-Tang/heritage-pattern-studio)**

![网站访问二维码](presentation-assets/12-website-qrcode.png)

## 建议课堂演示流程

1. 在首页切换织样标本，打开图鉴，选择「嵌套菱格」，查看资料与设计边界，再选「使用该纹样创作」。
2. 在工作台使用「文化规则 · 参数化生成」，选「传统高对比」色板，输入种子 2681 并检查锁定状态，点击生成。
3. 比较二方连续与四方连续，切换 3×3 平铺，替换一个颜色。打开「查看完整设计溯源」读取母题、辅助元素、来源与参数。
4. 选择「应用到产品」，在帆布包上调整印花尺度及位置，下载 1024 或 2048 像素的产品效果图。保存命名的应用方案，可在作品库恢复。
5. 返回工作台切换「本地 AI · 织格 VAE」，输入 731，运行推理，导出 PNG。可展示规则版和神经网络版本的输入依据及输出格式。

## 内容与技术

八个功能模块涵盖首页、图鉴、双引擎工作台、编辑与平铺、语义溯源、产品实验室、作品库和项目说明。编辑、平铺与溯源直接集成在工作台。静态前端在本地执行推理与绘图；不收集用户作品或 API Key。

参数化引擎以母题、构图、色板、参数和种子生成真正的 SVG。独立 β-VAE 由原创合成格网训练，可生成 24 × 24 位图单元。FLUX 与原项目所用 LoRA 缺少相应权重和已授权算力，目前只保留服务端适配模块。课程生成的 12 套原创规则方案与 6 组 AI 采样分目录存档。

## 课堂引用与提交附件

- [九张实际运行截图、架构与方法图、二维码](presentation-assets/)
- [12 套矢量方案、PNG、参数、来源与说明](presentation-assets/rule-designs/)
- [AI 独立样例索引](presentation-assets/vae-samples.md) · [公网推理输出](verification/vae-seed-731.png)
- [实际测试报告](TEST_REPORT.md) · [技术报告](TECHNICAL_REPORT.md) · [设计报告](DESIGN_REPORT.md) · [部署说明](DEPLOYMENT.md)
- [资料来源](../DATA_SOURCES.md) · [资源核查](UPSTREAM.md) · [本次贡献](../CONTRIBUTIONS.md) · [模型说明](../MODEL_INFO.md) · [第三方声明](../NOTICE.md)

项目用于非商业课程研究与设计探索；原创项目代码采用 MIT。文献、原始图版、上游模型和数据权利独立。本项目没有再发布未获授权的论文全文、上游图样或模型权重。作品保存在当前浏览器，跨设备请使用 JSON。访问速度取决于网络到 GitHub Pages 的连接。
