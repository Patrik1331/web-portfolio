import type { WorkExperience } from '../models/types';

export const workExperience: readonly WorkExperience[] = [
  {
    id: 'sb',
    company: 'Scheidt & Bachmann Slovensko s.r.o.',
    role: {
      en: 'Development Software Engineer',
      sk: 'Vývojový softvérový inžinier',
    },
    location: { en: 'Žilina, Slovakia', sk: 'Žilina, Slovensko' },
    start: '02/2025',
    end: '05/2025',
    description: {
      en: 'Worked on the SIQMA POS40 platform — integration of self-service fueling terminals, POS systems and payment solutions into a unified transaction system.',
      sk: 'Pracoval som na platforme SIQMA POS40 — integrácia samoobslužných tankovacích terminálov, pokladničných systémov a platobných riešení do jednotného transakčného systému.',
    },
    highlights: {
      en: [
        'Implemented the customer-benefit system for partial or full POS-terminal payments.',
        'Bug-fixing and testing using an internal gateway-response simulator — reproducing system faults, validating fueling-terminal behavior and verifying transaction logic.',
        'Mapped backend transaction flows to UI operations end-to-end.',
      ],
      sk: [
        'Implementácia systému zákazníckych benefitov pre čiastočné alebo úplné platby na POS termináloch.',
        'Oprava chýb a testovanie pomocou interného simulátora odpovedí brány — reprodukcia chýb systému, overenie správania tankovacích terminálov a kontrola logiky transakcií.',
        'Mapovanie backendových transakčných tokov na UI operácie end-to-end.',
      ],
    },
  },
  {
    id: 'siemens',
    company: 'Siemens s.r.o.',
    role: {
      en: 'Software Engineer',
      sk: 'Softvérový inžinier',
    },
    location: { en: 'Žilina, Slovakia', sk: 'Žilina, Slovensko' },
    start: '02/2023',
    end: '09/2024',
    description: {
      en: 'Full-stack delivery on the Gridscale X energy platform (Meter Data Management and Prepay) plus dependency / CVE hygiene via SW360.',
      sk: 'Plno-stackový vývoj na energetickej platforme Gridscale X (Meter Data Management a Prepay) plus správa závislostí a CVE hygiena cez SW360.',
    },
    highlights: {
      en: [
        'SW360 — dependency & CVE management: maintained third-party component entries for Gridscale X MDM / Prepay; added, cleared and tracked dependencies for CVE and license posture.',
        'Gridscale X MDM: designed and built a module communicating with a telecom-operator API and a visualization for monitoring active SIM cards.',
        'Gridscale X Prepay: implemented an API module for validating, charging and canceling POS-terminal payments.',
      ],
      sk: [
        'SW360 — správa závislostí a CVE: udržiaval som záznamy komponentov tretích strán pre Gridscale X MDM / Prepay; pridával, čistil a sledoval závislosti z pohľadu CVE a licencií.',
        'Gridscale X MDM: navrhol a implementoval modul pre komunikáciu s API telekomunikačného operátora a vizualizáciu pre monitoring aktívnych SIM kariet.',
        'Gridscale X Prepay: implementoval API modul na validovanie, nabíjanie a stornovanie platieb z POS terminálu.',
      ],
    },
    contact: { name: 'Jaroslav Karásek', email: 'jaroslav.karasek@siemens.com' },
  },
  {
    id: 'brainit',
    company: 'brainit.sk, s.r.o.',
    role: {
      en: 'Java Developer',
      sk: 'Java Developer',
    },
    location: { en: 'Žilina, Slovakia', sk: 'Žilina, Slovensko' },
    start: '10/2019',
    end: '06/2022',
    description: {
      en: 'Software-development house (~50 people) delivering custom software, web and mobile development, cybersecurity and IT staff augmentation across IT, government and automotive sectors. Bodyshopped across multiple government-sector projects in Slovakia.',
      sk: 'Softvérová spoločnosť (~50 ľudí) poskytujúca vývoj softvéru na mieru, web a mobil, kybernetickú bezpečnosť a IT staff augmentation pre IT, štátnu správu a automotive. Body-shop nasadenie na viacerých projektoch verejnej správy v SR.',
    },
    highlights: {
      en: [
        'Public-sector full-stack work — IVIS election system, NASES OEK, MIRRI METAIS, CRSR EUT, AZU Archive and the Next:IT registry.',
        'Full-stack Angular upgrade (8 → 13), IAM module design on Spring + Neo4J + OAuth 2 / OpenID Connect, Selenium + performance tests.',
        'Government Cloud integration via Rancher, Helm and Nginx. Training and mentoring of new colleagues and part-timers.',
      ],
      sk: [
        'Full-stack práca v štátnej správe — volebný systém IVIS, NASES OEK, MIRRI METAIS, CRSR EUT, AZU Archive a registratúra Next:IT.',
        'Full-stack upgrade Angularu (8 → 13), návrh IAM modulu na Spring + Neo4J + OAuth 2 / OpenID Connect, Selenium + performance testy.',
        'Integrácia na vládny cloud cez Rancher, Helm a Nginx. Zaúčanie a vedenie nových kolegov a brigádnikov.',
      ],
    },
    contact: { name: 'Michal Papučík', email: 'michal.papucik@brainit.sk' },
  },
  {
    id: 'jonckers',
    company: 'Jonckers Translation & Engineering s.r.o.',
    role: {
      en: 'Tester',
      sk: 'Tester',
    },
    location: { en: 'Žilina, Slovakia', sk: 'Žilina, Slovensko' },
    start: '09/2019',
    end: '10/2019',
    description: {
      en: 'Functional and linguistic testing.',
      sk: 'Funkčné a lingvistické testovanie.',
    },
  },
];
