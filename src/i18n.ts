export const languages = { en: 'English', es: 'Español' } as const;
export type Lang = keyof typeof languages;

export const ui = {
  en: {
    description: 'Work, problems solved and reflections.',
    skip: 'Skip to content',
    settings: 'Language and theme',
    work: 'Work',
    projects: 'Problems solved',
    writing: 'Reflections',
    present: 'Present',
    allWriting: 'All reflections',
    mailSubject: "Let's talk!",
    newer: 'Newer',
    older: 'Older',
    themeToLight: 'Switch to light theme',
    themeToDark: 'Switch to dark theme',
    notFound: 'Page not found.',
    backHome: 'Back home',
  },
  es: {
    description: 'Trabajo, problemas resueltos y reflexiones.',
    skip: 'Saltar al contenido',
    settings: 'Idioma y tema',
    work: 'Trabajo',
    projects: 'Problemas resueltos',
    writing: 'Reflexiones',
    present: 'Actualidad',
    allWriting: 'Todas las reflexiones',
    mailSubject: "Let's talk!",
    newer: 'Más reciente',
    older: 'Anterior',
    themeToLight: 'Cambiar a tema claro',
    themeToDark: 'Cambiar a tema oscuro',
    notFound: 'Página no encontrada.',
    backHome: 'Volver al inicio',
  },
} as const satisfies Record<Lang, Record<string, string>>;

export const routes = {
  home: { en: '/', es: '/es/' },
  writing: { en: '/reflections/', es: '/es/reflexiones/' },
  rss: { en: '/rss.xml', es: '/es/rss.xml' },
} as const;

export const otherLang = (lang: Lang): Lang => (lang === 'en' ? 'es' : 'en');

/** "Dec 2026" / "dic 2026" */
export function formatMonth(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'es-ES', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
    .format(date)
    .replace('.', '');
}

/** "Dec 14" / "14 dic" */
export function formatDay(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'es-ES', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  })
    .format(date)
    .replace('.', '');
}
