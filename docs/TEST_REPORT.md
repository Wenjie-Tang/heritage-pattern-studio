# 实际测试报告

测试日期为 2026-12-09。使用空白浏览器上下文分别访问本地生产构建与公开 GitHub Pages，在 Chrome 158.0.8127.108 中通过真实控件完成设计和下载。

## 结果

| 范围 | 实际操作及结果 |
| --- | --- |
| 构建和审查 | 安装锁定依赖，TypeScript checkJs 通过，Node 八项自动测试通过，npm 安装时的安全审计报告 0 项已知漏洞。使用受控项目目录，扫描未发现常见密钥格式、私钥头部、个人主目录字符串或个人联系信息。 |
| 图鉴与导航 | 未登录访问首页，切换标本，遍历导航，刷新工作台深链接，按「蝶」搜索并筛选动物类，查看、收藏和检索收藏条目。 |
| 确定性与调整 | 菱形、传统高对比色、种子 2681；锁种两次生成得到相同 SVG。改换条带构图得到不同 SVG，再回到四方连续切换 3×3 与 5×5 校样。对 3×3 校样中相隔一个重复周期的两个区域进行逐像素比较，平均通道误差低于程序设定的 4/255 容差。替换色块后实时更新，撤销、重做恢复对应图面。 |
| 规则导出 | 下载 2048 × 2048 PNG，核验 PNG 标志和尺寸；SVG 含真实路径、无嵌入图像；导出 JSON 后回导，并下载含纹面及设计参数的说明卡。 |
| 文创完整链路 | 从当前纹样进入帆布包模板，改变缩放后实际图案变化，下载 1024 × 1024 产品 PNG。八种模板另有独立坐标变化测试。 |
| 作品与历史 | 保存命名方案、刷新作品库、收藏、载入历史；生成四种变体并从缩略图回载。识别支持的关键词，无匹配时显示手动选择提示。 |
| AI | 从工作台切换本地 VAE，在浏览器实际推理 377 与 731 两个种子，输出不同。保存 731 的 PNG 与参数，验证位图模式导出入口。远程 FLUX 显示未连接。 |
| 手机与网络 | 390 × 844 CSS 像素视口，检查页面宽度、菜单及产品切换。本地与公网链路均检验控制台、脚本异常和同源 HTTP 错误。 |
| 课程素材 | 浏览器截图覆核后调整桌面生成按钮、手机引擎框宽度。12 套规则设计另用 SVG 重生成和 PNG 解码逐套核对。二维码以独立解码器验证。 |

## 证据

[公网实测记录及各下载文件 SHA-256](verification/public-e2e.json) · [本地实测记录](verification/local-e2e.json) · [公网 VAE 实际输出](verification/vae-seed-731.png) · [对应参数](verification/vae-seed-731.json) · [浏览器测试代码](../tests/browser.mjs)

[最终发布与公网验收 · 53ffd1f](https://github.com/Wenjie-Tang/heritage-pattern-studio/actions/runs/48274688221) · [首次上线流水线](https://github.com/Wenjie-Tang/heritage-pattern-studio/actions/runs/48269453001) · [含部署后公开浏览器验收的流水线](https://github.com/Wenjie-Tang/heritage-pattern-studio/actions/runs/48271268428) · [历次执行记录](https://github.com/Wenjie-Tang/heritage-pattern-studio/actions/workflows/pages.yml)

## 复测与范围

```shell
npm ci
npm run typecheck
npm test
npm run build
STUDIO_URL=https://wenjie-tang.github.io/heritage-pattern-studio/ npm run e2e
```

复测使用独立临时浏览器，导出文件默认保存在 .artifacts/qa，可用 QA_DIR 更换。会话自动关闭，不改动开发者平时使用的浏览器资料。手机验收使用 Chrome 响应式视口，尚未逐台实测不同版本的 iPhone、安卓手机或弱网运营商。报告中的 VAE 指标来自合成格网实验，无实物风格准确率或专家评分。
