import type { SkillCategory } from '../models/types';

export const skills: readonly SkillCategory[] = [
  {
    id: 'cicd',
    label: { en: 'CI/CD & Automation', sk: 'CI/CD & Automatizácia' },
    items: ['Jenkins CI/CD', 'Git', 'Mercurial', 'Maven', 'Nexus', 'Shell scripting', 'Claude Code hooks & agent automation'],
  },
  {
    id: 'containers',
    label: { en: 'Containers & Orchestration', sk: 'Kontajnery & Orchestrácia' },
    items: ['Docker', 'Docker Compose', 'Helm', 'Rancher', 'Kubernetes (Helm / Rancher-level)'],
  },
  {
    id: 'appsec',
    label: { en: 'AppSec / SCA / CVE', sk: 'AppSec / SCA / CVE' },
    items: [
      'SW360 — dependency & CVE management at Siemens',
      'SBOM awareness',
      'Zod / input validation at boundaries',
      'Parameterized SQL',
      'CORS / Helmet',
      'Rate limiting',
    ],
  },
  {
    id: 'security-iam',
    label: { en: 'Security & IAM', sk: 'Security & IAM' },
    items: ['Keycloak', 'OAuth 2.0 / OpenID Connect', 'LDAP / OpenLDAP', 'JWT', 'Secrets hygiene'],
  },
  {
    id: 'servers',
    label: { en: 'Servers & Runtimes', sk: 'Servery & Runtime' },
    items: ['IBM WebSphere (WAS, Liberty)', 'Apache Tomcat', 'Jetty', 'Wildfly', 'Nginx', 'Caddy', 'Alfresco'],
  },
  {
    id: 'languages',
    label: { en: 'Languages', sk: 'Jazyky' },
    items: [
      'Java 8–17',
      'Java EE',
      'TypeScript',
      'Node.js / Express',
      'SQL',
      'Scala',
      'JSP',
      'Vaadin 8',
      'Ext JS 4.2',
      'Thymeleaf',
      'HTML',
      'CSS / SCSS',
      'JS',
      'XML',
      'YAML',
      'JSON',
      'WSDL',
    ],
  },
  {
    id: 'frontend',
    label: { en: 'Frontend', sk: 'Frontend' },
    items: ['Angular 11–21', 'AngularJS'],
  },
  {
    id: 'frameworks',
    label: { en: 'Frameworks', sk: 'Frameworky' },
    items: ['Spring', 'Spring Boot', 'Hibernate', 'JPA', 'Servlets', 'REST / SOAP', 'Swagger', 'JNDI'],
  },
  {
    id: 'databases',
    label: { en: 'Databases', sk: 'Databázy' },
    items: ['IBM DB2', 'Oracle', 'MySQL', 'PostgreSQL', 'MSSQL', 'Neo4J'],
  },
  {
    id: 'testing',
    label: { en: 'Testing', sk: 'Testovanie' },
    items: ['Selenium', 'JUnit', 'TestNG', 'Mockito', 'Robot Framework', 'Playwright (E2E)'],
  },
  {
    id: 'observability',
    label: { en: 'Observability', sk: 'Observabilita' },
    items: ['ELK stack', 'Uptime Kuma', 'JVM & memory management'],
  },
  {
    id: 'architectures',
    label: { en: 'Architectures', sk: 'Architektúry' },
    items: ['Monolith', 'Microservices', 'Hexagonal'],
  },
  {
    id: 'ai-automation',
    label: { en: 'AI / Automation', sk: 'AI / Automatizácia' },
    items: [
      'Claude Code (agents, skills, hooks, MCP, custom status lines)',
      'MCP protocol & server development',
      'Prompt & workflow engineering',
    ],
  },
];

export const softSkills = {
  en: ['Critical thinking', 'Leadership', 'Time management', 'Problem-solving', 'Teamwork', 'Adaptability', 'Security mindset'],
  sk: ['Kritické myslenie', 'Líderstvo', 'Time management', 'Riešenie problémov', 'Tímová práca', 'Adaptabilita', 'Security mindset'],
} as const;
