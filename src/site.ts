import sakura from '@/assets/sakura.webp';
import comet from '@/assets/comet.webp';
import harbor from '@/assets/harbor.webp';
import shore from '@/assets/spring/shore.svg';
import dusk from '@/assets/dusk.webp';

export const landscapes = [
  { image: harbor, title: '海风穿过小镇', daylight: true },
  { image: sakura, title: '春夜的秋千', petals: true },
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
  { label: '归档', icon: 'archive', url: '/archive/' },
  { label: '时光轴', icon: 'clock-o', url: '/timeline/' },
  { label: '追番', icon: 'television', url: '/bangumi/' },
  { label: '友人帐', icon: 'link', url: '/links/' },
  { label: '关于', icon: 'leaf', url: '/about/' },
];
export function linkRel(href: string, page: URL) {
  return new URL(href, page).origin !== page.origin ? 'external' : undefined;
}
export const featured = [
  { label: '风景集', url: '/gallery/', cover: shore },
  { label: '时光轴', url: '/timeline/', cover: comet },
  { label: '友人帐', url: '/links/', cover: dusk },
];
// 示例友链均指向站内栏目。
export const friends = [
  {
    name: '画室',
    entries: [
      { title: '海风放映室', image: harbor, note: '收藏蓝色的午后。', url: '/gallery/' },
      { title: '星屑手记', image: comet, note: '从草稿到夜空。', url: '/category/创作/' },
    ],
  },
  {
    name: '日记',
    entries: [
      { title: '春日邮局', image: sakura, note: '写给春天的信。', url: '/guestbook/' },
      { title: '暮色车站', image: dusk, note: '在下一站下车。', url: '/category/旅行/' },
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
