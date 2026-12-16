export const company = { name: 'Eurostars Hotel Company', url: 'https://www.eurostarshotels.com/' };

export const currentJob = {
  company: company.name,
  url: company.url,
  role: { en: 'Data Scientist', es: 'Data Scientist' },
  start: new Date('2023-05-01'),
} as const;

export const work: {
  company: string;
  url?: string;
  role: Record<'en' | 'es', string>;
  start: Date;
  end?: Date;
}[] = [
  currentJob,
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

export function yearsSince(start: Date, now = new Date()) {
  const anniversary = Date.UTC(now.getUTCFullYear(), start.getUTCMonth(), start.getUTCDate());
  return now.getUTCFullYear() - start.getUTCFullYear() - Number(now.getTime() < anniversary);
}
