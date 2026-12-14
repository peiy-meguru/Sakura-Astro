import type { Post, PostBody, SearchDocument } from './models';

/**
 * Content-source boundary for page-facing post data.
 * A future API/CMS adapter can implement this contract while pages keep using Post.
 */
export interface PostRepository {
  listPublished(): Promise<Post[]>;
  findPublished(id: string): Promise<Post | undefined>;
  renderPublished(id: string): Promise<PostBody | undefined>;
  searchDocuments(): Promise<SearchDocument[]>;
}
