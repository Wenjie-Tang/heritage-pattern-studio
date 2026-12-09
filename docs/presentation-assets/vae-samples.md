# 织格 VAE · 24 神经网络生成样本

六个图样来自本项目的 `wensheng-grid-vae-v1` 解码器。每个种子生成一组 24 × 24 的亮纱概率，按相同阈值和色板着色，放大为 480 × 480 像素 PNG。汇报时可将下方总览图插入 PPT，或打开单张观察各个种子的结果。

![六种种子的实际模型生成结果](../../src/ai/samples/contact-sheet.png)

| 种子 | 图片 | 种子 | 图片 |
| --- | --- | --- | --- |
| 101 | [下载 PNG](../../src/ai/samples/vae-101.png) | 522 | [下载 PNG](../../src/ai/samples/vae-522.png) |
| 233 | [下载 PNG](../../src/ai/samples/vae-233.png) | 731 | [下载 PNG](../../src/ai/samples/vae-731.png) |
| 377 | [下载 PNG](../../src/ai/samples/vae-377.png) | 848 | [下载 PNG](../../src/ai/samples/vae-848.png) |

[模型、色板、分级阈值与种子清单](../../src/ai/samples/parameters.json) · [实验记录与适用范围](../AI_EXPERIMENT.md) · [训练日志](../../src/ai/training.json)
