# 按需启用功能与接入数据源

## 总开关

在 [`src/config/features.ts`](../src/config/features.ts) 修改构建期功能配置。关闭项不会提供相应页面或交互入口。

| 配置组       | 可选功能                                                                       |
| ------------ | ------------------------------------------------------------------------------ |
| `home`       | 全屏 Hero、精选内容、壁纸切换、最新文章入口、社交链接                          |
| `site`       | 顶栏、页脚、返回顶部                                                           |
| `appearance` | 纸张主题、正文字体切换                                                         |
| `pages`      | 归档、关于、分类、标签、时光轴、追番、风景集、友链、留言板、搜索和远程动态列表 |
| `article`    | 文章目录、阅读进度、图片查看、代码复制、标签、分享、上一篇/下一篇              |
| `comments`   | GitHub 讨论区评论，默认关闭                                                    |
| `likes`      | 外部 JSON API 喜欢按钮，默认关闭                                               |

按需将 `src/config/features.ts` 中的对应布尔值改为 `false`。关闭页面模块后不会生成对应路由，导航与其他站内链接会同步更新。关闭 Hero 的壁纸切换时仅构建默认壁纸。纸张与字体偏好关闭后，工具面板会移除对应控件，也不会从浏览器恢复该项旧偏好。关于页和留言板是 Markdown 页面，文件仍可留在 `src/content/pages/`，关闭开关后不会生成对应地址。若以后增加页面模块，在 `src/components/modules/` 放置模块组件，在 `src/pages/[page].astro` 登记模块、路由开关，并在 `src/site.ts` 中配置导航或首页推荐入口。新入口要遵守同一个开关，避免关闭路由后留下失效链接。

## 添加静态内容

文章放在 `src/content/posts/<slug>.md`，复制 [`docs/templates/post.md`](templates/post.md) 并替换标题、日期、分类、标签、封面与正文。封面文件放在 `src/assets/`，由 Astro 在构建时检查和处理。分类与标签的取值规则见 [`src/content.config.ts`](../src/content.config.ts)。

少量独立页面放在 `src/content/pages/<slug>.md`，复制 [`docs/templates/page.md`](templates/page.md)。文件名生成页面路径，例如 `about.md` 对应 `/about/`。标题和描述是必填项。添加文件前，确认没有与已启用模块冲突的路径。分类和标签由文章数据自动生成，不需要再手写页面。

## 在静态站点上显示实时动态

1. 把 [`feed.md`](templates/feed.md) 复制到 `src/content/pages/updates.md`，启用 `features.pages.remoteFeeds`。默认关闭时，页面只展示静态正文。
2. 在 `public/updates.json` 保存下面的示例，然后打开 `/updates/`。新页面可以在 `src/site.ts` 的 `menu` 数组中加入 `{ label: '近况', icon: 'rss', url: '/updates/' }`。
3. 接入真实数据时，将 Markdown 顶部的 `feed` 换成公开 HTTPS 地址或站内绝对路径。外部接口须允许站点跨域读取。地址会进入公开页面，切勿填入令牌。删除 `feed` 即可单独停用该页面的动态列表。

```json
[
  { "title": "海边的春天", "description": "四月的第一张明信片。", "url": "/posts/spring/" },
  { "title": "写作计划更新" }
]
```

浏览器在打开页面时请求 JSON，无需服务器适配器。列表按接口顺序最多显示 50 项，`title` 为必填非空字符串，`description` 和 `url` 可省略。文字按纯文本展示，请求不携带 Cookie。失败或超过 10 秒可手动重试。禁用脚本时仍能读静态正文。需要鉴权或搜索引擎索引的内容请改用下节的服务端方案。参阅 [Astro 数据获取指南](https://docs.astro.build/en/guides/data-fetching/)。

## 连接远程文章内容

当前主题使用 Astro 7 构建时内容集合和静态路由，数据源实现位于 `src/lib/content/astro-post-repository.ts`。页面依赖 `PostRepository` 和稳定的 `Post` / `PostBody` 模型。接入 CMS、数据库或 API 时，保留这个页面边界，在 `src/lib/content/` 新增适配器，把外部字段映射并校验成统一模型，再让 `src/lib/posts.ts` 使用该适配器。API 密钥只从构建或服务器环境读取，不写进源码、Markdown、公开配置或浏览器脚本。

按数据更新频率选取 Astro 7 的内容加载方式。

- 更新不频繁、能随站点一起重新构建的数据，使用构建时内容集合与 build-time loader。它保留预渲染、数据缓存和图片优化，更适合本博客的文章内容。
- 需要每次请求都读取的新鲜数据，使用 Astro 7 的 live collection。创建 `src/live.config.ts`，用 `defineLiveCollection()` 注册 loader 与可选 schema，通过 `getLiveCollection()` 或 `getLiveEntry()` 读取。主题目前没有 live loader，也没有服务器 adapter。
- 将动态文章改为请求时渲染，需要按目标托管平台添加 Astro adapter，并为指定路由设置 `export const prerender = false`。如果大部分页面都要动态渲染，再考虑 `output: 'server'`。保持其他页面预渲染能减少服务器依赖。Live collection 本身需要支持 on-demand rendering 的 adapter。

当前文章路由在构建时调用 `getStaticPaths()`，不能只换数据仓储便自动变成请求时页面。迁移动态文章时，还需改为读取 `Astro.params`，处理缺失条目和上游故障，并为服务端响应设置合适的缓存。数据库访问放在服务端适配器，远端 HTML 通过可信渲染或净化后再输出。远程图片应检查协议和允许来源。数据源调整前查阅 [Astro 内容集合指南](https://docs.astro.build/en/guides/content-collections/)、[Live Loader API](https://docs.astro.build/en/reference/content-loader-reference/) 和[请求时渲染指南](https://docs.astro.build/en/guides/on-demand-rendering/)。

## 可选评论

评论开关和供应商参数在 `features.comments`。默认供应商是 Giscus，但 `enabled` 默认为 `false`，因此站点不会加载评论供应商脚本。

使用 Giscus 时，在目标 GitHub 仓库启用 Discussions、安装 giscus App，然后在 [giscus 配置页](https://giscus.app/)选择仓库和讨论分类。把生成的仓库名、仓库 ID、分类名、分类 ID、主题和语言填写到 `features.comments.giscus`，最后将 `enabled` 设为 `true`。访客通过 GitHub 授权参与，讨论内容由 GitHub Discussions 保存。

Utterances 使用 GitHub Issues。把仓库设为公开，按 [Utterances 文档](https://github.com/utterance/utterances)安装应用，再配置 `repo`、`label` 和 `theme`，并设定 `provider: 'utterances'`。两个供应商都按文章路径对应远端讨论内容。请确认目标仓库权限、隐私说明和主题设置符合站点需要。

## 可选喜欢按钮

喜欢功能默认关闭。启用前，在 `features.likes.endpoint` 设置 HTTPS API 地址，再将 `enabled` 设为 `true`。当前组件向端点附加文章相对路径参数 `path`，要求服务器实现下列协议。

| 操作     | 请求                                    | 返回 JSON                       |
| -------- | --------------------------------------- | ------------------------------- |
| 读取状态 | `GET <endpoint>?path=/posts/<slug>/`    | `{"count": 12, "liked": false}` |
| 设为喜欢 | `PUT <endpoint>?path=/posts/<slug>/`    | 返回更新后的 `count` 与 `liked` |
| 取消喜欢 | `DELETE <endpoint>?path=/posts/<slug>/` | 返回更新后的 `count` 与 `liked` |

`count` 必须为非负整数，`liked` 必须为布尔值。接口应自行处理重复请求、来源验证、滥用限制和存储。静态主题不附带数据库、登录或点赞后端，也不保存访问者身份。若不准备维护 API，就让该功能保持关闭。

## 官方与项目参考

- [Astro 7 内容集合与 Live Collections](https://docs.astro.build/en/guides/content-collections/)
- [Astro 7 内容加载器 API](https://docs.astro.build/en/reference/content-loader-reference/)
- [Astro 7 请求时渲染与 adapter](https://docs.astro.build/en/guides/on-demand-rendering/)
- [Giscus 官方项目](https://github.com/giscus/giscus)
- [Utterances 官方项目](https://github.com/utterance/utterances)
