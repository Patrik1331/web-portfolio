import type { PersonalProject } from '../models/types';

export const personalProjects: readonly PersonalProject[] = [
  {
    id: 'ai-cli',
    name: {
      en: 'AI CLI & Agent Ecosystem — Expertise',
      sk: 'AI CLI a agentový ekosystém — odbornosť',
    },
    status: { en: '2026 — present', sk: '2026 — súčasnosť' },
    summary: {
      en: 'Hands-on expertise with Claude Code internals, prompt and agent engineering, and the MCP protocol — used daily for real automation.',
      sk: 'Praktická skúsenosť s vnútrom Claude Code, prompt a agentovým inžinierstvom a MCP protokolom — používané denne na reálnu automatizáciu.',
    },
    highlights: {
      en: [
        'Claude Code internals: agents, skills, slash commands, hooks, settings.json configuration, custom status lines, MCP server wiring, permission modes, background tasks.',
        'Prompt & agent engineering: agent role design, subagent delegation, context budgeting, usage-limit protocols, token-optimization patterns.',
        'MCP protocol: server & tool design, schema definition, OAuth integration (Spotify MCP above).',
        'Automation design: event-driven hooks, workflow orchestration across Notion / ClickUp / Google Calendar / GitHub / Gmail MCPs.',
      ],
      sk: [
        'Vnútro Claude Code: agenti, skilly, slash príkazy, hooky, konfigurácia settings.json, vlastné status lines, napojenie MCP serverov, permission módy a background úlohy.',
        'Prompt a agentové inžinierstvo: dizajn rolí agentov, subagent delegácia, context budgeting, usage-limit protokoly, token-optimizačné vzory.',
        'MCP protokol: dizajn servera a nástrojov, definícia schém, OAuth integrácia (Spotify MCP vyššie).',
        'Dizajn automatizácie: event-driven hooky, orchestrácia workflow naprieč MCP serverami pre Notion / ClickUp / Google Calendar / GitHub / Gmail.',
      ],
    },
  },
  {
    id: 'personal-crm',
    name: { en: 'Personal CRM', sk: 'Osobné CRM' },
    status: { en: '2025 — present', sk: '2025 — súčasnosť' },
    summary: {
      en: 'Full-stack CRM I designed and ship as my main personal product — security-baseline first.',
      sk: 'Plno-stack CRM, ktoré som navrhol a vyvíjam ako svoj hlavný osobný produkt — s dôrazom na bezpečnostný základ.',
    },
    highlights: {
      en: [
        'Full-stack Angular 21 + Node.js / Express + PostgreSQL + Docker.',
        'Multi-environment Docker topology (dev / e2e / prod) with isolated port allocation and per-env .env files.',
        'Security baseline: JWT auth with guards & interceptors, parameterized SQL only, CORS whitelist, Helmet.js, rate limiting, Zod input validation at boundaries, soft deletes, .env never committed. Dedicated security-audit milestone (v0.9.0).',
        'Playwright E2E suite; feature-branch Git workflow with version tagging on every main merge.',
      ],
      sk: [
        'Plno-stack Angular 21 + Node.js / Express + PostgreSQL + Docker.',
        'Multi-environment Docker topológia (dev / e2e / prod) s izolovanou alokáciou portov a per-env .env súbormi.',
        'Bezpečnostný základ: JWT autentifikácia so strážcami a interceptormi, výhradne parametrizované SQL, CORS whitelist, Helmet.js, rate limiting, Zod validácia vstupov na hraniciach, soft delete, .env nikdy v repe. Samostatný míľnik bezpečnostného auditu (v0.9.0).',
        'Playwright E2E sada; feature-branch Git workflow s verziovaním pri každom merge do main.',
      ],
    },
    stack: ['Angular 21', 'Node.js', 'Express', 'PostgreSQL', 'Docker', 'JWT', 'Helmet', 'Zod', 'Playwright'],
    link: { label: 'github.com/Patrik1331/personal-crm', url: 'https://github.com/Patrik1331/personal-crm' },
  },
  {
    id: 'do-cloud',
    name: {
      en: 'Digital Ocean — Self-Hosted Cloud Services',
      sk: 'Digital Ocean — Self-Hosted cloud služby',
    },
    status: { en: 'Ongoing', sk: 'Prebieha' },
    summary: {
      en: 'Production Digital Ocean droplet hosting a handful of personal services behind a reverse proxy with monitoring and outage alerting.',
      sk: 'Produkčný Digital Ocean droplet hostujúci viacero osobných služieb za reverzným proxy s monitoringom a notifikáciami o výpadkoch.',
    },
    highlights: {
      en: [
        'Personal CRM — production deployment of the full-stack CRM.',
        'FileBrowser + rclone — unified file UI streaming three separate cloud storage providers through rclone into a single FileBrowser instance.',
        'Uptime Kuma — readiness and uptime monitoring for all deployed services.',
        'Signal CLI — outage-notification channel wired to Uptime Kuma; delivers Signal messages when a service drops or recovers.',
      ],
      sk: [
        'Osobné CRM — produkčný deployment plno-stackovej CRM aplikácie.',
        'FileBrowser + rclone — zjednotené súborové UI streamujúce tri rôzne cloud úložiská cez rclone do jednej FileBrowser inštancie.',
        'Uptime Kuma — monitoring dostupnosti a uptime všetkých nasadených služieb.',
        'Signal CLI — kanál notifikácií výpadkov napojený na Uptime Kuma; doručuje Signal správy keď služba padne alebo sa obnoví.',
      ],
    },
    focus: {
      en: 'Linux admin, Docker-based deployments, reverse proxy, DNS, alerting pipeline.',
      sk: 'Linux admin, Docker deploymenty, reverzný proxy, DNS, alerting pipeline.',
    },
    stack: ['Docker', 'Linux', 'Caddy / Nginx', 'rclone', 'FileBrowser', 'Uptime Kuma', 'Signal CLI'],
  },
  {
    id: 'rpi-devops',
    name: {
      en: 'Raspberry Pi — Self-Hosted DevOps Stack',
      sk: 'Raspberry Pi — Self-Hosted DevOps stack',
    },
    status: { en: 'Ongoing', sk: 'Prebieha' },
    summary: {
      en: 'Home-lab DevOps node — runs its own Git, Nexus and Jenkins, and exposes personal applications publicly with DDNS through a reverse proxy.',
      sk: 'Domáci DevOps uzol — beží na ňom vlastný Git, Nexus a Jenkins a cez DDNS s reverzným proxy publikuje osobné aplikácie do internetu.',
    },
    highlights: {
      en: [
        'Home-lab DevOps node self-hosting Git (GitHub-compatible server), Nexus (artifact repository) and Jenkins (CI/CD).',
        'Deployed personal applications publicly by reverse-proxying internal services to an external IP with DNS.',
        'Solved dynamic public IP changes via DDNS so the public hostname always resolves to the home network, even after ISP IP rotation.',
        'Availability: mount lifecycle across external cloud mounts, retry / backoff, graceful network-outage handling.',
      ],
      sk: [
        'Domáci DevOps uzol self-hostujúci Git (GitHub-kompatibilný server), Nexus (artefakt repozitár) a Jenkins (CI/CD).',
        'Nasadenie osobných aplikácií do internetu cez reverzný proxy z interných služieb na externú IP s DNS.',
        'Vyriešené dynamické zmeny verejnej IP cez DDNS — verejný hostname sa vždy preloží na domácu sieť, aj po rotácii IP od ISP.',
        'Dostupnosť: mount lifecycle pre externé cloud mounty, retry / backoff a zvládanie výpadkov siete.',
      ],
    },
    stack: ['Raspberry Pi OS', 'Git server', 'Nexus', 'Jenkins', 'DDNS', 'Nginx', 'Docker'],
  },
  {
    id: 'mcp-spotify',
    name: { en: 'MCP Server — Spotify', sk: 'MCP Server — Spotify' },
    status: { en: 'Completed', sk: 'Dokončené' },
    summary: {
      en: 'A Model Context Protocol server for Spotify — OAuth2, Web API integration, and a tool surface consumable by AI CLIs.',
      sk: 'Server pre Model Context Protocol pre Spotify — OAuth2, integrácia Web API a sada nástrojov použiteľná v AI CLI klientoch.',
    },
    highlights: {
      en: [
        'OAuth 2.0 flow against the Spotify Web API.',
        'Tool surface covering playback, queue, library, playlists and search.',
        'Consumed by Claude Code as an MCP server.',
      ],
      sk: [
        'OAuth 2.0 flow voči Spotify Web API.',
        'Sada nástrojov pokrývajúca playback, frontu, knižnicu, playlisty a vyhľadávanie.',
        'Použité v Claude Code ako MCP server.',
      ],
    },
    stack: ['Model Context Protocol', 'OAuth 2.0', 'Spotify Web API', 'TypeScript / Node.js'],
  },
];
