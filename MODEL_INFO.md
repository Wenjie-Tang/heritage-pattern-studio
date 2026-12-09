# 模型与推理说明

## 浏览器内可运行的神经模型

**织格 VAE · 24**（`wensheng-grid-vae-v1`）由本项目用 NumPy 2.3.5 在 CPU 训练，生成对象是对称几何格网。模型在 6,144 个原创合成二值单元上训练 80 轮，另留 512 个与训练集去重的验证单元，训练种子 21973。浏览器按用户种子抽取八维潜变量，再用训练得到的解码层计算 24 × 24 的格点概率。导出时可将这些概率映射到色板。页面使用纯 JavaScript 推理，发布的量化权重模块约 39.9 kB，不需要 GPU、外部推理服务或用户密钥。

训练指标和独立样本见[实验记录](docs/AI_EXPERIMENT.md)。留出集上第 80 轮的均值编码重建交叉熵为 0.31206，本指标仅衡量合成格网的重建。模型的训练样本中没有历史织物照片。它未学习历史语义、染织工序或专家偏好。生成卡片可以还原该模型、种子及后处理参数。[训练配置与日志](src/ai/training.json) · [模型权重](src/ai/weights.js) · [推理代码](src/ai/model.js)

## 参数化引擎

基础引擎以母题坐标、构图规则、周期、色板和种子计算矢量纹样。规则生成适合精确指定母题及画布属性；神经网格适合试验学习到的几何变化。设计需求文本中可识别的关键词由规则解析。二者均有独立的生成依据。项目自身的模型实验和当前参数化方案可作为课程成果，上游实验图版及训练报告仅作研究背景。

## 扩散模型和算力核查

| 备选能力 | 实际核查 | 本版取舍 |
| --- | --- | --- |
| 上游 FLUX / LoRA | 已核对 6 份训练 TOML、5 份 ComfyUI 图、12 份标签文件。训练图片目录仅有占位，压缩包无模型文件。FLUX.1-dev 官方仓库有访问条款，权重与使用条件独立于上游程序的 AGPL 许可。[模型卡及许可](https://huggingface.co/black-forest-labs/FLUX.1-dev) | 未部署 FLUX，未取得上游训练所得 LoRA，未复现上游模型结果。 |
| 浏览器扩散推理 | ONNX Runtime Web 提供 WASM 和 WebGPU 后端；MLC 有 WebGPU 编译部署研究。框架不能补齐训练权重，具体网络还需可导出的算子、内存及浏览器实测。[ONNX Runtime](https://onnxruntime.ai/docs/get-started/with-javascript/web.html) · [MLC 示例](https://github.com/mlc-ai/web-stable-diffusion) | 下载成本和移动端兼容性均需独立验收。本版交付小型本地神经网络，使基本 AI 推理可以直接随网站运行。 |
| Arrexel/pattern-diffusion | 作者提供 Diffusers 的文本编码器、UNet 与 VAE 文件，模型卡标注 Apache-2.0。资料针对通用重复印花，仓库未提供该上游壮锦 LoRA 或现成浏览器版。[模型卡](https://huggingface.co/Arrexel/pattern-diffusion/tree/89dbf0d25ec8621d880bfa07edf8275cb1e176d6) | 未下载、转换或托管该组权重。 |
| Hugging Face Spaces | 2026-12-09 查阅的官方文档将普通 Gradio/Docker 新建与付费计划挂钩。符合条件的免费个人账户可托管至多两个 ZeroGPU Space，包括已验证邮箱、账户超过 30 天且状况良好。共享 GPU 有用量限制和排队，免费算力还涉及休眠。[Spaces 说明](https://huggingface.co/docs/hub/spaces-overview) · [ZeroGPU 说明](https://huggingface.co/docs/hub/spaces-zerogpu) | 未取得项目专用的授权账户与配额，未借用第三方公共 Space，未开通付费套餐。 |
| LiblibAI / 独立 ComfyUI | 原始 Flask 程序先转发图片到第三方图床，再调用 LiblibAI 并查询任务。该链路依赖图床及推理服务凭据。部署自有 ComfyUI 还需可用后端、授权的模型文件及运行资源。[固定提交](https://github.com/Tastick0829/zhuangjin-pattern-ai/tree/1921e91cd501f68d46d3d5137d1ae13995a547ff) | 未连接已授权的在线扩散服务，没有课程项目的远端扩散推理成果。 |

静态主站发布 JavaScript 与模型文件。未来若接入有凭据的生成服务，需在独立服务器保管凭据、处理用户授权的输入并返回真实任务结果。第三方模型的训练内容、模型文件和适用许可需分别核实。
