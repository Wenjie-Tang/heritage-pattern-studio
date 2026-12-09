# 静态部署

1. 使用 Node.js 22 与 npm，在仓库根目录运行 `npm ci`、`npm run typecheck`、`npm test`、`npm run build`。
2. `node scripts/serve.js dist` 后访问终端显示的地址。也可直接将 dist 的内容放在静态 HTTP 服务的一个子目录。浏览器 ES 模块需要 HTTP 或 HTTPS。
3. 在公开 GitHub 仓库的 Settings → Pages 中选择 GitHub Actions，默认分支为 main。推送触发 .github/workflows/pages.yml。依赖安装、类型检查、测试和构建成功后才上传产物。
4. 部署 job 仅申请 pages: write 和 id-token: write。查看 Actions 的部署 job 与 github-pages 环境，使用其返回的 HTTPS 地址验收。
5. 所有站内路径基于相对根目录。页面通过 #studio、#library、#lab 等片段导航；静态构建生成 404.html，未识别的片段提供返回首页入口。公开端的图像均内嵌或同源，不依赖外部跨域图片。
6. 新建无登录浏览器上下文，实际生成、调整、平铺、应用帆布包并下载。执行 `STUDIO_URL=https://实际域名/仓库名/ npm run e2e`。脚本使用 Chrome 稳定版，可设置 CHROME_PATH 覆盖路径。

GitHub 公开仓库可在 GitHub Free 使用 Pages，受平台容量和流量政策约束。[GitHub 官方说明](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) · [工作流与权限](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)。本站无推理托管费用。可选远程 ComfyUI 需另行配置授权服务器，本站默认仅加载本地模型。

