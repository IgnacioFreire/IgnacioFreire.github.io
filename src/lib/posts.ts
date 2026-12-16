import { getCollection, type CollectionEntry } from 'astro:content';
import { otherLang, routes, type Lang } from '../i18n';

export type Post = CollectionEntry<'writing'>;

/** Published posts in one language, newest first. Drafts only show in dev. */
export async function getPosts(lang: Lang): Promise<Post[]> {
  const posts = await getCollection(
    'writing',
    ({ data }) => data.lang === lang && (import.meta.env.DEV || !data.draft),
  );
  const keys = new Set<string>();
  const reflections = new Set<string>();
  for (const {
    data: { translationKey: key, reflectionId },
  } of posts) {
    if (reflectionId) {
      if (reflections.has(reflectionId))
        throw new Error(`Duplicate reflectionId in ${lang}: ${reflectionId}`);
      reflections.add(reflectionId);
    }
    if (!key) continue;
    if (keys.has(key)) throw new Error(`Duplicate translationKey in ${lang}: ${key}`);
    keys.add(key);
  }
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** "en/my-post" -> "my-post" */
export const slugOf = (post: Post): string => post.id.replace(/^(en|es)\//, '');

export const postUrl = (post: Post): string => `${routes.writing[post.data.lang]}${slugOf(post)}/`;

/** URL of the same post in the other language, if available. */
export async function alternateUrl(post: Post): Promise<string | undefined> {
  const lang = otherLang(post.data.lang);
  const key = post.data.translationKey;
  const match = key ? (await getPosts(lang)).find((p) => p.data.translationKey === key) : undefined;
  return match ? postUrl(match) : undefined;
}

export async function getPostPaths(lang: Lang) {
  const posts = await getPosts(lang);
  return posts.map((post, i) => ({
    params: { slug: slugOf(post) },
    props: { post, newer: posts[i - 1], older: posts[i + 1] },
  }));
}
