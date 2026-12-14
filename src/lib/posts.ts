import { getCollection, type CollectionEntry } from 'astro:content';
import { otherLang, routes, type Lang } from '../i18n';

export type Post = CollectionEntry<'writing'>;

/** Published posts in one language, newest first. Drafts only show in dev. */
export async function getPosts(lang: Lang): Promise<Post[]> {
  const posts = await getCollection(
    'writing',
    ({ data }) => data.lang === lang && (import.meta.env.DEV || !data.draft),
  );
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** "en/my-post" -> "my-post" */
export const slugOf = (post: Post): string => post.id.replace(/^(en|es)\//, '');

export const postUrl = (post: Post): string => `${routes.writing[post.data.lang]}${slugOf(post)}/`;

/** URL of the same post in the other language, or that language's writing index. */
export async function alternateUrl(post: Post): Promise<string> {
  const lang = otherLang(post.data.lang);
  const key = post.data.translationKey;
  const match = key ? (await getPosts(lang)).find((p) => p.data.translationKey === key) : undefined;
  return match ? postUrl(match) : routes.writing[lang];
}
