import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  trailingSlash: 'always',
  fonts: [
    {
      name: 'STIX Two Math',
      cssVariable: '--math',
      provider: fontProviders.local(),
      fallbacks: ['Cambria Math', 'Latin Modern Math', 'Noto Sans Math', 'math', 'serif'],
      optimizedFallbacks: false,
      options: {
        variants: [
          {
            // 文件内含完整数学字形。包自带的 CSS 限定了拉丁字符范围。
            src: ['@fontsource/stix-two-math/files/stix-two-math-latin-400-normal.woff2'],
            weight: 400,
            style: 'normal',
            display: 'swap',
          },
        ],
      },
    },
  ],
});
