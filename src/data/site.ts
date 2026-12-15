// Identity and links come from environment variables (see README → Configuration), so
// nothing personal is hardcoded. A link that is not configured is simply not shown.
// Career content (work, projects) lives below and is filled in with [placeholders].
import { CONTACT_EMAIL, GH_USERNAME, LINKEDIN_URL, SITE_NAME, SUBSTACK_URL } from 'astro:env/server';

const github = GH_USERNAME ? `https://github.com/${GH_USERNAME}` : undefined;

export const site = {
  name: SITE_NAME ?? 'Your Name',
  links: {
    github,
    linkedin: LINKEDIN_URL,
    substack: SUBSTACK_URL,
    /** Obfuscated (reversed, base64): the address never appears in the HTML; it is decoded on click. */
    email: CONTACT_EMAIL ? Buffer.from([...CONTACT_EMAIL].reverse().join('')).toString('base64') : undefined,
  },
};

/** A project's GitHub page: "my-repo" (in your account) or "owner/repo"; your profile if empty. */
export const githubUrl = (repo?: string): string | undefined => {
  if (!repo) return github;
  if (repo.includes('/')) return `https://github.com/${repo}`;
  return github && `${github}/${repo}`;
};

/** Current employer, used in the intro (with the hotel drawing on hover). */
export const company = { name: '[Company]', url: '#' }; // TODO: company website

type Localized = { en: string; es: string };

/** Each row links to the company's website (`url`). */
export const work: { company: string; url: string; role: Localized; start: number; end?: number }[] = [
  { company: '[Company]', url: '#', role: { en: '[Role]', es: '[Rol]' }, start: 2024 },
  { company: '[Company]', url: '#', role: { en: '[Role]', es: '[Rol]' }, start: 2021, end: 2024 },
  { company: '[Company]', url: '#', role: { en: '[Role]', es: '[Rol]' }, start: 2019, end: 2021 },
  { company: '[Company]', url: '#', role: { en: '[Role]', es: '[Rol]' }, start: 2017, end: 2019 },
];

/**
 * Each row links to the project on GitHub: `repo` is the repository name in your account
 * ("my-repo") or "owner/repo" for one elsewhere. Until it is set, the row links to your profile.
 */
export const projects: { name: string; repo?: string; description: Localized; year: string }[] = [
  {
    name: '[Project]',
    repo: undefined, // TODO: 'repo-name'
    description: {
      en: '[What it is and what problem it solves, in one line]',
      es: '[Qué es y qué problema resuelve, en una línea]',
    },
    year: '2026',
  },
  {
    name: '[Project]',
    repo: undefined,
    description: {
      en: '[What it is and what problem it solves, in one line]',
      es: '[Qué es y qué problema resuelve, en una línea]',
    },
    year: '2025',
  },
  {
    name: '[Project]',
    repo: undefined,
    description: {
      en: '[What it is and what problem it solves, in one line]',
      es: '[Qué es y qué problema resuelve, en una línea]',
    },
    year: '2024',
  },
];
