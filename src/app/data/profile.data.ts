import type { I18nString } from '../models/types';

export const profile = {
  name: 'Patrik Karabinoš',
  role: {
    en: 'DevSecOps Engineer · DevOps & Java',
    sk: 'DevSecOps inžinier · DevOps & Java',
  } satisfies I18nString,
  tagline: {
    en: 'DevSecOps-minded engineer with ~5 years of full-stack Java & Angular delivery, CI/CD, and application security.',
    sk: 'DevSecOps inžinier s ~5 ročnými skúsenosťami v plno-stackovom vývoji v Jave a Angulari, CI/CD a aplikačnej bezpečnosti.',
  } satisfies I18nString,
  location: {
    en: 'Žilina, Slovakia',
    sk: 'Žilina, Slovensko',
  } satisfies I18nString,
  email: 'patrik.karabinos1331@gmail.com',
  phone: '+421 918 483 744',
  linkedin: 'https://www.linkedin.com/in/patrik-karabinos',
  github: 'https://github.com/Patrik1331',
  cvFiles: {
    en: 'assets/cv/karabinos-cv-en.pdf',
    sk: 'assets/cv/karabinos-cv-sk.pdf',
  },
} as const;
