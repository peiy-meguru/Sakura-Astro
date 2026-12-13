import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;
type Taxonomy = 'category' | 'tag';

export const postUrl = (post: Post) => `/posts/${post.id}/`;
export const labelUrl = (kind: Taxonomy, label: string) => `/${kind}/${encodeURIComponent(label)}/`;

export async function published() {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.localeCompare(a.data.date) || a.id.localeCompare(b.id));
}

export function groups(posts: Post[], kind: Taxonomy) {
  const result = new Map<string, Post[]>();
  for (const post of posts) {
    const labels = kind === 'category' ? [post.data.category] : post.data.tags;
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
