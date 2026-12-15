// Identity and links come from environment variables (see README → Configuration), so
// nothing personal is hardcoded. A link that is not configured is simply not shown.
import {
  CONTACT_EMAIL,
  GH_USERNAME,
  LINKEDIN_URL,
  SITE_NAME,
  SUBSTACK_URL,
} from 'astro:env/server';

const github = GH_USERNAME ? `https://github.com/${GH_USERNAME}` : undefined;

export const site = {
  name: SITE_NAME ?? 'Your Name',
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

type Localized = { en: string; es: string };

export const company = { name: 'Eurostars Hotel Company', url: 'https://www.eurostarshotels.com/' };

export const work = [
  {
    company: company.name,
    url: company.url,
    role: { en: 'Data Scientist', es: 'Data Scientist' },
    start: new Date('2023-05-01'),
  },
  {
    company: 'Cultia',
    start: new Date('2021-11-01'),
    end: new Date('2023-05-01'),
    role: {
      en: 'A venture in the farming sector',
      es: 'Emprendimiento en el sector agro',
    },
  },
];

export const defaultReflectionDate = new Date('2026-12-01');
export const empathyUrl = { es: '/es/wip/empatia/', en: '/wip/empathy/' };
export const upcoming: (Localized & { date?: Date; url?: Localized })[] = [
  {
    url: empathyUrl,
    es: 'Empatía, buen gusto y una visión más objetiva del mundo',
    en: 'Empathy, good taste and a more objective view of the world',
  },
  {
    es: 'GEO, en busca del nuevo factor de forma y el antropocentrismo digital',
    en: 'GEO, the search for a new form factor and digital anthropocentrism',
  },
  {
    es: 'Revenue Management, Agentic Coding y feedback loops',
    en: 'Revenue Management, Agentic Coding and feedback loops',
  },
];

export const projects: {
  /** A plain string when the name is the same in both languages. */
  name: string | Localized;
  repo?: string;
  website?: string;
  caseStudy?: string;
  description: Localized;
}[] = [
  {
    name: { es: 'Jurimetría', en: 'Jurimetrics' },
    repo: 'IgnacioFreire/Judicial-RAG',
    description: {
      es: 'Extraer y analizar sentencias judiciales para que investigadores contrasten hipótesis y estudien sesgos, en colaboración con la Universidad de Santiago de Compostela.',
      en: 'Extracting and analysing court rulings so researchers can test hypotheses and study bias, in collaboration with the University of Santiago de Compostela.',
    },
  },
  {
    name: 'Open to Work',
    description: {
      es: 'Ayudar a dar el siguiente paso profesional: buscar ofertas afines a tu perfil, adaptar el CV a cada una y analizar las tendencias del mercado laboral.',
      en: 'Helping you take the next career step: finding roles that fit your profile, tailoring your CV to each one and analysing job market trends.',
    },
  },
  {
    name: 'Cultia',
    description: {
      es: 'Mejorar la conexión entre agricultores y técnicos agrícolas, y procesar los datos de campo para apoyar sus decisiones.',
      en: 'Improving the connection between farmers and agronomists, and processing field data to support their decisions.',
    },
  },
];
