---
title: 用几行代码收集星光
date: '2026-02-14'
description: 把星星的坐标写进画布。给每一颗星星留一点亮度差，平静的夜空就有了远近。
category: 创作
tags: [绘画, 代码]
cover: ../../assets/comet.webp
alt: 流星掠过紫色山谷
---

## 夜色的底图

先用深蓝铺满画布，在地平线留出一点紫色。接下来画一些不同大小的亮点。

```js
function star(context, x, y, radius) {
  context.beginPath();
  context.arc(x, y, radius, 0, Math.PI * 2);
  context.fillStyle = '#fff8e1';
  context.fill();
}
```

## 留白

密集的星群旁边留下一小块空白。站远一点看，眼睛会自然地沿着那条小路望向远山。
