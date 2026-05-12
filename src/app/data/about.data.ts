import type { I18nString } from '../models/types';

export const aboutParagraphs: readonly I18nString[] = [
  {
    en: 'I am a Slovak software engineer working on two equally strong tracks: about five years of full-stack delivery in Java and Angular for the public and energy sectors, and a hands-on DevOps / SecDevOps practice covering CI/CD, containers, IAM and application security. My day-to-day work has ranged from Java EE backends on IBM WebSphere to Angular front-ends, with CI/CD on Jenkins, container delivery via Docker, Helm and Rancher, and IAM on Keycloak / OAuth 2 / OpenID Connect.',
    sk: 'Som slovenský softvérový inžinier s dvomi rovnocennými smermi: približne päť rokov plno-stackového vývoja v Jave a Angulari pre verejný a energetický sektor a praktická DevOps / SecDevOps prax pokrývajúca CI/CD, kontajnery, IAM a aplikačnú bezpečnosť. Moja každodenná práca siahala od Java EE backendov na IBM WebSphere cez Angular frontend, CI/CD v Jenkinse, kontajnerový deployment cez Docker, Helm a Rancher až po IAM na Keycloak / OAuth 2 / OpenID Connect.',
  },
  {
    en: 'At Siemens I owned third-party dependency and CVE hygiene for the Gridscale X MDM / Prepay platforms through SW360 — tracking SBOMs, clearing licenses and following CVE posture across the component graph. That experience added a DevSecOps angle on top of the Java + Angular full-stack delivery I already do — and I now lean into both equally.',
    sk: 'V Siemense som zodpovedal za správu závislostí tretích strán a CVE hygienu pre platformy Gridscale X MDM a Prepay cez nástroj SW360 — sledovanie SBOMov, čistenie licencií a sledovanie CVE stavu naprieč grafom komponentov. Táto skúsenosť mi pridala DevSecOps rozmer k plno-stackovému Java + Angular vývoju, ktorý robím — a teraz na obe smery nadväzujem rovnocenne.',
  },
  {
    en: 'Between October 2024 and September 2025 I took a deliberate sabbatical to deepen DevOps and security skills. I built a Raspberry Pi DevOps stack (Git server, Nexus, Jenkins, DDNS, reverse proxy), self-host services on Digital Ocean (Personal CRM, FileBrowser + rclone, Uptime Kuma, Signal CLI alerting), shipped an MCP server for Spotify, and developed end-to-end Claude Code agent workflows. This site is part of that work.',
    sk: 'Od októbra 2024 do septembra 2025 som si zámerne vzal sabbatical, aby som prehĺbil svoje DevOps a security zručnosti. Postavil som DevOps stack na Raspberry Pi (Git server, Nexus, Jenkins, DDNS, reverzný proxy), self-hostujem služby na Digital Ocean (osobné CRM, FileBrowser + rclone, Uptime Kuma, alerting cez Signal CLI), vyvinul som MCP server pre Spotify a end-to-end agentové workflowy v Claude Code. Táto stránka je súčasťou tej práce.',
  },
  {
    en: 'I am now actively looking for a DevOps / SecDevOps / DevSecOps engineer role, or a full-stack Java + Angular role with a security and infrastructure component — full-time, on-site in Žilina / remote within EU, or hybrid. If that sounds like a fit, I would love to hear from you.',
    sk: 'Aktuálne aktívne hľadám pozíciu DevOps / SecDevOps / DevSecOps inžiniera, alebo plno-stackovú Java + Angular pozíciu s bezpečnostným a infraštruktúrnym presahom — na plný úväzok, prezenčne v Žiline / remote v rámci EÚ alebo hybridne. Ak vás to oslovuje, rád budem počuť.',
  },
];

export const sabbatical = {
  start: '10/2024',
  end: '09/2025',
  title: {
    en: 'Sabbatical — DevOps & Security Deep-Dive',
    sk: 'Sabbatical — DevOps & Security prehĺbenie',
  } satisfies I18nString,
  subtitle: {
    en: 'Voluntary, full-time skill-building period.',
    sk: 'Dobrovoľné celodenné prehlbovanie zručností.',
  } satisfies I18nString,
  body: {
    en: 'Used productively to build a personal DevOps portfolio: Raspberry Pi self-hosted stack, Digital Ocean cloud services, a Personal CRM with a real security baseline, an MCP server for Spotify, and a custom Claude Code agent/skill/hook ecosystem.',
    sk: 'Využité na vybudovanie osobného DevOps portfólia: self-hosted stack na Raspberry Pi, cloudové služby na Digital Ocean, osobné CRM s reálnym bezpečnostným základom, MCP server pre Spotify a vlastný ekosystém agentov, skillov a hookov v Claude Code.',
  } satisfies I18nString,
};
