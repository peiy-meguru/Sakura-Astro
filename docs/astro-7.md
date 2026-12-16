# Astro 7 架构与开发指南

本仓库以 **Astro 7 官方文档和公开 API** 为唯一框架依据。当前锁文件使用 Astro 7.5.1。核对版本时先查 [Astro 7 升级指南](https://docs.astro.build/en/guides/upgrade-to/v7/) 和[配置参考](https://docs.astro.build/en/reference/configuration-reference/)。官方在线文档会更新，请确认所用特性在锁定版本中已经稳定发布。

## 架构

遵循 [Astro 的设计原则](https://docs.astro.build/en/concepts/why-astro/) 和[群岛架构](https://docs.astro.build/en/concepts/islands/)，页面以内容为中心。构建时生成可直接阅读的 HTML，浏览器按页面加载需要的交互脚本。站点选择静态多页发布，文章、目录和分页链接在关闭 JavaScript 时仍可使用。

[项目结构](https://docs.astro.build/en/basics/project-structure/)中，`src/pages/` 是文件路由入口。`src/layouts/`、`src/components/` 和 `src/lib/` 是本项目为组织代码采用的目录约定。阅读一篇文章的生成过程，可以依次查看下列文件。

| 步骤     | 文件                                                    | 职责                                                                     |
| -------- | ------------------------------------------------------- | ------------------------------------------------------------------------ |
| 读取     | [content.config.ts](../src/content.config.ts)           | 定义文章和独立页面两个构建期集合，校验字段并解析本地图片。               |
| 筛选     | [posts.ts](../src/lib/posts.ts)                         | 排除草稿，按日期及标识稳定排序，为文章、分类、标签和归档提供同一组数据。 |
| 生成页面 | [posts/\[id\].astro](../src/pages/posts/%5Bid%5D.astro) | 枚举文章路径和相邻文章，通过仓储适配器取得 Astro 正文组件与标题列表。    |
| 组织文档 | [Site.astro](../src/layouts/Site.astro)                 | 输出文档头、导航和页脚，用默认插槽接收页面内容。                         |
| 增强阅读 | [Prose.astro](../src/components/Prose.astro)            | 设置正文排版，为代码块提供复制操作，并组合图片查看器。                   |

官方参考包括[页面](https://docs.astro.build/en/basics/astro-pages/)、[布局](https://docs.astro.build/en/basics/layouts/)与[组件](https://docs.astro.build/en/basics/astro-components/)。

## 内容与路由

- 按[内容集合指南](https://docs.astro.build/en/guides/content-collections/)使用 `defineCollection()`、`astro/loaders` 的 `glob()` 和 `astro/zod`。通过 `CollectionEntry` 获取类型，通过 [`astro:content`](https://docs.astro.build/en/reference/modules/astro-content/) 查询和渲染。
- 两组集合都设置 `retainBody: false`。[加载器](https://docs.astro.build/en/reference/content-loader-reference/)默认在同步时生成 HTML。搜索页在构建时从 `entry.rendered.html` 提取保留原始大小写的正文纯文本，写入 `data-search`。分类和标签单独输出到隐藏的 `data-topic` 元素中，查询命中时显示。文章页通过 `render(entry)` 取得 `Content` 组件与标题，再由 Astro 编译器渲染正文，让本地 Markdown 图片继续经过 `astro:assets` 处理。若改为延迟渲染，须同步调整索引生成方式。
- 按[静态路由指南](https://docs.astro.build/en/guides/routing/)使用 `getStaticPaths()` 枚举动态路径。`params` 表示 URL 参数，`props` 传递页面数据。首页通过 [`paginate()`](https://docs.astro.build/en/reference/routing-reference/) 生成分页和上下页地址，分类与标签共用 `listingPaths()`。`src/fetch.ts` 是 Astro 7 高级路由入口，本站使用默认文件路由。
- [TypeScript](https://docs.astro.build/en/guides/typescript/) 继承 `astro/tsconfigs/strict`。动态路由用 `satisfies GetStaticPaths` 检查返回值，以 `InferGetStaticPropsType` 推导页面数据。组件以 `Props` 描述输入，通过 `Astro.props` 和 `<slot />` 组合内容。

## 内容仓储与未来数据来源

页面通过 [`src/lib/posts.ts`](../src/lib/posts.ts) 读取统一的文章呈现模型。其下 [`PostRepository`](../src/lib/content/repository.ts) 定义异步读取已发布列表、文章、渲染正文和搜索文档的契约，当前实现由 [`astroPostRepository`](../src/lib/content/astro-post-repository.ts) 使用 Astro 内容集合提供。

这条边界让页面不直接绑定集合条目。若未来接入 CMS 或后端 API，可新增适配器并将远端数据映射到统一模型。当前 `getStaticPaths()` 与静态构建仍是项目选定的发布方式。若内容时效要求改为请求时读取，再结合 Astro 7 的输出模式、部署适配器、缓存与内容集合类型调整路由。不要为尚未存在的需求提前加入客户端数据框架或服务端依赖。

内容集合的构建期模式适合本地 Markdown 博客，并能保留 `astro:assets` 的图片处理。页面优先输出 Astro `Content` 组件。未来远程适配器若提供 HTML，应先校验数据模式并净化内容，再通过 `set:html` 输出。封面来源也应校验。任何数据库凭据和 API 密钥都只能由服务端运行环境读取。

Astro 7 升级指南列出了旧版转场内部 API 的移除情况。本站采用普通多页导航和浏览器原生跨文档转场 CSS，没有使用旧的 Astro lifecycle API 或客户端路由运行时。浏览器不支持转场时仍正常加载新页面。

## 模板、样式与交互

[astro.config.mjs](../astro.config.mjs) 设置 `trailingSlash: 'always'`，与站内链接和静态目录索引统一，并通过 `fonts` 注册数学字体。

- **模板**使用 Rust 编译器。正确闭合非空元素，保持合法的 HTML 嵌套。默认 `compressHTML: 'jsx'` 会移除跨行缩进，行内文字需要的空格留在同一行，或用 `{' '}` 显式表达。检查评论数、日期、标签等紧邻图标和链接的位置。
- **正文**使用默认的 [Sätteri Markdown 处理器](https://docs.astro.build/en/guides/markdown-content/)和 [Shiki 代码高亮](https://docs.astro.build/en/guides/syntax-highlighting/)。文章目录直接来自 `render(entry)` 返回的 `headings`。搜索页的 HTML 文本提取只在构建阶段执行。
- **样式**使用[组件作用域](https://docs.astro.build/en/guides/styling/)。基础排版和主题变量由布局引入，Markdown 生成的元素用正文容器限定 `:global()`。Vite 8 通过 Lightning CSS 压缩生产样式，因此要在正式构建中复查透明度、换行和响应式断点。
- **中日文字体**在布局中[导入 npm 包的样式](https://docs.astro.build/en/guides/styling/#import-a-stylesheet-from-an-npm-package)。[Noto CJK](https://github.com/notofonts/noto-cjk) 的简中和日文可变字体使用 Fontsource 提供的 `unicode-range` 分片。浏览器可跨页面缓存样式表，按文字和阅读偏好请求对应的 WOFF2 文件。
- **数学字体**按 [Astro 字体指南](https://docs.astro.build/en/guides/fonts/)用 `fontProviders.local()` 读取 [STIX Two Math](https://github.com/stipub/stixfonts) 的 WOFF2 文件。包内的默认样式限制了字符范围，无法覆盖公式中的希腊字母等符号。布局中的 `<Font>` 声明 `--math` 并保留系统数学字体回退，普通页面无需预加载公式字体。
- **图片**优先放入 `src/assets/`，使用 [`astro:assets`](https://docs.astro.build/en/reference/modules/astro-assets/) 的 `Image` 生成带尺寸的图片。按[图片指南](https://docs.astro.build/en/guides/images/)仅为首屏关键图设置 `priority`。`src/assets/blossom.svg` 同时提供浏览器标签页图标和页眉、页脚的樱花标志。标签页使用构建后的资源地址，页面内嵌 SVG 继承当前主题颜色。
- **交互**按[客户端脚本指南](https://docs.astro.build/en/guides/client-side-scripts/)使用普通 `<script>`，由 Astro 处理 TypeScript、打包并按页去重。每个壁纸区域独立绑定操作。唯一的 `is:inline` 脚本在首次绘制前恢复字体和纸张偏好，存储不可用时保留默认样式。

## 开发与验收

按[安装指南](https://docs.astro.build/en/install-and-setup/)准备受支持的 Node.js，使用 `npm ci` 复现锁文件。按[编辑器指南](https://docs.astro.build/en/editor-setup/)配置官方 Prettier 插件。静态检查和构建命令见 [README](../README.md#开发与格式整理)。

`astro dev` 和 `astro build` 会转译 TypeScript。仓库的 `npm run build` 在构建前显式执行 `astro check`。页面结构和视觉规则见[视觉复核](visual-review.md)，内容与远程数据接入步骤见[功能模块与数据源指南](features-and-data.md)。

本主题的无后台、无播放器、无站外资源请求以及示例内容匿名化属于项目范围。验证以仓库内的示例文章和资源为输入，无需外部站点、凭据或个人资料。
