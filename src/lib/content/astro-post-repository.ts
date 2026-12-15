import { getCollection, getEntry, render, type CollectionEntry } from 'astro:content';
import { fromHtml } from 'hast-util-from-html';
import { toText } from 'hast-util-to-text';
import type { Post } from './models';
import type { PostRepository } from './repository';

type AstroPost = CollectionEntry<'posts'>;

function toPost(entry: AstroPost): Post {
  const {
    title,
    description,
    date,
    category,
    tags,
    cover,
    bannerPosition,
    thumbnailZoom,
    alt,
    format,
    comments,
  } = entry.data;
  return {
    id: entry.id,
    title,
    description,
    date,
    category,
    tags,
    cover,
    bannerPosition,
    thumbnailZoom,
    alt,
    format,
    comments,
  };
}

async function publishedEntries() {
  const entries = await getCollection('posts', ({ data }) => !data.draft);
  return entries.sort((a, b) => b.data.date.localeCompare(a.data.date) || a.id.localeCompare(b.id));
}

export const astroPostRepository: PostRepository = {
  async listPublished() {
    return (await publishedEntries()).map(toPost);
  },

  async findPublished(id) {
    const entry = await getEntry('posts', id);
    return entry && !entry.data.draft ? toPost(entry) : undefined;
  },

  async renderPublished(id) {
    const entry = await getEntry('posts', id);
    if (!entry || entry.data.draft) return undefined;

    const rendered = entry.rendered;
    if (!rendered) throw new Error(`Missing rendered Markdown for post ${id}`);
    const { Content, headings } = await render(entry);
    return { Content, headings };
  },

  async searchDocuments() {
    return Promise.all(
      (await publishedEntries()).map(async (entry) => {
        const rendered = entry.rendered;
        if (!rendered) throw new Error(`Missing rendered Markdown for post ${entry.id}`);
        const article = fromHtml(rendered.html, { fragment: true });
        const post = toPost(entry);
        return {
          post,
          text: toText(article),
        };
      }),
    );
  },
};
