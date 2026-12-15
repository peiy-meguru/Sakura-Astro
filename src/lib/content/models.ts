import type { ImageMetadata, MarkdownInstance } from 'astro';

export type PostFormat = 'post' | 'image' | 'status';
/** Local Astro assets today, or an absolute/public image URL from a future source adapter. */
export type PostCover = ImageMetadata | string;

/** Stable, presentation-ready post data shared by every page and content source. */
export interface Post {
  id: string;
  title: string;
  description: string;
  date: string;
  category: string;
  tags: string[];
  cover: PostCover;
  bannerPosition?: [number, number];
  thumbnailZoom?: number;
  alt: string;
  format: PostFormat;
  comments: string[];
}

export interface SearchDocument {
  post: Post;
  text: string;
}

export interface PostHeading {
  depth: number;
  slug: string;
  text: string;
}

/** Astro-rendered Markdown or sanitized HTML from a trusted remote content source. */
export type PostBody = {
  headings: PostHeading[];
} & ({ Content: MarkdownInstance<Record<string, unknown>>['Content'] } | { html: string });

export type Taxonomy = 'category' | 'tag';
