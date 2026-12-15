import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  trailingSlash: 'always',
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light-default', dark: 'github-dark' },
      defaultColor: false,
      // Render a stable caption even when the copy module is delayed or disabled.
      transformers: [
        {
          name: 'article-code-caption',
          root(tree) {
            const pre = tree.children[0];
            if (pre?.type !== 'element' || pre.tagName !== 'pre') return;
            const lang = this.options.lang;
            const name = { js: 'JavaScript', ts: 'TypeScript', plaintext: '代码' }[lang] ?? lang;
            tree.children[0] = {
              type: 'element',
              tagName: 'figure',
              properties: { className: ['code'] },
              children: [
                {
                  type: 'element',
                  tagName: 'figcaption',
                  properties: { className: ['code-header'] },
                  children: [{ type: 'text', value: name }],
                },
                pre,
              ],
            };
          },
        },
      ],
    },
  },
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
