export type Locale = 'en' | 'sk';

export interface I18nString {
  en: string;
  sk: string;
}

export interface I18nList {
  en: readonly string[];
  sk: readonly string[];
}

export interface SkillCategory {
  id: string;
  label: I18nString;
  items: readonly string[];
}

export interface WorkExperience {
  id: string;
  company: string;
  role: I18nString;
  location: I18nString;
  start: string;
  end: string;
  description?: I18nString;
  highlights?: I18nList;
  contact?: { name: string; email: string };
  current?: boolean;
}

export interface SabbaticalBlock {
  id: 'sabbatical';
  title: I18nString;
  subtitle: I18nString;
  start: string;
  end: string;
  body: I18nString;
}

export interface PersonalProject {
  id: string;
  name: I18nString;
  status: I18nString;
  summary: I18nString;
  highlights: I18nList;
  focus?: I18nString;
  link?: { label: string; url: string };
  stack?: readonly string[];
}

export interface CommercialProject {
  id: string;
  name: I18nString;
  client?: I18nString;
  start: string;
  end: string;
  description: I18nString;
  contribution: I18nString;
  stack: readonly string[];
}

export interface EducationItem {
  id: string;
  school: I18nString;
  degree: I18nString;
  start: string;
  end: string;
  location: I18nString;
}

export interface LanguageItem {
  language: I18nString;
  level: I18nString;
}

export interface VolunteerItem {
  role: I18nString;
  org: I18nString;
  start: string;
  end: string;
  location: string;
  highlights: I18nList;
}
