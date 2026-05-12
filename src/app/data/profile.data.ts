import type { I18nString } from '../models/types';

export const profile = {
  name: 'Patrik Karabinoš',
  role: {
    en: 'DevSecOps Engineer · Full-Stack (Java + Angular)',
    sk: 'DevSecOps inžinier · Full-Stack (Java + Angular)',
  } satisfies I18nString,
  tagline: {
    en: 'Two equally strong tracks: ~5 years of full-stack Java + Angular delivery, and a hands-on DevOps / SecDevOps practice covering CI/CD, containers, IAM and application security.',
    sk: 'Dva rovnocenné smery: ~5 rokov plno-stackového vývoja v Jave a Angulari a praktická DevOps / SecDevOps prax pokrývajúca CI/CD, kontajnery, IAM a aplikačnú bezpečnosť.',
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
