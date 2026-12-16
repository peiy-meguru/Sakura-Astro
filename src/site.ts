import { features } from '@/config/features';
import sakura from '@/assets/sakura.webp';
import comet from '@/assets/comet.webp';
import harbor from '@/assets/harbor.webp';
import shore from '@/assets/spring/shore.svg';
import dusk from '@/assets/dusk.webp';

export const landscapes = [
  { image: harbor, title: '海风穿过小镇', daylight: true, portraitPosition: '76% center' },
  { image: sakura, title: '春夜的秋千', petals: true, portraitPosition: '26% center' },
  { image: comet, title: '流星划过山间' },
  { image: dusk, title: '日暮时分' },
];

const nameParts = [
  { lang: 'ja', text: '桜の' },
  { lang: 'zh-CN', text: '小窝' },
];

export const site = {
  name: nameParts.map(({ text }) => text).join(''),
  nameParts,
  description: '记录旅行、创作与日常观察。',
  pageSize: 4,
  notice: '',
  wallpapers: [...landscapes, { image: null, title: '晴日的秋千', daylight: true, petals: true }],
  defaultCover: sakura,
};
// 示例链接使用平台首页，避免公开个人账号。
export const socialLinks = [
  {
    icon: 'github',
    label: 'GitHub',
    url: 'https://github.com/',
    color: '#f5f0ff',
    daylight: '#213a59',
  },
  {
    icon: 'telegram',
    label: 'Telegram',
    url: 'https://telegram.org/',
    color: '#77d9ff',
    daylight: '#006599',
  },
  {
    icon: 'instagram',
    label: 'Instagram',
    url: 'https://www.instagram.com/',
    color: '#ffaccc',
    daylight: '#993467',
  },
  {
    icon: 'weibo',
    label: '微博',
    url: 'https://weibo.com/',
    color: '#ffb28a',
    daylight: '#b23245',
  },
];

export const menu = [
  { label: '首页', icon: 'home', url: '/' },
  ...(features.pages.archive ? [{ label: '归档', icon: 'archive', url: '/archive/' }] : []),
  ...(features.pages.timeline ? [{ label: '时光轴', icon: 'clock-o', url: '/timeline/' }] : []),
  ...(features.pages.bangumi ? [{ label: '追番', icon: 'television', url: '/bangumi/' }] : []),
  ...(features.pages.links ? [{ label: '友链', icon: 'link', url: '/links/' }] : []),
  ...(features.pages.about
    ? [{ label: '关于', icon: 'leaf', url: '/about/' }]
    : [
        ...(features.pages.gallery
          ? [{ label: '风景集', icon: 'picture-o', url: '/gallery/' }]
          : []),
        ...(features.pages.guestbook
          ? [{ label: '留言板', icon: 'comments-o', url: '/guestbook/' }]
          : []),
      ]),
];
export function linkRel(href: string, page: URL) {
  return new URL(href, page).origin !== page.origin ? 'external' : undefined;
}
export const featured = [
  ...(features.pages.gallery ? [{ label: '风景集', url: '/gallery/', cover: shore }] : []),
  ...(features.pages.timeline ? [{ label: '时光轴', url: '/timeline/', cover: comet }] : []),
  ...(features.pages.links ? [{ label: '友链', url: '/links/', cover: dusk }] : []),
];
export const friends = [
  {
    name: '原项目与作者',
    entries: [
      {
        title: '樱花庄的白猫',
        image: sakura,
        note: 'Sakura 原项目作者的博客与主题介绍。',
        url: 'https://2heng.xin/theme-sakura/',
      },
      {
        title: 'Sakura 源码',
        image: shore,
        note: '原项目公开的主题代码与更新记录。',
        url: 'https://github.com/mashirozx/Sakura',
      },
    ],
  },
  {
    name: '写作与造站',
    entries: [
      {
        title: 'Astro',
        image: comet,
        note: '构建本站所用的内容优先型 Web 框架。',
        url: 'https://astro.build/',
      },
      {
        title: 'Bear Blog',
        image: harbor,
        note: '面向独立写作者的轻量博客平台。',
        url: 'https://bearblog.dev/',
      },
    ],
  },
];
export const shows = [
  {
    title: '樱色电车',
    image: sakura,
    position: '9% 50%',
    watched: 6,
    total: 12,
    note: '只有在樱花盛开的那一周，山坡上才会响起电车的铃声。',
  },
  {
    title: '小镇风向标',
    image: harbor,
    position: '36% 50%',
    watched: 4,
    total: 8,
    note: '在海边长大的两个好朋友，决定为小镇做一份天气预报。',
  },
  {
    title: '星砂博物馆',
    image: comet,
    position: '78% 50%',
    watched: 0,
    total: 10,
    note: '一间只在流星雨来临前开门的博物馆。',
  },
  {
    title: '黄昏来信',
    image: dusk,
    position: '56% 50%',
    watched: 12,
    total: 12,
    note: '放学后的信箱里，有一张寄自明天的明信片。',
  },
];
