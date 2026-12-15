import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const text = z.string().trim().min(1);
const label = text.regex(/^[\p{L}\p{N}_-]+$/u, '分类和标签请只使用文字、数字、下划线和连字符');
const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '*.md', retainBody: false }),
  schema: ({ image }) =>
    z.object({
      title: text,
      description: text,
      date: z.iso.date(),
      category: label,
      tags: z.array(label).default([]),
      cover: image(),
      bannerPosition: z.tuple([z.number().min(0).max(100), z.number().min(0).max(100)]).optional(),
      thumbnailZoom: z.number().min(1).max(2).optional(),
      alt: text,
      format: z.enum(['post', 'image', 'status']).default('post'),
      comments: z.array(text).default([]),
      draft: z.boolean().default(false),
    }),
});
const pages = defineCollection({
  loader: glob({ base: './src/content/pages', pattern: '*.md', retainBody: false }),
  schema: z.object({ title: text, description: text }),
});
export const collections = { posts, pages };
