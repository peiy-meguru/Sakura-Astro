# 视觉博客的设计方向与实施记录

## 目标定位

这是一个以旅行、创作和日常观察为主题的现代个人博客。首屏用满幅海湾插画建立场景，右侧的站名、简介和社交链接沿同一条竖线排列。窄屏把文字移到画面中央。站名与栏目标题通过无衬线字形、字重和留白区分层级，季节感留给配图、色彩和场景动效。

照片和图形负责建立情境，标题与摘要帮助选择，正文负责完整表达，归档和分类支持回访。首页提供进入作品的线索，文章页保持舒适、连续的阅读宽度。

研究了两个独立出版实践。Maggie Appleton 的网站把视觉文章、主题索引和持续生长的笔记放在同一出版空间。她在站点说明中谈到自定义组件、插画、排版和交互可以与文字并用。Craig Mod 的网站把摄影和叙事文章结合，再通过作品目录呈现长期写作。这些案例适合作为创作方式的参照，不应直接复制其品牌风格或信息架构。

- [Maggie Appleton 的个人站点](https://maggieappleton.com/) 与[站点说明](https://maggieappleton.com/colophon)
- [Craig Mod 的个人站点](https://craigmod.com/) 与[网站更新随笔](https://craigmod.com/essays/hello_again/)

## 当前页面评估

### 已有优势

- 首页的全幅壁纸和季节切换先建立氛围，能够承载主题气质。
- 推荐图、错落文章卡片、风景集和正文插图构成多层视觉入口。
- 文章、归档、时间线、分类与标签共同支持按兴趣探索和沿时间回访。
- 正文已具备目录、代码复制、图片灯箱和相邻文章导航，适合图文混合阅读。

### 本轮调整

- 全站默认使用无衬线字形，场景编号使用正体等宽数字。读者仍可选择衬线模式，切换设备方向时保留偏好。
- 站名、社交链接和向下提示在窄屏上完整保留。放大默认字号时，先收紧场景名的字间距，保持文字尺寸。
- 文章卡片通过分类、日期、标题、摘要和操作的位置引导阅读。返回顶部和主题工具统一使用线性图标与小圆角。
- 导航随滚动方向收放。列表入场范围覆盖快速跳转时可能露出的卡片边缘，避免跳转后留下半透明的文字或图像。

## 设计原则

1. **先呈现作者与氛围。** 首页保留场景图、站名和一句中文简介，移动端按屏幕宽高调整字号与间距，并保留通往文章的提示。
2. **让图片参与导航。** 推荐图采用常驻渐变和标题，文章封面在触摸、悬停与键盘聚焦时都能辨识，正文插图可在灯箱中展开。灯箱背景随图像色彩过渡，竖屏风景集用缩略图和抬升动效标记当前选择，横屏将空间留给原图。
3. **保留编辑节奏。** 首页先精选、再按时间浏览，文章列表继续交错排版。归档和分类用于回看，不将页面改造成高密度新闻流。
4. **让阅读过程保持连贯。** 文章进度、目录跳转、正文插图进入视口和相邻文章浏览共同标示阅读位置，让文字与图像随阅读节奏自然展开。
5. **弹簧反馈贯穿交互。** 按压、抬升、抽屉、筛选和灯箱使用不同力度的弹簧回馈。位移和缩放明确表达操作结果，背景切换与淡入淡出保持平滑。
6. **让动效覆盖状态与内容。** 导航、主题、筛选、展开、阅读进度、图片和页面跳转均提供动态反馈；浏览器不支持某项效果时，内容和控件仍保持完整。
7. **用小圆角和分层阴影塑造质感。** 控件、标签和卡片按层级分别使用 2px、4px、6px 圆角。阴影结合贴近边缘的接触层、较柔和的投影与主题色环境光，悬停或聚焦时再提升，不给每个元素同样的厚重阴影。友人帐的方图使用 6px 圆角，色板和时间轴标记保留圆形。
8. **让导航退到内容之后。** 桌面导航从 68px 高度随滚动渐缩至 58px，手机从 58px 渐缩至 52px；滚动下行时收起，上行和键盘聚焦时恢复。滚动时间线不可用时保留原有状态切换。
9. **所有页面维持清晰的中日文阅读尺寸。** 全局文本与控件设置 16 CSS px 下限，正文使用 16–17px 或更大，并继续响应用户默认字号。MathML 公式由排版规则控制，上下标属于公式排版，不按普通文本下限检查。
10. **以轻快纸色承载文章，以深蓝夜色延续阅读。** 白、奶油、粉、薄荷、晴空、点阵与方格保留明亮纸感，夜间纸色选深海蓝。正文颜色在有纹理的表面上维持清晰；樱桃红强调导航和标题，海青负责可操作控件，春景插画继续使用浅天蓝和柔和樱花粉。不同用途的颜色分别设定，维持色板的清晰层次。

文章卡片按分类与日期、标题、摘要、操作分层。分类与日期用短线隔开，阅读和评论入口位于末行。列表、阅读页和时间线统一使用等宽数字显示完整日期，保留原始 ISO 日期供浏览器解析。

## 动效覆盖与实现

| 区域             | 反馈                                     | 实施方式                                                             |
| ---------------- | ---------------------------------------- | -------------------------------------------------------------------- |
| 首页             | 壁纸切换淡入、社交链接轻抬、滚动提示轻摆 | 保留原有壁纸轮换，移动端显示作者区和提示                             |
| 推荐图与文章卡片 | 卡片轻抬、封面缓慢缩放、标题常驻         | 小幅 `transform` 和阴影反馈，键盘聚焦与悬停保持一致                  |
| 文章和搜索列表   | 进入视口时短距离显现                     | 优先使用 CSS 单次触发，其余浏览器由共享观察器触发同一段弹簧动画      |
| 画廊与友人卡片   | 轻抬和图片微缩放                         | 以照片查看为主，不使用长距离旋转                                     |
| 阅读操作         | 点赞图标短暂弹性回馈，主题色块按压       | 动效只作用于图标或小控件，结果仍通过文字、颜色与 `aria-pressed` 表达 |
| 灯箱、移动抽屉   | 轻微缩放或滑入                           | 用于明确的界面状态变化                                               |
| 页面跳转         | 封面与标题随页面跳转移动和缩放           | 使用浏览器原生跨文档 View Transition CSS。没有支持的浏览器照常跳转   |

动效研究聚焦三类浏览器原生能力。CSS `linear()` 可以用一条可复用曲线表达弹簧过冲，并为旧浏览器保留 `cubic-bezier()` 回退。CSS Scroll-Driven Animations 让首屏离场和阅读进度跟随滚动位置。文章卡片与插图进入视口后按时间播放，停止滚动仍能走完动画。`@starting-style` 配合 `display`、`overlay` 的离散转场，可让原生对话框完整播放进入与退出动画。

首页的全屏 Hero 使用分层氛围光晕、低对比颗粒和轻微色彩混合来塑造景深。光晕只改变背景光线，不把内容包成玻璃卡片。细颗粒使用 `soft-light` 混合，保留壁纸纹理和纸张气质。Hero 绑定 View Timeline，向下滚动时按顺序缩小、失焦并淡出，让精选内容自然接续；不支持滚动时间线的浏览器仍保留完整首屏和正常文档流。栏目标题直接呈现名称，依靠留白、字重和字号划分层级。原创 SVG 海岸小景仅出现在 404 页。根据所选纸色，阳光、飞鸟与暮色帆船渐变为弯月、星光与深蓝山影；船身在较慢的 12 秒循环内轻轻摆动。明亮背景过渡到内容区时保留柔和粉色和青色漫射色光，页面本身继续维持明亮纸张，不在每个栏目叠加实体玻璃卡片。

标题与说明在不同壁纸上的可读性由随场景明暗变化的羽化遮罩维持，手机和桌面分别调整光晕范围。

实现主要动画时使用 `transform`、独立 `translate` / `scale` 与 `opacity`，为首页标题、文章和搜索列表入场、图像、筛选状态、导航菜单、主题工具、阅读进度和长文内容建立对应反馈。导航在支持 CSS Scroll-Driven Animations 的浏览器中按 120px 滚动区间连续缩小，较旧浏览器继续使用 JavaScript 滚动状态和高度转场。滚动时间线明确设置 `animation-duration: auto`，避免样式压缩把时间线并入动画简写后导致浏览器丢弃规则。原生 `details::details-content` 统一承担归档、主题工具和评论的高度与透明度过渡。弹簧用于开合、按压和抬升，透明度维持平滑变化；灯箱对话框保持视口定位，弹簧缩放作用在图像而非对话框本身；跨页使用浏览器原生 View Transition。

圆角采用明确的 2px、4px、6px 小圆角刻度，避免让 `border-radius` 变成统一的大胶囊外观。USWDS 与 VA Design System 都提供 2px、4px、8px 的圆角刻度；VA 分别将其用于小控件、按钮及交互元素、模态框。6px 是本站按视觉审阅增加的卡片档位，并不属于这两套系统的原生 token。详见[USWDS 边框工具](https://designsystem.digital.gov/utilities/border/)与[VA 边框令牌](https://design.va.gov/foundation/design-tokens/border)。本站将 2px 用于内联代码等微型表面，4px 用于控件和小型表面，6px 用于图片、卡片与面板。色板和时间轴点继续用圆形。这里使用广泛支持的 `border-radius`；MDN 的 `corner-shape` 用于非圆弧角造型，本项目目前不依赖它，以确保回退简单。导航收缩参考 Chrome 的渐进式滚动驱动示例，并保留现有隐藏、显现和键盘聚焦逻辑。阴影、字体下限与留白均按本博客的阅读内容和插画比例确定，属于项目设计决策。

技术依据包括 [MDN `border-radius` 参考](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/border-radius)、[MDN `corner-shape` 参考](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-shape)、[Chrome 的滚动收缩导航指南](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-atoms/shrinking-header-on-scroll)、[WCAG 2.2 文本缩放说明](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html)、[CSS `linear()` 参考](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/easing-function/linear)、[Chrome 的物理缓动建议](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/physics-based-easing)、[Chrome 的滚动驱动动画指南](https://developer.chrome.com/docs/css-ui/scroll-driven-animations)、[MDN 的时间线范围说明](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations/Timeline_range_names)和 [MDN 的对话框进入和退出转场说明](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog)。

### 时间线与归档的图文节奏

时间线在文章文字旁使用小幅封面图，让主题色彩和场景成为时间索引的一部分。缩略图保持轻量横幅比例，不包成独立的大卡片，也不打断日期与标题的纵向主线。窄屏缩短文字列并降低缩略图宽度，极窄视口仍保持页面无横向溢出。封面来自已校验的本地文章集合，经 Astro `Image` 构建优化并为缩略图提供对应的 `sizes`，同时沿用延迟加载。相邻标题和摘要已经提供链接语义，封面作为重复信息以空 `alt` 隐去，避免屏幕阅读器重复朗读。参考 [Astro 图片指南](https://docs.astro.build/en/guides/images/)的优化与响应式图片功能，以及 [MDN 图片参考](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img)的装饰图片替代文本建议。

归档继续按月份提供紧凑索引，每篇文章增加轻量封面、日期、标题和摘要。桌面端展示摘要以辅助挑选，窄屏收起摘要并保留缩略图和日期。归档封面使用同一套 Astro 响应式图片组件，按照实际缩略图尺寸提供候选资源并延迟加载；日期和标题保留明确文字层级。条目采用 4px 小圆角与克制的悬停抬升，让图像形成连续的视觉线索，而不把归档列表拆成厚重卡片。

栏目标题、文章、插图和引用优先使用 CSS 的 `play-once`，其余浏览器通过一个共享的 `IntersectionObserver` 启动相同的 1080ms 弹簧动效。标题旁的细线同步展开，历时 1320ms。进入视口后解除观察，返回同一位置时不重播。增量分页也沿用此规则。无脚本时支持视口时间线的浏览器仍能按滚动距离展现内容，其余环境直接显示。首屏和入场元素不参与滚动锚定，防止浏览器在动画中自行改变滚动位置。搜索页先筛选结果，再读取动效样式，避免 WebKit 在跨页转场中捕获错误的列表布局。

滚动显现和延迟图片都依赖视口与用户滚动状态。视觉审查会逐屏滚过页面、等待字体和图片完成后再采集整页截图，避免把尚未触发的入场状态误判为最终色彩或对比度问题。页面快速跳转时，导航可能已经收起。[视口时间线](https://drafts.csswg.org/scroll-animations/#view-timeline-inset)的触发范围向上扩展 46px，覆盖卡片入场的最大位移，避免元素停在顶部的半透明起始帧。滚动触发和滚动驱动动画的差异参见 [MDN 动画触发指南](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Animation_triggers/Using_scroll-triggered_animations)。

## Astro 7 实践与未来内容来源

Astro 7 的采用以锁定的 Astro 7 依赖和官方 v7 指南为准。博客当前内容更新频率适合在构建时读取本地 Markdown，继续使用内容集合、模式校验、静态路由和本地图片优化。Astro 官方将构建时集合推荐给相对稳定、重视预渲染和图片处理的内容站点。实时集合适合内容必须即时更新且可以接受请求期开销的情况。

- [Astro 7 升级指南](https://docs.astro.build/en/guides/upgrade-to/v7/)
- [内容集合指南](https://docs.astro.build/en/guides/content-collections/)
- [内容加载器参考](https://docs.astro.build/en/reference/content-loader-reference/)
- [静态路由指南](https://docs.astro.build/en/guides/routing/)
- [图片指南](https://docs.astro.build/en/guides/images/)
- [客户端脚本指南](https://docs.astro.build/en/guides/client-side-scripts/)
- [Astro 7 的 Markdown 处理说明](https://docs.astro.build/en/guides/markdown-content/)
- [Astro 的 View Transitions 指南](https://docs.astro.build/en/guides/view-transitions/)，说明原生跨文档转场和 Astro 客户端路由各自适用的场景
- [Astro 关于零 JavaScript View Transitions 的说明](https://astro.build/blog/future-of-astro-zero-js-view-transitions/)

当前使用 `src/content.config.ts` 定义并校验构建期文章集合，文章路由在构建期枚举。封面放在 `src/`，由 `astro:assets` 生成合适尺寸和元数据。交互按页面使用普通脚本渐进增强，不启用客户端路由，也不把静态阅读依赖到浏览器 JavaScript。

页面使用 `src/lib/posts.ts` 这个稳定门面，内部由 `src/lib/content/` 中的 `PostRepository` 契约和 Astro 集合适配器提供数据。将来接入后端或 CMS 时，可以新增适配器，把远端记录映射成统一的 `Post`、`PostBody` 和 `SearchDocument`，再调整门面所选的数据来源。页面组件仍依赖这些呈现模型，而不是 Astro 集合条目或某个后端 SDK。

这只是前端的数据边界，目前仍由本地集合提供数据，没有加入 API、账号、登录或后台。未来是否在构建时取数、改为请求期渲染或使用实时集合，应由内容时效、部署环境和缓存策略决定。请求凭据留在服务端；远端封面来源应经过允许来源校验；远端正文 HTML 在进入 `set:html` 前必须经过可信渲染或净化。集合模式和统一模型持续校验可显示的数据形状。

Astro 7 升级指南移除了部分旧的 Astro 转场内部 API。这里使用浏览器原生跨文档转场 CSS，不依赖已移除的内部生命周期接口，也不要求所有访问者下载客户端路由运行时。

## 从封面进入正文

同一张图片在列表里交代全景，在宽幅文章头图里可以突出不同局部。每篇文章单独控制横幅位置，跨页动画使用相同的裁切坐标。分类短线、标题和日期共用一条左边线，标题下方的操作随日期一起进场。进入正文后，标题靠大小与留白建立层级，插图只在悬停时加深环境阴影。

宽屏把章节位置放在正文左侧，樱红指示线用 780ms 移到当前章节。窄屏用日期旁的目录入口打开[原生弹出层](https://developer.mozilla.org/en-US/docs/Web/API/Popover_API/Using)，同一组章节链接在禁用脚本时排在正文前。横竖屏转换时，已经对齐的目标标题跟随导航高度重新定位。

[Astro 的代码高亮](https://docs.astro.build/en/guides/syntax-highlighting/)输出两套主题变量。[Shiki 转换器](https://shiki.style/guide/transformers)在构建时放置语言标题和代码区，预先留出操作空间。脚本为语言标题行添加复制按钮，复制内容只取代码。长行在自己的区域内滚动，正文和公式维持阅读宽度。

## 本次实施与复查

已落实的方向包括恢复移动端作者身份与向下提示、让推荐标题在触屏和无悬停设备可见、为首页文字加入错开的弹簧入场、为精选图、文章卡片、搜索结果、追番筛选、归档和评论展开、导航子菜单、主题工具和灯箱交互加入反馈。时间线与列表项目进入视口时以轻微位移、缩放和透明度显现，长文插图随滚动展开，文章阅读进度条优先使用 CSS View Timeline，并在不支持该能力时通过轻量脚本更新。原生对话框淡入，灯箱图片单独弹簧入场，页面跳转使用跨文档 View Transition。

各项动效默认完整启用，缺少相应 CSS 能力的浏览器仍会直接显示完整内容。
