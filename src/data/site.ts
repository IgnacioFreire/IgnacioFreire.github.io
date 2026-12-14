// Everything personal lives here. Replace the [placeholders] with your real content.

const GITHUB_USER = 'IgnacioFreire';

export const site = {
  name: 'Ignacio Freire',
  links: {
    github: `https://github.com/${GITHUB_USER}`,
    linkedin: '#', // TODO: https://www.linkedin.com/in/<you>
    substack: '#', // TODO: https://<you>.substack.com
    email: 'mailto:you@example.com', // TODO
  },
};

/** A project's GitHub page: "my-repo" -> github.com/IgnacioFreire/my-repo (profile if empty). */
export const githubUrl = (repo?: string) =>
  repo ? `https://github.com/${repo.includes('/') ? repo : `${GITHUB_USER}/${repo}`}` : site.links.github;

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
