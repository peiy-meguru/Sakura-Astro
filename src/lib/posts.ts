import { astroPostRepository } from './content/astro-post-repository';
import type { Post, Taxonomy } from './content/models';

export type {
  Post,
  PostBody,
  PostFormat,
  PostHeading,
  SearchDocument,
  Taxonomy,
} from './content/models';

export const formatPostDate = (date: Post['date']) => date.replaceAll('-', '.');
export const postUrl = (post: Post) => `/posts/${encodeURIComponent(post.id)}/`;

/** A stable, CSS-safe name for pairing a post element across native MPA transitions. */
export const postTransitionName = (id: string, part: 'cover' | 'title') => {
  const token = Array.from(id, (character) => character.codePointAt(0)?.toString(16) ?? '0').join(
    '-',
  );
  return `post-${part}-${token}`;
};
export const labelUrl = (kind: Taxonomy, label: string) => `/${kind}/${encodeURIComponent(label)}/`;
export const published = () => astroPostRepository.listPublished();
export const findPublished = (id: string) => astroPostRepository.findPublished(id);
export const renderPublished = (id: string) => astroPostRepository.renderPublished(id);
export const searchDocuments = () => astroPostRepository.searchDocuments();

export function groups(posts: Post[], kind: Taxonomy) {
  const result = new Map<string, Post[]>();
  for (const post of posts) {
    const labels = kind === 'category' ? [post.category] : post.tags;
    for (const label of new Set(labels)) {
      const entries = result.get(label);
      if (entries) entries.push(post);
      else result.set(label, [post]);
    }
  }
  return result;
}

export async function listingPaths(kind: Taxonomy) {
  return [...groups(await published(), kind)].map(([name, posts]) => ({
    params: { name },
    props: { posts },
  }));
}
