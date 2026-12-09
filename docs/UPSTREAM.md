# 开源资源核查记录

核查日期为 2026-12-09。对主要项目逐项读取提交快照，并用 `git ls-remote` 核对公开仓库的 HEAD。候选项目使用仓库、作者模型卡、文件清单和能取得的许可文本评估。下表中的“核查”指实际达到的验证深度。未安装并运行候选项目，也未实测它们的画质、算力消耗或服务可用率。

## 主要参考项目

Tastick0829 的 [zhuangjin-pattern-ai](https://github.com/Tastick0829/zhuangjin-pattern-ai/tree/1921e91cd501f68d46d3d5137d1ae13995a547ff) 是本次研究的技术起点。本机提供的 `zhuangjin-pattern-ai-main.zip` 的 ZIP 注释与取回的远端 HEAD 均为 `1921e91cd501f68d46d3d5137d1ae13995a547ff`。本地附件 SHA-256 为 `18b6dd5162629f58dc24743ce2f31f805356568fe4a80da70a583a9c2f99d22a`。原项目以链接和固定提交保留来源，可单独获取上游历史。

| 位置 | 实际内容 | 对课程实现的影响 |
| --- | --- | --- |
| `app/server.py`、`requirements.txt` | Flask、Flask-Cors、Pillow、requests 等。实际实现图片验证、向外部图床传图、签名调用 LiblibAI 和查询任务状态。模型推理发生在远端。 | 未移植，不公开转存访客内容，不将外部凭据放入前端。 |
| `app/app_minimal.py` | 接受文件并保存；“生成”分支仅拼接文件名，没有写入生成图。 | 该分支不能用于证明完成生成推理。 |
| `app/templates/index.html`、`source-html/` | 完整模板中存在上传、生成、轮询和用于杯、袋、笔的 Canvas 合成分支，以及产品 PNG 下载入口。早期原型中还有外站图片。 | 参考从纹样到产品的应用场景，独立绘制轮廓与蒙版，未复制原模板和外链图。 |
| `training/` | 附 6 份训练配置；最终 TOML 指向 FLUX 的 UNet、文本编码器、VAE 和本机数据路径。 | 用于了解训练路线。配置本身不能运行推理。 |
| `workflow/comfyui/` | 共 5 份节点图，包括 AnythingV5 文生图、两种图生图、FLUX 杯图及一个 LoRA 变体。图中可见模型名、图像名和外部节点依赖。FLUX 杯图用到 UNet、双文本编码器、VAE。 | 仅记录架构；没有把界面节点图误当可直接 POST 的 ComfyUI API prompt。 |
| `prompts/captions/`、`dataset/` | 有 12 份英文标签文本，`dataset/` 中只有 `.gitkeep`。没有训练权重。 | 未复制提示词文件，未声称恢复了上游数据集或模型。 |
| `docs/01–06`、`paper/` | 说明文件讨论目标、数据、训练、节点、Web 接口和密钥。`paper/` 实际包含论文、历史图版和构建脚本。README 关于论文未随库发布的说法与快照内容存在差异。 | 未公开论文、图版、上游样例或个人信息。上游实验归原作者，未用于本项目的测试计数。 |

根 `LICENSE` 是 GNU Affero General Public License v3。作者说明程序、训练配置、提示词和工作流采用 AGPL-3.0，并单列图片、论文和其他成果的权利。本次未复制这些代码或文件。若后续引入 AGPL 代码，应保留著作权及许可证文本，核对衍生作品分发和网络服务相应源代码义务。[原项目说明及许可](https://github.com/Tastick0829/zhuangjin-pattern-ai/blob/1921e91cd501f68d46d3d5137d1ae13995a547ff/README.md) · [AGPL 原文](https://github.com/Tastick0829/zhuangjin-pattern-ai/blob/1921e91cd501f68d46d3d5137d1ae13995a547ff/LICENSE)

## 候选资源

| 资源与核查快照 | 许可与可运行性证据 | 实际采用 |
| --- | --- | --- |
| [137-56/work_for_jingsai · 70828e87](https://github.com/137-56/work_for_jingsai/tree/70828e87ceb362eeddc27b517325f87517509024) | README 描述检索、组合及来源卡，并单列其从 Wényàng 引入的图片/文字与数据结构许可。本次未核实覆盖全仓自有程序的独立许可，未运行其服务器。 | 阅读元素层与生成图层溯源的研究思路；未复制实现、数据或图像。 |
| [dososo/chinese-traditional-patterns · 64dccd20](https://github.com/dososo/chinese-traditional-patterns/tree/64dccd203a5cde5514eeda1096052c7b9bb69663) | BLCaptain（爆裂队长NEXT）项目。代码与数据结构适用 MIT；纹样图像和文案由项目标为 CC BY-NC 4.0。实际核对 README 与根 LICENSE 的适用范围。 | 未导入卡片和文字。 |
| [BaoWenwen/Traditional-Pattern-Dataset · 54c57637](https://huggingface.co/datasets/BaoWenwen/Traditional-Pattern-Dataset/tree/54c576378f8c97322c346546602808e8e5707b4d) | 实际存在图像、标注、统计和数据卡。数据卡标注 CC BY-NC 4.0。数据集面向广义中国纹样，具体图像出处要逐条核查。 | 未训练、未重分发。 |
| [Arrexel/pattern-diffusion · 89dbf0d2](https://huggingface.co/Arrexel/pattern-diffusion/tree/89dbf0d25ec8621d880bfa07edf8275cb1e176d6) | 作者 Alex Reid，模型卡标注 Apache-2.0。基于 Stable Diffusion 2 架构的通用重复图案模型，列表中有 Diffusers 组件和权重。没有对应壮锦专用的浏览器推理包。 | 仅评估，未下载权重或调用服务。 |
| [ComfyUI · c43d1de3](https://github.com/Comfy-Org/ComfyUI/tree/c43d1de3ed96be7a556a6d97aa6cba85b5e86065) | 原仓库现归 Comfy-Org，主程序根许可为 GPL-3.0。节点推理环境需安装 Python、相应组件和模型。 | 参考服务边界，未打包程序和节点。 |
| [lllyasviel/ControlNet · ed85cd1e](https://github.com/lllyasviel/ControlNet/tree/ed85cd1e25a5ed592f7d8178495b4483de0331bf) | 核对根许可 Apache-2.0。项目描述通过额外空间条件控制扩散，使用还依赖底模、控制模型和运行时。 | 未采用代码和权重。 |
| [tencent-ailab/IP-Adapter · 62e4af9d](https://github.com/tencent-ailab/IP-Adapter/tree/62e4af9d0c1ac7d5f8dd386a0ccf2211346af1a2) | README 和固定提交可读取，介绍扩散模型的图像提示适配器。本次未取得可确认覆盖所有拟用内容的仓库许可文本，具体权重需独立判断。 | 未采用代码和权重。 |
| [mlc-ai/web-stable-diffusion · 96b685a7](https://github.com/mlc-ai/web-stable-diffusion/tree/96b685a78514cfb7783a7cbc6888d59de6a248a7) | 根许可 Apache-2.0。README 描述模型编译和 WebGPU 推理，需另备模型资产，设备和浏览器需支持 GPU 路径。 | 作为浏览器推理可行性的技术背景；本版自训 VAE 使用独立 JS 解码，未打包 MLC。 |
| [black-forest-labs/FLUX.1-dev · 45d95c49](https://huggingface.co/black-forest-labs/FLUX.1-dev/tree/45d95c497444bbaebe766e1528792fc9158c0c3a) | 官方模型仓库的访问为 gated，模型卡的许可字段为 other，含独立 `LICENSE.md`。下载与部署需另行核对具体许可条件。 | 未接受许可、下载或分发权重。 |

所有引用与选型均针对固定提交或文中注明日期的官方文档。本项目自制的样本、权重和推理证据参见[模型说明](../MODEL_INFO.md)。
