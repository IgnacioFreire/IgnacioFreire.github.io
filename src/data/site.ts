import {
  CONTACT_EMAIL,
  GH_USERNAME,
  LINKEDIN_URL,
  SITE_NAME,
  SUBSTACK_URL,
} from 'astro:env/server';

const github = GH_USERNAME ? `https://github.com/${GH_USERNAME}` : undefined;

export const site = {
  name: SITE_NAME?.trim() || 'Your Name',
  links: {
    github,
    linkedin: LINKEDIN_URL,
    substack: SUBSTACK_URL,
    /** Obfuscated (reversed, base64): the address never appears in the HTML; it is decoded on click. */
    email: CONTACT_EMAIL
      ? Buffer.from([...CONTACT_EMAIL].reverse().join('')).toString('base64')
      : undefined,
  },
};

/** A project's GitHub page: "my-repo" (in your account) or "owner/repo". */
export const githubUrl = (repo?: string): string | undefined => {
  if (!repo) return undefined;
  if (repo.includes('/')) return `https://github.com/${repo}`;
  return github && `${github}/${repo}`;
};
