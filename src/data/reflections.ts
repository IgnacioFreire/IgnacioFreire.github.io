import type { Lang } from '../i18n';
export const defaultReflectionDate = new Date('2026-12-01');
export const empathyUrl = { es: '/es/wip/empatia/', en: '/wip/empathy/' };
export const empathy = {
  id: 'empathy',
  url: empathyUrl,
  es: 'Empatía, buen gusto y una visión más objetiva del mundo',
  en: 'Empathy, good taste and a more objective view of the world',
} as const;

type Reflection = Record<Lang, string> & { id: string; date?: Date; url?: Record<Lang, string> };
export const upcoming: Reflection[] = [
  empathy,
  {
    id: 'geo',
    es: 'GEO, en busca del nuevo factor de forma y el antropocentrismo digital',
    en: 'GEO, the search for a new form factor and digital anthropocentrism',
  },
  {
    id: 'revenue-management',
    es: 'Revenue Management, Agentic Coding y feedback loops',
    en: 'Revenue Management, Agentic Coding and feedback loops',
  },
];
