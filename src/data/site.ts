// Everything personal lives here. Replace the [placeholders] with your real content.

export const site = {
  name: 'Ignacio Freire',
  links: {
    github: 'https://github.com/IgnacioFreire',
    linkedin: '#', // TODO: https://www.linkedin.com/in/<you>
    substack: '#', // TODO: https://<you>.substack.com
    email: 'mailto:you@example.com', // TODO
  },
};

/** Current employer, used in the intro (with the hotel drawing on hover). */
export const company = { name: '[Company]', href: '#' };

type Localized = { en: string; es: string };

export const work: { company: string; href: string; role: Localized; start: number; end?: number }[] = [
  { company: '[Company]', href: '#', role: { en: '[Role]', es: '[Rol]' }, start: 2024 },
  { company: '[Company]', href: '#', role: { en: '[Role]', es: '[Rol]' }, start: 2021, end: 2024 },
  { company: '[Company]', href: '#', role: { en: '[Role]', es: '[Rol]' }, start: 2019, end: 2021 },
  { company: '[Company]', href: '#', role: { en: '[Role]', es: '[Rol]' }, start: 2017, end: 2019 },
];

export const projects: { name: string; href: string; description: Localized; year: string }[] = [
  {
    name: '[Project]',
    href: '#',
    description: {
      en: '[What it is and what problem it solves, in one line]',
      es: '[Qué es y qué problema resuelve, en una línea]',
    },
    year: '2026',
  },
  {
    name: '[Project]',
    href: '#',
    description: {
      en: '[What it is and what problem it solves, in one line]',
      es: '[Qué es y qué problema resuelve, en una línea]',
    },
    year: '2025',
  },
  {
    name: '[Project]',
    href: '#',
    description: {
      en: '[What it is and what problem it solves, in one line]',
      es: '[Qué es y qué problema resuelve, en una línea]',
    },
    year: '2024',
  },
];
