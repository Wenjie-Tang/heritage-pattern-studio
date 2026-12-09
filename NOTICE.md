# 署名与第三方说明

纹生 · 数智非遗纹样创新设计平台是大学《专题设计二》的非商业课程研究。本站中的程序化图、产品轮廓、实验用训练格网和小型 VAE 权重由本次课程工程制作。项目自身代码的授权以根目录 [LICENSE](LICENSE) 为准。资料链接、研究对象、织锦实践及相关群体的文化知识各有自己的权利边界。

## 研究署名

- Tastick0829，广西壮锦 AI 创意纹样生成项目。参考其研究问题、FLUX/LoRA 实验路线及文创应用场景。原代码、工作流、标签、论文与图像未复制进本站。[固定提交与 AGPL-3.0 许可](https://github.com/Tastick0829/zhuangjin-pattern-ai/tree/1921e91cd501f68d46d3d5137d1ae13995a547ff)
- 中国非物质文化遗产网·中国非物质文化遗产数字博物馆、广西壮族自治区人民政府、广西壮族自治区商务厅、中国民族文化资源库及 UNESCO 提供文化与保护背景。页面事实经摘述，所引机构未为本项目作认证。各条出处、题材边界及自绘说明见[文化来源表](DATA_SOURCES.md)。
- 其他图鉴、数据集与模型均列作研究参考，读取说明不构成代码或素材引入。固定提交、仓库许可、运行依赖与取舍见[上游核查表](docs/UPSTREAM.md)。

## 实际使用的工具

前端在浏览器运行原生 JavaScript、SVG 和 Canvas。TypeScript 与 Playwright 属于开发依赖，NumPy 用于训练。外部工具名不代表作者对本站认可。安装开发依赖时包内附带的版权与许可文件应保留。

| 项目和版本 | 范围 | 许可及版本记录 |
| --- | --- | --- |
| Microsoft TypeScript 5.9.3 | `tsc` 检查 | Apache-2.0。[npm 发布的 gitHead 对应源码](https://github.com/microsoft/TypeScript/tree/c63de15a992d37f0d6cec03ac7631872838602cb) |
| Microsoft Playwright Core 1.56.1 | 浏览器自动化和截图 | Apache-2.0。[npm 发布的 gitHead 对应源码](https://github.com/microsoft/playwright/tree/54c711571a37de525377e6f3d3608c3e029b1829) |
| NumPy 2.3.5 | 离线训练与权重量化，权重文件仅含本项目训练结果 | BSD-3-Clause，分发包包含额外第三方声明。[本次实际安装版本的 git_revision](https://github.com/numpy/numpy/tree/c3d60fc8393f3ca3306b8ce8b6453d43737e3d90) |

GitHub Actions 工作流在 runner 上引用下列官方 Actions，未把其源码复制到前端。工作流中主版本标签可由各自维护者移动，具体某次运行应以该次日志显示的 SHA 为准。[工作流](.github/workflows/pages.yml)

| GitHub 官方项目 | 所用主版本 | 操作与许可 |
| --- | --- | --- |
| [actions/checkout](https://github.com/actions/checkout/commits/v4) | v4 | 检出仓库，MIT。 |
| [actions/setup-node](https://github.com/actions/setup-node/commits/v4) | v4 | 配置 Node.js，MIT。 |
| [actions/configure-pages](https://github.com/actions/configure-pages/commits/v5) | v5 | 读取 Pages 构建配置，MIT。 |
| [actions/upload-pages-artifact](https://github.com/actions/upload-pages-artifact/commits/v4) | v4 | 上传静态构建产物，MIT。 |
| [actions/deploy-pages](https://github.com/actions/deploy-pages/tree/d6db90164ac5ed86f2b6aed7e0febac5b3c0c03e) | v4 | 以 Pages 权限部署，MIT。 |

第三方模型与数据集未用于本项目的神经模型训练。原创格网 VAE 的训练脚本、运行权重、日志和来自实际推理的样本随仓库提供。[模型说明](MODEL_INFO.md)

开发源文件排版使用了 Prettier 3.6.2（MIT），未打包至运行网站。[发行记录](https://github.com/prettier/prettier/releases/tag/3.6.2)

### 已执行工作流的解析版本

构建与部署日志记录了下列实际执行的提交，包括上传 Pages 所使用的内部 artifact Action。[运行 48271268428](https://github.com/Wenjie-Tang/heritage-pattern-studio/actions/runs/48271268428)

- [actions/checkout · 11d5960a](https://github.com/actions/checkout/commit/11d5960a326750d5838078e36cf38b85af677262)
- [actions/setup-node · 49933ea5](https://github.com/actions/setup-node/commit/49933ea5288caeca8642d1e84afbd3f7d6820020)
- [actions/configure-pages · 983d7736](https://github.com/actions/configure-pages/commit/983d7736d9b0ae728b81ab479565c72886d7745b)
- [actions/upload-pages-artifact · 7b1f4a76](https://github.com/actions/upload-pages-artifact/commit/7b1f4a764d45c48632c6b24a0339c27f5614fb0b)
- [actions/upload-artifact · ea165f8d](https://github.com/actions/upload-artifact/commit/ea165f8d65b6e75b540449e92b4886f43607fa02)
- [actions/deploy-pages · d6db9016](https://github.com/actions/deploy-pages/commit/d6db90164ac5ed86f2b6aed7e0febac5b3c0c03e)
