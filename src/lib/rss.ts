import rss from '@astrojs/rss';
import { site } from '../data/site';
import { ui, type Lang } from '../i18n';
import { getPosts, postUrl } from './posts';

export async function feed(lang: Lang, origin: URL) {
  const posts = await getPosts(lang);
  return rss({
    title: `${site.name} — ${ui[lang].writing}`,
    description: `${site.name} — ${ui[lang].description}`,
    site: origin,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.subtitle,
      pubDate: p.data.date,
      link: postUrl(p),
    })),
    customData: `<language>${lang}</language>`,
  });
}
