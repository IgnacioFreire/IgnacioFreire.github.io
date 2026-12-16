import type { Lang } from '../i18n';
type Localized = Record<Lang, string>;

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
    repo: 'Judicial-RAG',
    description: {
      es: 'Analizar cuantitativamente sentencias judiciales en colaboración con la Univ. de Santiago de Compostela.',
      en: 'Analysing court rulings quantitatively in collaboration with the Univ. of Santiago de Compostela.',
    },
  },
  {
    name: 'Open to Work',
    description: {
      es: 'Ayudar a dar el siguiente paso profesional: ofertas afines, CV adaptado y tendencias del mercado.',
      en: 'Helping you take the next career step: matching roles, tailored CVs and market trends.',
    },
  },
  {
    name: 'Cultia',
    description: {
      es: 'Mejorar la conexión entre agricultores y técnicos, y procesar datos de campo para apoyar sus decisiones.',
      en: 'Improving how farmers and agronomists connect, and processing field data to support their decisions.',
    },
  },
];
