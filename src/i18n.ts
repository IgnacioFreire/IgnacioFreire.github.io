export const languages = { en: 'English', es: 'Español' } as const;
export type Lang = keyof typeof languages;

const en = {
  wip: 'Work in progress',
  wait: 'Returning home in',
  stop: 'Stay here',
  stopped: 'Automatic redirect cancelled.',
  preparing: 'Work in progress',
  empty: 'No posts yet.',
  email: 'Email',
  description: 'Work, artifacts and reflections.',
  skip: 'Skip to content',
  settings: 'Language and theme',
  work: 'Work',
  projects: 'Artifacts',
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
} as const;

export const ui = {
  en,
  es: {
    wip: 'En construcción',
    wait: 'Volvemos al inicio en',
    stop: 'Quedarme aquí',
    stopped: 'Redirección cancelada.',
    preparing: 'Reflexión en preparación',
    empty: 'Todavía no hay publicaciones.',
    email: 'Correo electrónico',
    description: 'Trabajo, artefactos y reflexiones.',
    skip: 'Saltar al contenido',
    settings: 'Idioma y tema',
    work: 'Trabajo',
    projects: 'Artefactos',
    writing: 'Reflexiones',
    present: 'Actualidad',
    allWriting: 'Todas las reflexiones',
    mailSubject: 'Hablemos',
    newer: 'Más reciente',
    older: 'Anterior',
    themeToLight: 'Cambiar a tema claro',
    themeToDark: 'Cambiar a tema oscuro',
    notFound: 'Página no encontrada.',
    backHome: 'Volver al inicio',
  },
} as const satisfies Record<Lang, Record<keyof typeof en, string>>;

export const routes = {
  home: { en: '/', es: '/es/' },
  writing: { en: '/reflections/', es: '/es/reflexiones/' },
  wip: { en: '/wip/', es: '/es/wip/' },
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
