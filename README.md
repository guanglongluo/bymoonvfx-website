# 乘月文化 ByMoonVFX 官网

这是一个可直接运行、可免费部署的静态 CG/VFX 工作室官网模板。包含中英文切换、响应式导航、作品分类筛选、项目详情弹窗、Showreel 视频弹窗。

## 本地预览
1. 解压网站文件。
2. 用 VS Code 打开文件夹。
3. 使用 VS Code 的 Live Server 插件打开 `index.html`；也可以在支持本地静态页面的浏览器环境中预览。
4. 网站不需要 Node.js、数据库或构建步骤。

## 替换正式作品
- 首屏 Showreel：把正式视频命名为 `showreel.mp4`，放入 `assets/` 文件夹。
- 首屏封面：替换 `assets/hero-poster.svg`，建议使用 1920×1080 JPG/WebP。
- 项目图片：替换 `assets/project-01.svg` 至 `project-06.svg`，并保持文件名；建议图片比例约 1.62:1，优先 WebP/JPG。
- 工作室图片：替换 `assets/studio.svg`。
- 项目名称、分类、年份、描述和图片路径：编辑根目录 `projects.js` 中的 `PROJECTS` 数组。
- 商务邮箱：在 `index.html` 搜索 `hello@bymoonvfx.com`，替换为实际邮箱。

## 添加项目
在 `projects.js` 的 `PROJECTS` 数组中复制一项并修改字段：
- `id`：唯一 ID
- `title`：英文标题
- `zh`：中文标题
- `category`：`game` / `film` / `series` / `cg`
- `type`：作品类型标签
- `year`：年份
- `image`：图片相对路径
- `desc`：项目介绍
- `services`：项目制作内容标签

## 免费部署
### Cloudflare Pages（推荐）
1. 注册 Cloudflare 账号。
2. 将本文件夹上传到 GitHub 仓库。
3. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git。
4. 选择仓库；Framework preset 选 `None`，Build command 留空，Output directory 填 `/` 或项目根目录。
5. 部署后获得 `*.pages.dev` 免费子域名。

### GitHub Pages
1. 将网站文件推送到 GitHub 仓库。
2. 仓库 Settings → Pages。
3. Source 选择 Deploy from a branch，选择 `main` 和 `/root`。
4. 保存后等待生成网站地址。

## 注意
- 当前项目图片为原创抽象占位图，不代表真实商业项目。
- 当前 `assets/showreel.mp4` 未附带视频文件。请放入自己的 Showreel，否则视频弹窗会显示空播放器；首屏会自动使用 CSS 视觉背景。
- Google Fonts 需要联网加载；离线时会自动使用系统字体。
- 大型视频建议放在支持视频流媒体的托管平台，再用播放器嵌入，避免静态托管流量超限。
