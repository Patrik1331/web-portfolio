import type { CommercialProject } from '../models/types';

export const commercialProjects: readonly CommercialProject[] = [
  {
    id: 'siqma-pos40',
    name: { en: 'SIQMA POS40', sk: 'SIQMA POS40' },
    start: '02/2025',
    end: '05/2025',
    description: {
      en: 'Development of SIQMA platform components integrating self-service fueling terminals, POS systems and payment solutions into a unified transaction system.',
      sk: 'Vývoj komponentov platformy SIQMA integrujúcej samoobslužné tankovacie terminály, pokladničné systémy a platobné riešenia do jednotného transakčného systému.',
    },
    contribution: {
      en: 'Implementation of the customer-benefit system for partial or full POS-terminal payments. Bug fixing and testing using an internal gateway-response simulator to reproduce faults, validate fueling-terminal behavior, verify transaction logic, and map processes to UI operations.',
      sk: 'Implementácia systému zákazníckych benefitov pre čiastočné alebo úplné platby na POS termináloch. Oprava chýb a testovanie pomocou interného simulátora odpovedí brány — reprodukcia chýb, overenie správania tankovacích terminálov, kontrola logiky transakcií a ich mapovanie do UI operácií.',
    },
    stack: ['Java', 'POS integration', 'Fueling terminals'],
  },
  {
    id: 'gridscale-prepay',
    name: { en: 'Gridscale X Prepay (EnergyIP Prepay)', sk: 'Gridscale X Prepay (EnergyIP Prepay)' },
    start: '03/2024',
    end: '09/2024',
    description: {
      en: 'Prepaid energy services derived from MDM system data, enabling customers to manage energy consumption efficiently and avoid debts. Includes targeted system integration, real-time payment processing, notifications and country-specific tailoring.',
      sk: 'Riešenie pre predplatené energetické služby spracované z dát MDM systému, ktoré umožňujú zákazníkom efektívne spravovať spotrebu energie a predchádzať dlžobám. Cielená integrácia systémov, spracovanie platieb v reálnom čase, notifikácie a riešenia pre špecifické krajiny.',
    },
    contribution: {
      en: 'Implemented an API module for validating, charging and canceling payments received from a POS terminal. Handled minor UI change requests.',
      sk: 'Implementácia API modulu pre validovanie, nabíjanie a stornovanie platieb prichádzajúcich z POS terminálu. Menšie UI zmenové požiadavky.',
    },
    stack: ['Java', 'Spring Boot', 'REST', 'POS integration', 'SW360'],
  },
  {
    id: 'gridscale-mdm',
    name: { en: 'Gridscale X Meter Data Management (EnergyIP MDM)', sk: 'Gridscale X Meter Data Management (EnergyIP MDM)' },
    start: '03/2023',
    end: '02/2024',
    description: {
      en: 'An advanced data management system for meters that processes, validates, estimates and analyzes large volumes of data from smart meters periodically (electricity, water, gas). Enables data-stream processing, system integration, and performance optimization tailored to customer needs.',
      sk: 'Pokročilý systém na manažment dát z meračov, ktorý spracováva, validuje, odhaduje a analyzuje veľké objemy údajov zo smart meračov periodicky (elektrina, voda, plyn). Umožňuje spracovanie dátových tokov, integráciu systémov a optimalizáciu výkonu špecificky podľa potrieb zákazníka.',
    },
    contribution: {
      en: 'Designed and implemented a module for communication with the API of a telecom operator and a data visualization for monitoring active SIM cards. Handled minor change requests.',
      sk: 'Návrh a implementácia osobného modulu pre komunikáciu s API telekomunikačného operátora a vizualizácie dát pre monitoring aktívnych SIM kariet. Menšie zmenové požiadavky.',
    },
    stack: ['Java', 'Spring Boot', 'REST', 'SW360'],
  },
  {
    id: 'azu',
    name: {
      en: 'MS SR, AZU Archive — Applications for data collection: Archiving system',
      sk: 'MS SR, AZU Archive — Aplikácie pre zber údajov: Archivačný systém',
    },
    start: '03/2022',
    end: '06/2022',
    description: {
      en: 'Spring Boot application managing the archiving system for the AZU web application. Tailor-made Alfresco cloud as an archiving system with its own user GUI integrated on the AZU web application — archive and filter archived data per AZU role.',
      sk: 'Spring Boot aplikácia riadiaca archivačný systém pre webovú aplikáciu AZU. Alfresco cloud šitý na mieru ako archivačný systém s vlastným používateľským GUI integrovaným na webovú aplikáciu AZU — archivácia a filtrovanie archivovaných dát pre roly AZU.',
    },
    contribution: {
      en: 'Implementing the archiving application for electronically signing data containers, generating XSLT transformations to various formats, and building the back-end of the Alfresco cloud archiving solution.',
      sk: 'Implementácia archivačnej aplikácie pre volanie archivácie, XSLT transformácie pre rôzne formáty, ich elektronické podpísanie a archiváciu dát na Alfresco cloud. Tvorba XSLT transformácií. Implementácia Alfresco riešenia.',
    },
    stack: ['Spring Boot', 'Alfresco', 'XSLT', 'Electronic signing'],
  },
  {
    id: 'nextit-registry',
    name: {
      en: 'Registry application (bodyshop for Next:IT)',
      sk: 'Registratúra (bodyshop pre Next:IT)',
    },
    start: '10/2021',
    end: '04/2022',
    description: {
      en: 'Registry system for creation, editing, presentation and archiving of data.',
      sk: 'Registratúrny systém pre tvorbu, úpravu, prezentáciu a archiváciu dát.',
    },
    contribution: {
      en: 'Full-stack upgrade of the registry system (Angular 8 → 13). Implementation of new functionalities.',
      sk: 'Full-stack upgrade registratúrneho systému (Angular 8 → 13). Implementácia nových funkcionalít.',
    },
    stack: ['Angular 13', 'Keycloak', 'LDAP', 'OAuth 2'],
  },
  {
    id: 'ivis',
    name: {
      en: 'IVIS — Integrated Election Information System',
      sk: 'IVIS — Integrovaný volebný informačný systém',
    },
    client: {
      en: 'Statistical Office of the Slovak Republic',
      sk: 'Štatistický úrad Slovenskej republiky',
    },
    start: '10/2019',
    end: '12/2021',
    description: {
      en: 'Electronic services for preparing elections, referendums and voting; collection of results; presentation of interim and final results. Government-cloud integration added via Rancher, Helm, Docker, Wildfly.',
      sk: 'Elektronické služby pre prípravu volieb, referend a hlasovaní; zber výsledkov hlasovania a volieb; prezentácia priebežných a definitívnych výsledkov. Integrácia na vládny cloud cez Rancher, Helm, Docker a Wildfly.',
    },
    contribution: {
      en: 'Implementation of change requests across 2 election periods. Implementation and integration of the Government Cloud solution using Rancher, Helm, Nginx. Selenium and performance tests. Training and mentoring of new colleagues and part-timers.',
      sk: 'Implementácia zmenových požiadaviek pre 2 volebné obdobia. Implementácia a integrácia riešenia pre vládny cloud cez Rancher, Helm a Nginx. Implementácia Selenium a performance testov. Zaúčanie a vedenie nových kolegov a brigádnikov.',
    },
    stack: ['Vaadin', 'Scala', 'Java EE', 'Spring MVC', 'JAX-WS', 'WebSphere', 'Jetty', 'TestNG', 'Selenium', 'OpenLDAP', 'Oracle DB', 'Rancher', 'Helm', 'Docker', 'Wildfly'],
  },
  {
    id: 'crsr-eut',
    name: {
      en: 'CRSR, EUT — System for registration of stored goods',
      sk: 'CRSR, EUT — Systém pre evidenciu uskladneného tovaru',
    },
    start: '06/2021',
    end: '10/2021',
    description: {
      en: 'A system for registration, recording, issuing, evaluation and presentation of stored customs goods.',
      sk: 'Systém pre zápis, evidenciu a výdaj, vyhodnocovanie a prezentáciu uskladneného colného tovaru.',
    },
    contribution: {
      en: 'Support and minor change requests.',
      sk: 'Support a menšie zmenové požiadavky.',
    },
    stack: ['Spring Boot', 'Spring', 'SAP', 'Oracle DB', 'JasperReports'],
  },
  {
    id: 'sdmx',
    name: { en: 'Migration of SDMX Dictionary', sk: 'Migrácia SDMX slovníka' },
    start: '2021',
    end: '2021',
    description: {
      en: 'Migration of the SDMX dictionary application to the Liferay framework.',
      sk: 'Migrácia aplikácie SDMX slovník na framework Liferay.',
    },
    contribution: {
      en: 'Application migration for the Liferay framework.',
      sk: 'Migrácia aplikácie pre framework Liferay.',
    },
    stack: ['Liferay'],
  },
  {
    id: 'mirri-metais',
    name: {
      en: 'MIRRI, METAIS — Meta-information system',
      sk: 'MIRRI, METAIS — Metainformačný systém',
    },
    start: '04/2020',
    end: '10/2020',
    description: {
      en: 'IAM module architecture design, development team leadership, analysis and detailed functional specification, documentation, Proof of Concept in the preparatory phase, IAM implementation (Spring, Neo4J, OpenID Connect / OAuth 2, WebSphere AS), integration with surrounding systems.',
      sk: 'Návrh architektúry modulu IAM, vedenie vývojového tímu, tvorba analýzy a detailnej funkčnej špecifikácie a dokumentácie riešenia, Proof of Concept v prípravnej fáze projektu, implementácia modulu IAM (Spring, Neo4J, OpenID Connect / OAuth 2, WebSphere AS), integrácia s okolitými systémami.',
    },
    contribution: {
      en: 'Implementation of change requests. Speeding up development across modules.',
      sk: 'Implementácia zmenových požiadaviek. Zrýchlenie vývoja naprieč modulmi.',
    },
    stack: ['Spring', 'Neo4J', 'OpenID Connect', 'OAuth 2', 'IBM WebSphere AS'],
  },
  {
    id: 'nases-oek',
    name: {
      en: 'NASES, OEK — System for registration / payment of administrative fees',
      sk: 'NASES, OEK — Systém pre evidenciu / uhrádzanie správnych poplatkov',
    },
    start: '10/2019',
    end: '04/2020',
    description: {
      en: 'JEE web application for creation, registration and overview of payment orders for administrative fees.',
      sk: 'JEE webová aplikácia umožňujúca tvorbu, evidenciu a prehľady platobných predpisov na úhradu správnych poplatkov.',
    },
    contribution: {
      en: 'Support and change requests. Selenium test creation.',
      sk: 'Support a zmenové požiadavky. Tvorba Selenium testov.',
    },
    stack: ['Java EE', 'Spring MVC', 'JAX-WS', 'IBM WebSphere AS', 'IBM WebSphere Liberty', 'MSSQL', 'IBM DB2', 'Thymeleaf'],
  },
];
