# Sakura · Astro 7

一个以文字和插画为主的中文静态博客主题。在满屏风景中切换季节，沿时间轴翻阅手记，或从文章里的插图进入大图阅读。示例站点随仓库提供，可直接在本地运行。

![海湾上空的云层，站名上探出一只小白猫](docs/images/home.jpg)

[文章列表](docs/images/feed.jpg) · [文章阅读](docs/images/article.jpg) · [风景集灯箱](docs/images/gallery.jpg) · [手机目录](docs/images/contents.jpg) · [夜间引文](docs/images/quote.png) · [手机首页](docs/images/mobile.jpg) · [手机列表](docs/images/phone.jpg) · [Astro 7 架构与开发指南](docs/astro-7.md) · [设计方向与动效方案](docs/design-direction.md) · [视觉验收](docs/visual-review.md)

首页沿用 Sakura 的船锚和叶片，正文用成对引号标记引用，目录用圆点定位。滚动时，图文在到达视口前开始回弹，全程保持清晰。卡片入场用 520ms，栏目下划线在页内用 500ms 跟随，跨页时用 920ms 从原位置移到目标栏目。

## 快速开始

推荐使用与持续集成一致的 Node.js 24。最低要求为 Node.js 22.23.4 和 npm 9.6.5，Astro 不支持奇数主版本的 Node.js。进入仓库根目录后运行

```sh
npm ci
npm run dev
```

打开终端显示的本地地址。示例文章和图片已包含在仓库中，无需配置数据库或环境变量。

```sh
npm run build
npm run preview
```

将 `dist/` 的内容发布到静态站点根路径。站内链接和资源以 `/` 为基准，托管服务应支持目录索引和自定义 `404.html`。`preview` 只供本地检查。

## 浏览示例

| 页面                                                   | 可以尝试的操作                                                   |
| ------------------------------------------------------ | ---------------------------------------------------------------- |
| `/`、`/2/`                                             | 切换壁纸、向下浏览推荐、追加下一页。手机上可以左右滑动首屏。     |
| `/posts/spring/`、`/posts/coast/`、`/posts/starlight/` | 查看目录、打开插图、复制代码或文章链接、阅读相邻文章。           |
| `/archive/`、`/timeline/`                              | 展开月份，按日期、分类和标签浏览。                               |
| `/search/?q=海边`                                      | 在标题、摘要、正文、分类和标签中检索。空格分隔的词需要同时命中。 |
| `/gallery/`、`/links/`、`/bangumi/`                    | 用方向键浏览四幅插画，查看友人帐或按进度筛选剧集。               |
| `/about/`、`/guestbook/`                               | 了解站点，阅读留言板上的短笺。                                   |

![三张推荐图与交错排列的文章卡片](docs/images/feed.jpg)

## 写作和定制

编辑 [`src/site.ts`](src/site.ts) 调整站名、导航、推荐、壁纸和每页数量。`nameParts` 按语言拼出站名，`description` 设置首页简介，也是页面的默认描述。`wallpapers` 的第一项是默认场景，`notice` 留空时隐藏公告。插图放入 `src/assets/`，由 Astro 在构建期生成不同尺寸。图标使用本地 [Font Awesome 4.7](https://fontawesome.com/v4/icons/) 开源字体。

首页简介下方的社交链接由 `socialLinks` 配置，按数组顺序显示。每项的 `icon` 填图标名（省略 `fa-` 前缀），`label` 提供提示和无障碍名称，`url` 填目标网址，`color` 和 `daylight` 分别控制深色、浅色场景中的图标颜色。示例使用平台首页，点击后在新标签页打开。

`featured` 和 `friends` 的站内链接用向右箭头，指向其他网站的链接用右上箭头。追番页用 `shows` 配置海报和进度。`position` 对应海报的 `object-position`，例如 `9% 50%` 能保留画面左侧的主体。`watched` 为 0 时标为“想看”，等于 `total` 时标为“看过”，其余为“在看”。总集数不超过 24 时，进度条按集分段。

在 `src/content/posts/` 新建 `rain.md` 即可生成 `/posts/rain/`。使用不重复的文件名，日期用引号包裹，图片路径相对当前 Markdown 文件解析。以下示例可以直接保存。

```md
---
title: 雨后的小站
date: '2026-04-12'
description: 在雨停后等一班电车。
category: 旅行
tags: [海边, 散步]
cover: ../../assets/harbor.webp
bannerPosition: [18, 87]
thumbnailZoom: 1.45
alt: 海边车站上方的云层
format: post
---

雨停了，远处只剩下海浪的声音。
```

- `format` 支持普通文章 `post`、带横幅的 `image` 和短札 `status`。`comments` 可选，填写用于展示的字符串数组。
- 可选的 `bannerPosition` 控制文章横幅，以及归档、时光轴、搜索、分类和标签列表缩略图的取景。第一个数表示横向位置，第二个表示纵向位置，范围均为 0–100。`[18, 87]` 取景偏左下，`[70, 8]` 偏右上。未填写时，缩略图居中，横幅默认取 `[48, 53]`，860px 及以下取 `[28, 50]`。
- `thumbnailZoom` 可选，范围为 1–2，默认 1。它围绕取景点放大缩略图。搜索、分类和标签列表在 680px 及以下使用窄幅竖图，固定为 1 倍。这个倍率不影响首页大图、文章横幅和正文插图。
- 有两个及以上章节标题时自动生成目录。宽屏目录跟随阅读位置，窄屏可以从文章日期旁打开目录。关闭脚本后仍能使用正文前的章节链接。
- `draft: true` 将文章排除在发布列表、正文路由和搜索之外。存入公开仓库的草稿和资源仍可被读取。
- 分类和标签可包含文字、数字、下划线和连字符。归档及分类页在构建时自动生成。调整示例内容后检查推荐链接中引用的示例路径。
- 独立页面放在 `src/content/pages/`，需要 `title` 和 `description`。文件名应避开已有路由。字段定义见 [内容模型](src/content.config.ts)。

## 中文、日文与公式

全站默认使用本地 Noto Sans SC 和 Noto Sans JP。西文也优先使用这两款可变字体，缺失时回退到 Arial。桌面右下角和手机顶部的主题按钮都能切换字体，选择会保存在当前浏览器中。衬线模式下，中日文使用 Noto Serif SC 和 Noto Serif JP，西文优先使用 Georgia。全站普通文字和控件不小于 16 CSS px，衬线模式的中文正文至少为 17px，字重 500，并略微提高文字对比度。字体随依赖安装，生成的站点按需加载本地文件，加载失败时回退到系统字体。[字体许可](public/fonts/OFL.txt) 随站点一起发布。

- 写日文时用 `<span lang="ja">桜の季節</span>` 标明语言，日文汉字也会使用日本字形。站名按语言分段配置在 `src/site.ts` 的 `nameParts` 中。中日混排示例见 [关于页](src/content/pages/about.md)。
- Markdown 围栏代码块在构建时高亮。代码区可独立横向滚动，配色随夜间纸张切换。Windows 上优先使用系统等宽字体 Cascadia Mono 或 Consolas。
- 数学符号可写为 `<span class="math">∑</span>`。带分数、根号或上下标的公式使用原生 MathML，独立公式加 `display="block"`，见[星光手记](src/content/posts/starlight.md)。公式使用 STIX Two Math，切换阅读字体时保持不变。

## 代码组织

| 位置                    | 职责                                                                                                          |
| ----------------------- | ------------------------------------------------------------------------------------------------------------- |
| `src/content.config.ts` | 声明 Markdown 内容集合、字段校验和本地图片引用。                                                              |
| `src/lib/content/`      | 声明统一文章模型和仓储契约，由 Astro 内容集合适配器提供当前数据。                                             |
| `src/lib/posts.ts`      | 页面读取文章、正文、分类、标签和搜索文档的稳定门面。未来数据源可在适配器边界替换。                            |
| `src/pages/`            | 以文件路由生成静态 HTML。动态路由在构建期枚举，首页通过 `paginate()` 分页。                                   |
| `src/layouts/`          | 共享文档头、导航、阅读设置及分类列表布局。                                                                    |
| `src/components/`       | 各组件管理自己的标记、交互与局部样式。`src/styles/global.css` 提供全站排版、配色与 2px/4px/6px 的小圆角刻度。 |

## 运行边界

前端按公开界面的布局和行为独立实现。示例文章、留言及友人信息均为虚构，四幅风景、樱花图标和站名上的小猫为本项目绘制。全站无播放器组件、播放入口或音视频请求。追番页只展示剧集和进度。站点不包含后台、统计脚本或投稿接口。点赞只在当前页面生效。

页面仅在浏览器本地保存 `reading.font` 与 `reading.paper` 两项偏好。搜索在浏览器内筛选，查询词随站内 URL 进入浏览历史，也可能出现在托管服务的访问日志中。复制链接只取当前页面的域名和路径。

## 开发验证

```sh
npm run format:check
npm run verify
```

`npm run check` 单独执行类型检查。`npm run verify` 执行类型检查和生产构建。`npm run format` 用于统一代码格式。

[Astro 7 架构与开发指南](docs/astro-7.md) 说明内容、路由和组件如何协作，并列出各项设计的官方依据。[设计方向与动效方案](docs/design-direction.md) 记录博客定位、界面评估、动效覆盖和未来内容来源边界。[视觉验收记录](docs/visual-review.md) 包含测量条件、断点、已知差异和复查步骤。
