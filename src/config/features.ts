export type CommentProvider = 'giscus' | 'utterances';

export const pageModuleNames = [
  'archive',
  'timeline',
  'bangumi',
  'gallery',
  'links',
  'search',
] as const;

export type PageModuleName = (typeof pageModuleNames)[number];

/**
 * Build-time feature switches for the theme.
 * Disabled page modules do not receive a generated route.
 * Set an item to false to remove that feature from the build.
 */
export const features = {
  home: {
    hero: true,
    featured: true,
    wallpaperSwitcher: true,
    latestPostLink: true,
    socialLinks: true,
  },
  site: {
    header: true,
    footer: true,
    backToTop: true,
  },
  appearance: {
    paperSwitcher: true,
    fontSwitcher: true,
  },
  pages: {
    archive: true,
    about: true,
    categories: true,
    tags: true,
    timeline: true,
    bangumi: true,
    gallery: true,
    links: true,
    guestbook: true,
    remoteFeeds: false,
    search: true,
  },
  article: {
    tableOfContents: true,
    readingProgress: true,
    imageViewer: true,
    codeCopy: true,
    tags: true,
    share: true,
    adjacentPosts: true,
  },
  comments: {
    enabled: false,
    provider: 'giscus' as CommentProvider,
    giscus: {
      repo: '',
      repoId: '',
      category: '',
      categoryId: '',
      theme: 'preferred_color_scheme',
      language: 'zh-CN',
    },
    utterances: {
      repo: '',
      label: 'comments',
      theme: 'github-light',
    },
  },
  likes: {
    enabled: false,
    endpoint: '',
  },
} as const;
