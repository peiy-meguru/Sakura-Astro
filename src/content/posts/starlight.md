---
title: 用几行代码收集星光
date: '2026-02-14'
description: 把星星的坐标写进画布。给每一颗星星留一点亮度差，平静的夜空就有了远近。
category: 创作
tags: [绘画, 代码]
cover: ../../assets/comet.webp
bannerPosition: [65, 20]
thumbnailZoom: 1.38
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

每颗星都是一个小圆，面积是 <math aria-label="圆的面积等于圆周率乘以半径的平方"><mi>A</mi><mo>=</mo><mi>π</mi><msup><mi>r</mi><mn>2</mn></msup></math>。半径加倍，亮点就会铺开到原来的四倍大。我喜欢先定下每颗星要占多大一片天空，再算出半径。

<math display="block" aria-label="半径等于面积除以圆周率的平方根"><mi>r</mi><mo>=</mo><msqrt><mfrac><mi>A</mi><mi>π</mi></mfrac></msqrt></math>

## 留白

密集的星群旁边留下一小块空白。站远一点看，眼睛会自然地沿着那条小路望向远山。
