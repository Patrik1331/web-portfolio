import type { EducationItem, LanguageItem, VolunteerItem } from '../models/types';

export const education: readonly EducationItem[] = [
  {
    id: 'uniza',
    school: { en: 'University of Žilina', sk: 'Žilinská univerzita v Žiline' },
    degree: { en: 'Informatics', sk: 'Informatika' },
    location: { en: 'Žilina', sk: 'Žilina' },
    start: '09/2014',
    end: '08/2017',
  },
  {
    id: 'lyceum',
    school: { en: 'Spojená škola, Ľ. Podjavorinskej 22', sk: 'Spojená škola, Ľ. Podjavorinskej 22' },
    degree: {
      en: 'Technical Lyceum (focus on informatics)',
      sk: 'Technické lýceum (so zameraním na informatiku)',
    },
    location: { en: 'Prešov', sk: 'Prešov' },
    start: '09/2010',
    end: '06/2014',
  },
];

export const languages: readonly LanguageItem[] = [
  {
    language: { en: 'Slovak', sk: 'Slovenčina' },
    level: { en: 'Native or bilingual proficiency', sk: 'Rodená / dvojjazyčná znalosť' },
  },
  {
    language: { en: 'English', sk: 'Angličtina' },
    level: { en: 'Full professional proficiency', sk: 'Úplná odborná znalosť' },
  },
  {
    language: { en: 'German', sk: 'Nemčina' },
    level: { en: 'Elementary proficiency', sk: 'Základná znalosť' },
  },
];

export const interests = {
  en: ['Foosball', 'Swimming', 'Piano', 'Psychology & Hypnosis', 'Salsa, Bachata & Kizomba'],
  sk: ['Stolný futbal', 'Plávanie', 'Piano', 'Psychológia & Hypnóza', 'Salsa, Bachata & Kizomba'],
} as const;

export const volunteer: readonly VolunteerItem[] = [
  {
    role: { en: 'Coordinator', sk: 'Koordinátor' },
    org: {
      en: 'University Pastoral Center in Žilina',
      sk: 'Univerzitné pastoračné centrum v Žiline',
    },
    location: 'Žilina',
    start: '08/2017',
    end: '01/2020',
    highlights: {
      en: [
        'One of the leaders organizing two Pastoral Balls, leading 10–20 people.',
        'Increased social-media reach of pastoral-center events by over 50%.',
      ],
      sk: [
        'Jeden z lídrov pri organizovaní dvoch Univerzitných pastoračných plesov s vedením 10–20 ľudí.',
        'Zvýšenie návštevnosti udalostí pastoračného centra na sociálnych sieťach o viac ako 50 %.',
      ],
    },
  },
];
