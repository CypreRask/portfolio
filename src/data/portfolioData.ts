export type Lang = 'fr' | 'en';

export type CaseSlug = 'noepora' | 'humuscope' | 'insect-vision';

export type MaturityStatus =
  | 'production'
  | 'deployed_field'
  | 'research_public'
  | 'wip_hardware'
  | 'local_private'
  | 'rehabilitated'
  | 'prototype';

export interface LocalizedText {
  fr: string;
  en: string;
}

export interface ProjectImage {
  src: string;
  width: number;
  height: number;
  alt: LocalizedText;
  caption: LocalizedText;
}

export interface ProjectLink {
  label: LocalizedText;
  url: string;
  kind: 'demo' | 'github' | 'external' | 'offline';
  note?: LocalizedText;
}

export interface CaseStudy {
  slug: CaseSlug;
  title: LocalizedText;
  subtitle: LocalizedText;
  status: MaturityStatus;
  statusLabel: LocalizedText;
  contextTag: LocalizedText;
  summary: LocalizedText;
  keyFact: LocalizedText;
  coverImage: ProjectImage;
  gallery: ProjectImage[];
  links: ProjectLink[];
  stack: string[];
  pipelineSteps: {
    label: LocalizedText;
    detail: LocalizedText;
  }[];
  questions: {
    problem: LocalizedText;
    context: LocalizedText;
    role: LocalizedText;
    alternatives: LocalizedText;
    decisions: LocalizedText;
    built: LocalizedText;
    tested: LocalizedText;
    difficulties: LocalizedText;
    working: LocalizedText;
    limits: LocalizedText;
  };
  metrics: {
    label: LocalizedText;
    value: string;
    caveat: LocalizedText;
  }[];
}

export interface SecondaryProject {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  domain: 'systems' | 'instrumentation' | 'pedagogy';
  status: MaturityStatus;
  statusLabel: LocalizedText;
  role: LocalizedText;
  description: LocalizedText;
  whatWorks: LocalizedText;
  limits: LocalizedText;
  technologies: string[];
  image?: ProjectImage;
  links: ProjectLink[];
}

export interface MethodGroup {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  proofs: LocalizedText[];
}

export interface TimelineEntry {
  id: string;
  period: LocalizedText;
  title: LocalizedText;
  organization: LocalizedText;
  category: 'education' | 'research' | 'university' | 'civic' | 'field';
  description: LocalizedText;
}

export const uiCopy = {
  fr: {
    skipToContent: 'Aller au contenu principal',
    nav: {
      overview: 'Accueil',
      cases: 'Études de cas',
      projects: 'Autres réalisations',
      methods: 'Méthodes',
      background: 'Parcours',
      contact: 'Contact',
    },
    hero: {
      eyebrow: 'L3 Bio-informatique · Université Côte d’Azur (Nice)',
      roleNote: 'Option neurosciences intégratives · Candidatures Master 2027',
      headline: 'Mathis Steinmann',
      lead: 'Étudiant en troisième année de licence Bio-informatique, je travaille entre sciences du vivant, informatique et instrumentation. Je construis des prototypes matériels, des chaînes de données et des logiciels, en documentant ce qui fonctionne sur le terrain comme ce qui échoue.',
      primaryCta: 'Lire les études de cas',
      secondaryCta: 'GitHub',
      tertiaryCta: 'LinkedIn',
      diptychTitle: 'Travaux publics en cours',
    },
    sections: {
      casesTitle: 'Trois études de cas',
      casesIntro: 'Trois projets choisis pour montrer des terrains différents : une application web en production, un système matériel de terrain et un travail de recherche en vision artificielle.',
      openCase: 'Ouvrir l’étude de cas',
      copyLink: 'Copier le lien partageable',
      copiedLink: 'Lien copié',
      backToPortfolio: 'Retour au portfolio',
      caseLevels: {
        synthesis: 'Synthèse',
        architecture: 'Architecture et essais',
        limits: 'Difficultés et limites',
      },
      questionLabels: {
        problem: '1. Problème abordé',
        context: '2. Contexte',
        role: '3. Rôle exact',
        alternatives: '4. Pistes envisagées',
        decisions: '5. Choix retenus',
        built: '6. Ce qui a été construit',
        tested: '7. Ce qui a été testé',
        difficulties: '8. Difficultés rencontrées',
        working: '9. Ce qui fonctionne',
        limits: '10. Limites actuelles',
      },
      secondaryTitle: 'Autres réalisations et prototypes',
      secondaryIntro: 'Projets personnels, collectifs ou universitaires à des stades variés. Les statuts distinguent les outils utilisés au quotidien des montages encore en cours de mise au point.',
      filterAll: 'Tous',
      filterSystems: 'Systèmes et IA',
      filterInstrumentation: 'Instrumentation',
      filterPedagogy: 'Pédagogie bio',
      whatWorksLabel: 'Ce qui est opérationnel',
      limitsLabel: 'Limites et état',
      methodsTitle: 'Méthodes et compétences démontrables',
      methodsIntro: 'Plutôt qu’une liste de logos, voici les domaines pratiqués sur des projets vérifiables.',
      aiNoteTitle: 'Usage de l’IA dans le développement',
      aiNoteBody: 'J’utilise des assistants et agents IA pour accélérer l’écriture du code, des tests et de la documentation. Je définis l’architecture, les contraintes physiques ou scientifiques, les protocoles de vérification et le tri final des résultats.',
      backgroundTitle: 'Parcours académique et engagements',
      backgroundIntro: 'Formation en cours à Nice, stage et collaboration de recherche, contrats étudiants à l’université et mandats représentatifs.',
      contactTitle: 'Contact et liens',
      contactIntro: 'Pour échanger autour d’une candidature en master 2027, d’un projet scientifique ou d’un stage.',
      footerNote: 'Portfolio bilingue (FR / EN) sans suivi ni cookie publicitaire. Sources de données et limites vérifiées sur chaque fiche.',
    },
  },
  en: {
    skipToContent: 'Skip to main content',
    nav: {
      overview: 'Overview',
      cases: 'Case studies',
      projects: 'Other work',
      methods: 'Methods',
      background: 'Background',
      contact: 'Contact',
    },
    hero: {
      eyebrow: 'BSc Bioinformatics (3rd year) · Université Côte d’Azur (Nice)',
      roleNote: 'Elective track in integrative neuroscience · Applying for Master programs (2027)',
      headline: 'Mathis Steinmann',
      lead: 'Third-year Bioinformatics undergraduate working across biology, software engineering, and experimental instrumentation. I build hardware prototypes, data pipelines, and web tools, and report both working results and technical or metrological limits.',
      primaryCta: 'Read case studies',
      secondaryCta: 'GitHub',
      tertiaryCta: 'LinkedIn',
      diptychTitle: 'Public demos and hardware',
    },
    sections: {
      casesTitle: 'Three case studies',
      casesIntro: 'Three projects spanning different constraints: a deployed learning platform, an instrumented compost station, and computer vision research on insects.',
      openCase: 'Open case study',
      copyLink: 'Copy shareable link',
      copiedLink: 'Link copied',
      backToPortfolio: 'Back to portfolio',
      caseLevels: {
        synthesis: 'Summary',
        architecture: 'Architecture & tests',
        limits: 'Issues & limits',
      },
      questionLabels: {
        problem: '1. Problem addressed',
        context: '2. Context',
        role: '3. Exact role',
        alternatives: '4. Options considered',
        decisions: '5. Why these choices',
        built: '6. What was built',
        tested: '7. What was tested',
        difficulties: '8. Difficulties encountered',
        working: '9. What works today',
        limits: '10. Current limits',
      },
      secondaryTitle: 'Other projects and prototypes',
      secondaryIntro: 'Personal, collaborative, and university projects at different levels of maturity. Each card separates verified behavior from experimental or unfinished parts.',
      filterAll: 'All',
      filterSystems: 'Systems & AI',
      filterInstrumentation: 'Instrumentation',
      filterPedagogy: 'Bio pedagogy',
      whatWorksLabel: 'Verified behavior',
      limitsLabel: 'Limits & status',
      methodsTitle: 'Methods and demonstrable skills',
      methodsIntro: 'Grouped by engineering and scientific practice rather than raw tool logos.',
      aiNoteTitle: 'Use of AI in development',
      aiNoteBody: 'I use AI coding assistants and agents to speed up implementation, test suites, and documentation. I keep ownership of system architecture, physical or scientific constraints, verification protocols, and final validation.',
      backgroundTitle: 'Academic background and roles',
      backgroundIntro: 'Undergraduate training in Nice, research internship and ongoing collaboration, university student contracts, and elected civic roles.',
      contactTitle: 'Contact and links',
      contactIntro: 'Open to discussions regarding 2027 Master applications, research collaborations, or internships.',
      footerNote: 'Bilingual portfolio (FR / EN) with zero analytics or tracking cookies. Project claims and limits are bounded to observed tests.',
    },
  },
} as const;

export const contactInfo = {
  email: 'mathis.steinmann@outlook.fr',
  githubUrl: 'https://github.com/CypreRask',
  githubHandle: 'github.com/CypreRask',
  linkedinUrl: 'https://www.linkedin.com/in/mathis-steinmann-93b5851b9/',
  linkedinHandle: 'linkedin.com/in/mathis-steinmann-93b5851b9',
  location: { fr: 'Nice, France', en: 'Nice, France' },
};

const BASE = import.meta.env.BASE_URL;

export const caseStudies: CaseStudy[] = [
  {
    slug: 'noepora',
    title: { fr: 'Noépora Learn (ex-SmartRecall)', en: 'Noépora Learn (formerly SmartRecall)' },
    subtitle: {
      fr: 'Plateforme de révision universitaire avec fiches sourcées, répétition espacée et carte des notions',
      en: 'University study platform with source-linked notes, spaced repetition, and concept mapping',
    },
    status: 'production',
    statusLabel: { fr: 'En ligne (démo publique)', en: 'Live (public demo)' },
    contextTag: {
      fr: 'Projet personnel · Logiciel full-stack et évaluation LLM',
      en: 'Personal project · Full-stack software and LLM evaluation',
    },
    summary: {
      fr: 'Application web conçue pour transformer des cours universitaires en fiches reliées aux lignes sources, en questions vérifiées et en graphe de notions, afin de réviser avec un suivi FSRS plutôt que par cartes isolées.',
      en: 'Web platform built to turn university lecture notes into source-anchored study sheets, verified quizzes, and a concept graph, supporting FSRS spaced repetition rather than isolated flashcards.',
    },
    keyFact: {
      fr: 'Séparation stricte entre génération par modèles de langage et noyaux de calcul déterministes après détection d’erreurs d’unités.',
      en: 'Strict split between LLM text planning and deterministic calculation kernels after catching unit errors in free-form generations.',
    },
    coverImage: {
      src: `${BASE}images/noepora-ouverture.jpg`,
      width: 1280,
      height: 1000,
      alt: {
        fr: 'Page de démonstration publique de Noépora Learn montrant une fiche et des questions interactives',
        en: 'Noépora Learn public demo page showing a study sheet and interactive questions',
      },
      caption: {
        fr: 'Démonstration publique sur learn.noepora.fr/decouvrir (parcours sans compte).',
        en: 'Public interactive walkthrough at learn.noepora.fr/decouvrir (no login required).',
      },
    },
    gallery: [
      {
        src: `${BASE}images/noepora-fiche.jpg`,
        width: 960,
        height: 1425,
        alt: {
          fr: 'Vue cours à gauche et fiche structurée avec formules et renvois à droite',
          en: 'Split view with source lecture on the left and structured study sheet on the right',
        },
        caption: {
          fr: 'Planche I : correspondance directe entre le cours de neurophysiologie et la fiche générée.',
          en: 'Board I: direct line citations linking generated definitions back to the neurophysiology lecture.',
        },
      },
      {
        src: `${BASE}images/noepora-carte.jpg`,
        width: 960,
        height: 975,
        alt: {
          fr: 'Interface de QCM et carte des notions interconnectées dans Noépora Learn',
          en: 'Multiple-choice questions and interactive concept map in Noépora Learn',
        },
        caption: {
          fr: 'Planche II : questions à choix multiples liées aux notions et carte de navigation.',
          en: 'Board II: notion-linked questions and interactive concept graph.',
        },
      },
    ],
    links: [
      {
        label: { fr: 'Ouvrir la démo publique', en: 'Open public demo' },
        url: 'https://learn.noepora.fr/decouvrir',
        kind: 'demo',
      },
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'SvelteKit', 'TypeScript', 'FSRS', 'Docker', 'llama.cpp'],
    pipelineSteps: [
      {
        label: { fr: '1. Ingestion & ancrage', en: '1. Ingestion & anchoring' },
        detail: {
          fr: 'Découpage du cours et conservation des repères de lignes pour chaque définition.',
          en: 'Lecture chunking with line-level citations preserved for definitions.',
        },
      },
      {
        label: { fr: '2. Cascade IA contrôlée', en: '2. Guarded model cascade' },
        detail: {
          fr: 'Routage entre modèles locaux et API distantes avec validation de schéma JSON.',
          en: 'Routing across local and remote models with strict JSON schema validation.',
        },
      },
      {
        label: { fr: '3. Noyaux scientifiques', en: '3. Deterministic kernels' },
        detail: {
          fr: 'Calculs physiques/biologiques (Nernst, GHK, cinétique, optique) délégués à des noyaux vérifiés.',
          en: 'Physics and biology calculations (Nernst, GHK, kinetics, optics) executed by verified code.',
        },
      },
      {
        label: { fr: '4. Suivi & diagnostic', en: '4. Tracking & diagnostics' },
        detail: {
          fr: 'Répétition espacée FSRS, carte des notions et reprise des erreurs récurrentes.',
          en: 'FSRS scheduling, concept graph navigation, and error-pattern remediation.',
        },
      },
    ],
    questions: {
      problem: {
        fr: 'Les applications de fiches classiques reposent sur la saisie manuelle et isolent les cartes de leur contexte. À l’inverse, demander naïvement à un LLM de produire des fiches ou des simulateurs introduit des définitions hors cours et des erreurs de calcul silencieuses.',
        en: 'Traditional flashcard apps require manual entry and isolate items from lecture structure. Conversely, asking an LLM directly for study sheets or simulations introduces off-syllabus claims and silent calculation mistakes.',
      },
      context: {
        fr: 'Projet personnel démarré pendant ma licence pour mes propres révisions en biologie et physique, devenu une plateforme complète hébergée en ligne avec une vitrine publique ouverte sans inscription.',
        en: 'Personal project started during my BSc studies for biology and physics revision, later deployed online with a public account-free demonstration.',
      },
      role: {
        fr: 'Conception produit, architecture backend/frontend, mise en place des protocoles d’audit et de tests de fiabilité sur les modèles locaux et API, déploiement Docker/Nginx (avec assistance IA pour le code et les campagnes de tests).',
        en: 'Product design, backend and frontend architecture, reliability test protocols across local and API models, and Docker/Nginx deployment (using AI coding assistants for implementation and test generation).',
      },
      alternatives: {
        fr: 'Génération libre HTML/JS par les modèles pour les simulateurs interactifs vs assemblage paramétré à partir de noyaux scientifiques écrits et testés à la main.',
        en: 'Free-form HTML/JS generation by models for interactive labs versus parameterized selection over hand-written, tested scientific kernels.',
      },
      decisions: {
        fr: 'Après audit quantitatif des générations libres (erreurs de facteurs 1000 sur des unités ou courbes physiquement fausses), le mode libre a été bloqué au profit d’une architecture à noyaux déterministes validés.',
        en: 'After auditing free-form outputs (finding 1000x unit mismatches and physically flat curves), free generation was gated behind validated deterministic simulation kernels.',
      },
      built: {
        fr: 'Backend FastAPI, base PostgreSQL + pgvector, tâches durables de génération, moteur FSRS, frontend SvelteKit, carte des notions, système de diagnostic en 3 questions et parcours public en 3 planches sur learn.noepora.fr/decouvrir.',
        en: 'FastAPI backend, PostgreSQL + pgvector store, durable task runner, FSRS engine, SvelteKit frontend, concept map, 3-question diagnostic flow, and public walkthrough at learn.noepora.fr/decouvrir.',
      },
      tested: {
        fr: 'Recettes bout en bout sur serveur de staging, plus de 4 500 tests backend et un audit de justesse scientifique sur 42 prototypes de laboratoires générés (diffraction, électrolyse, glycémie, cytocinèse).',
        en: 'End-to-end staging checks, over 4,500 backend tests, and a scientific accuracy audit across 42 generated lab prototypes (diffraction, electrolysis, glycemia, cytokinesis).',
      },
      difficulties: {
        fr: 'Trois écueils majeurs identifiés en conditions réelles : troncature de réponses JSON sous plafond de jetons, modèles locaux consommant leur budget en réflexion interne sans sortie exploitable, et 17 simulateurs sur 42 jugés faux ou partiels lors de l’audit scientifique.',
        en: 'Three concrete failure modes surfaced in testing: JSON truncation under tight token caps, local models spending their token budget on reasoning with empty output, and 17 out of 42 free-form labs failing physics/unit checks.',
      },
      working: {
        fr: 'La lecture de fiches ancrées aux lignes du cours, les QCM avec correction côté serveur, la planification FSRS, la carte des notions et la démonstration publique fonctionnent en production.',
        en: 'Source-linked study sheets, server-graded quizzes, FSRS scheduling, concept map navigation, and the public demo run reliably in production.',
      },
      limits: {
        fr: 'Le dépôt reste privé. Les liens entre notions affichés aujourd’hui en production sont des inférences de proximité plutôt que des prérequis certifiés par un enseignant ; l’atlas « Galaxie » est encore en phase d’intégration.',
        en: 'The source repository remains private. Currently displayed concept links are proximity inferences rather than teacher-validated prerequisites, and the next-generation Galaxy map view is still awaiting production rollout.',
      },
    },
    metrics: [
      {
        label: { fr: 'Audit laboratoires générés', en: 'Generated labs audit' },
        value: '17 / 42 faux ou partiels',
        caveat: {
          fr: 'Mesure interne (nov. 2026) ayant motivé le verrouillage vers des noyaux déterministes.',
          en: 'Internal audit (Nov 2026) that led to gating free generation behind deterministic kernels.',
        },
      },
      {
        label: { fr: 'Traçabilité des définitions', en: 'Definition traceability' },
        value: 'Ancrage ligne à ligne',
        caveat: {
          fr: 'Les fiches générées sans extrait source restent signalées comme connaissance générale.',
          en: 'Entries lacking a matching lecture excerpt are flagged as general knowledge.',
        },
      },
    ],
  },
  {
    slug: 'humuscope',
    title: { fr: 'Humuscope (ex-SmartCompost)', en: 'Humuscope (formerly SmartCompost)' },
    subtitle: {
      fr: 'Composteur instrumenté sous LoRaWAN, critique métrologique et médiation biologique',
      en: 'LoRaWAN-instrumented composter, metrological critique, and biology outreach platform',
    },
    status: 'deployed_field',
    statusLabel: { fr: 'Site public + prototype terrain', en: 'Public site + field hardware' },
    contextTag: {
      fr: 'Mission Éco-Responsable UniCA · Électronique, IoT et pédagogie',
      en: 'UniCA Eco-Mission · Hardware, IoT, and science outreach',
    },
    summary: {
      fr: 'Chaîne complète allant d’un boîtier de capteurs ESP32/LoRaWAN autonome sur batterie solaire jusqu’à un site pédagogique en pixel art distinguant strictement mesures terrain, données absentes et modèles hypothétiques.',
      en: 'End-to-end system connecting a solar-powered ESP32/LoRaWAN sensor node to a pixel-art educational web app that strictly separates field measurements, missing channels, and simplified models.',
    },
    keyFact: {
      fr: 'L’analyse des 42 relevés terrain a prouvé que la sonde thermique mesurait l’air du boîtier (−1,5 °C constant) plutôt que le cœur du compost.',
      en: 'Analysis of 42 field frames revealed the thermal probe tracked enclosure air (constant -1.5 °C offset) rather than compost core heat.',
    },
    coverImage: {
      src: `${BASE}images/humuscope-capteurs.webp`,
      width: 960,
      height: 1274,
      alt: {
        fr: 'Face capteurs du boîtier électronique Humuscope avec pastilles de protection ePTFE',
        en: 'Sensor side of the Humuscope enclosure showing ePTFE protective membranes',
      },
      caption: {
        fr: 'Chambre de mesure du boîtier prototype avec membranes ePTFE et capteurs gaz/CO₂.',
        en: 'Measurement chamber of the prototype enclosure with ePTFE membranes and gas/CO2 sensors.',
      },
    },
    gallery: [
      {
        src: `${BASE}images/humuscope-electronique.webp`,
        width: 960,
        height: 1274,
        alt: {
          fr: 'Face sèche du boîtier électronique montrant l’ESP32, la carte Heltec LoRa et le câblage',
          en: 'Dry electronics side showing the ESP32, Heltec LoRa board, and wiring',
        },
        caption: {
          fr: 'Face sèche : ESP32 principal, Heltec LoRa 32 V3, ADS1115 et étage d’alimentation.',
          en: 'Dry side: main ESP32, Heltec LoRa 32 V3, ADS1115 ADC, and power stage.',
        },
      },
      {
        src: `${BASE}images/humuscope-support.webp`,
        width: 1200,
        height: 800,
        alt: {
          fr: 'Étude de support mécanique pour l’implantation sur composteur',
          en: 'Mechanical mounting study for the composter enclosure',
        },
        caption: {
          fr: 'Étude mécanique du support de fixation et d’étanchéité.',
          en: 'Mechanical mounting and sealing study.',
        },
      },
    ],
    links: [
      {
        label: { fr: 'Explorer Humuscope', en: 'Explore Humuscope' },
        url: 'https://humuscope.noepora.fr',
        kind: 'demo',
      },
    ],
    stack: ['ESP32', 'Heltec LoRa 32 V3', 'LoRaWAN', 'TTN', 'MQTT', 'SCD41', 'RS485 Modbus', 'FastAPI', 'SQLite', 'Svelte'],
    pipelineSteps: [
      {
        label: { fr: '1. Acquisition embarquée', en: '1. Embedded sensing' },
        detail: {
          fr: 'ESP32 : préchauffe de 20 min des capteurs MOS, lectures I2C/UART/RS485, trame CRC.',
          en: 'ESP32: 20-min MOS preheat, I2C/UART/RS485 reads, framed payload with CRC.',
        },
      },
      {
        label: { fr: '2. Transport LoRaWAN', en: '2. LoRaWAN transport' },
        detail: {
          fr: 'Heltec LoRa 32 V3 sur EU868 vers The Things Network puis ingestion MQTT/SQLite.',
          en: 'Heltec LoRa 32 V3 over EU868 to The Things Network, MQTT, and SQLite.',
        },
      },
      {
        label: { fr: '3. Diagnostic honnête', en: '3. Honest diagnostics' },
        detail: {
          fr: '4 états qualifiés par concordance d’instruments distincts ; aucune note de santé fictive.',
          en: '4 states gated by cross-instrument agreement; no invented percentage health score.',
        },
      },
      {
        label: { fr: '4. Médiation double niveau', en: '4. Two-tier outreach' },
        detail: {
          fr: 'Site humuscope.noepora.fr en modes Simple et Scientifique avec 5 jeux éducatifs.',
          en: 'Web platform at humuscope.noepora.fr in Simple and Scientific modes with 5 interactive games.',
        },
      },
    ],
    questions: {
      problem: {
        fr: 'Sur un composteur universitaire, l’observation visuelle ne permet pas de documenter les phases (assèchement, reprise, maturation) ni de relier ces phénomènes aux cycles biologiques du sol pour le public.',
        en: 'Visual inspection of a campus composter cannot objectively document drying or active phases, nor link measurements to soil biological cycles for students and visitors.',
      },
      context: {
        fr: 'Projet démarré lors de mes contrats étudiants pour la Mission Éco-Responsable d’Université Côte d’Azur, puis refondu sur le plan matériel (V2) et éditorial avec le site public Humuscope.',
        en: 'Started during student contracts for Université Côte d’Azur’s Eco-Mission, then rebuilt on the hardware side (V2) and paired with the Humuscope web platform.',
      },
      role: {
        fr: 'Conception et assemblage du boîtier capteurs, firmware ESP32/Heltec, chaîne LoRaWAN/MQTT/FastAPI, rédaction et audit scientifique du site pédagogique.',
        en: 'Sensor enclosure design and soldering, ESP32/Heltec firmware, LoRaWAN/MQTT/FastAPI pipeline, and scientific review of the educational site.',
      },
      alternatives: {
        fr: 'Sonde unique température/humidité en Wi-Fi vs station multi-capteurs autonome sur batterie LiFePO4 12,8 V + solaire transmise en LoRaWAN.',
        en: 'Single Wi-Fi temperature/humidity node versus a solar + 12.8 V LiFePO4 multi-sensor LoRaWAN station.',
      },
      decisions: {
        fr: 'Choix d’une séparation physique en deux faces (chambre humide protégée par membranes ePTFE d’un côté, électronique sèche de l’autre) et d’un contrat strict d’affichage : toute donnée absente reste « — » et non zéro.',
        en: 'Two-sided enclosure layout (ePTFE-protected sensor chamber vs dry electronics) and a strict UI contract where missing or invalid sensor channels never fall back to zero.',
      },
      built: {
        fr: 'Boîtier ESP32 + Heltec LoRa V3 (SCD41 CO2, AHT20 contrôle, MQ-137, TGS2611, SC16-CO, SC05-H2S, sonde sol RS485), backend FastAPI/SQLite et application web SvelteKit auditée (182 tests JS, 25 tests Python).',
        en: 'ESP32 + Heltec LoRa V3 node (SCD41 CO2, control AHT20, MQ-137, TGS2611, SC16-CO, SC05-H2S, RS485 soil probe), FastAPI/SQLite backend, and audited SvelteKit web app (182 JS tests, 25 Python tests).',
      },
      tested: {
        fr: 'Validation de bout en bout sur 1 741 trames de banc d’établi et 42 relevés terrain (juillet-août 2026), vérification du modèle thermique sur une trame passée et audit de contenu biologique sur 258/306 états bureau et mobile.',
        en: 'End-to-end validation across 1,741 bench frames and 42 field frames (July-Aug 2026), backtesting of the thermal model, and biology content audit across 258/306 desktop and mobile states.',
      },
      difficulties: {
        fr: 'L’audit des 42 trames terrain a révélé que la sonde thermique affichait un décalage constant de −1,5 °C par rapport à l’air du boîtier : elle mesurait l’air ambiant et non la matière. Le jumeau thermique prévoyait 20,0–24,2 °C là où 28,9 °C ont été mesurés.',
        en: 'Reviewing the 42 field readings exposed a steady -1.5 °C offset against the control air probe: the thermal sensor was reading enclosure air, not compost core heat. Thermal forecasting predicted 20.0-24.2 °C when 28.9 °C occurred.',
      },
      working: {
        fr: 'La chaîne LoRaWAN -> TTN -> API -> site public est fonctionnelle ; quatre instruments distincts (humidité sol, conductivité, CO2, capteurs MOS) concordent pour détecter l’assèchement ; l’interface publique fonctionne sur bureau et mobile.',
        en: 'The LoRaWAN -> TTN -> API -> web pipeline runs end to end; four independent sensors consistently track drying; the public educational site passes responsive and accessibility checks.',
      },
      limits: {
        fr: 'La sonde thermique doit être déplacée au cœur du compost pour observer une phase thermophile ; les capteurs MOS dépendent de l’humidité (tendance relative uniquement) ; pas de mesure directe du rapport C/N total.',
        en: 'The thermal probe must be placed inside the compost core to measure true heating; MOS gas sensors remain humidity-dependent (relative trends only); total C/N ratio is not directly measured.',
      },
    },
    metrics: [
      {
        label: { fr: 'Relevés terrain analysés', en: 'Field frames analyzed' },
        value: '42 terrain (+ 1 741 banc)',
        caveat: {
          fr: 'Séparation stricte entre essais sur établi et mesures réelles dans le composteur.',
          en: 'Bench-test frames are explicitly excluded from field diagnostic claims.',
        },
      },
      {
        label: { fr: 'Concordance assèchement', en: 'Drying trend agreement' },
        value: 'Humidité 100 % -> 21 %',
        caveat: {
          fr: 'Confirmée en parallèle par conductivité (2 731 -> 108) et baisse du CO2 (687 -> 490 ppm).',
          en: 'Corroborated by soil conductivity (2,731 -> 108) and CO2 drop (687 -> 490 ppm).',
        },
      },
    ],
  },
  {
    slug: 'insect-vision',
    title: {
      fr: 'Vision entomologique : de SmartHive (FabLab) à AutoTrain (Inria)',
      en: 'Insect computer vision: from SmartHive (FabLab) to AutoTrain (Inria)',
    },
    subtitle: {
      fr: 'Détection d’insectes, apprentissage actif et protocoles d’évaluation de la généralisation',
      en: 'Insect detection, active learning, and out-of-domain generalization protocols',
    },
    status: 'research_public',
    statusLabel: { fr: 'SmartHive public · Travaux Inria confidentiels', en: 'SmartHive public · Inria work non-public' },
    contextTag: {
      fr: 'FabLab Valrose & Centre Inria d’Université Côte d’Azur',
      en: 'FabLab Valrose & Centre Inria d’Université Côte d’Azur',
    },
    summary: {
      fr: 'Continuité entre un prototype apicole au FabLab (détection abeilles/frelons embarquée et télémétrie LoRaWAN) et mes travaux à l’Inria sur l’évaluation scientifique de pipelines de vision sur insectes.',
      en: 'Continuity from a campus FabLab smart-hive prototype (on-device bee/hornet detection and LoRaWAN telemetry) to my research work at Inria evaluating insect-vision pipelines.',
    },
    keyFact: {
      fr: 'Code et données Inria non publiables : l’étude de cas présente l’architecture publique SmartHive et la méthodologie scientifique sans divulguer de résultats internes.',
      en: 'Inria code, datasets, and internal metrics remain confidential; this study documents the public SmartHive prototype and experimental methodology.',
    },
    coverImage: {
      src: `${BASE}images/smarthive-ruche.jpg`,
      width: 1600,
      height: 1204,
      alt: {
        fr: 'Prototype matériel de ruche connectée SmartHive issu du dépôt public',
        en: 'SmartHive hardware prototype from the public repository',
      },
      caption: {
        fr: 'Prototype SmartHive issu du dépôt public CypreRask/Ruche-public (FabLab).',
        en: 'SmartHive hardware prototype from the public CypreRask/Ruche-public repository.',
      },
    },
    gallery: [
      {
        src: `${BASE}images/smarthive-dashboard.png`,
        width: 1024,
        height: 485,
        alt: {
          fr: 'Interface de suivi temps réel SmartHive affichant télémétrie et événements de détection',
          en: 'SmartHive real-time monitoring interface showing telemetry and detection events',
        },
        caption: {
          fr: 'Tableau de bord SvelteKit du prototype SmartHive (télémétrie et événements vidéo).',
          en: 'SvelteKit dashboard from the SmartHive prototype (telemetry and detection feed).',
        },
      },
    ],
    links: [
      {
        label: { fr: 'Voir Ruche-public sur GitHub', en: 'View Ruche-public on GitHub' },
        url: 'https://github.com/CypreRask/Ruche-public',
        kind: 'github',
      },
    ],
    stack: ['Python', 'PyTorch', 'YOLO / NCNN', 'OpenCV', 'Tracking vidéo', 'LoRaWAN ABP', 'FastAPI', 'SvelteKit'],
    pipelineSteps: [
      {
        label: { fr: '1. Prototype SmartHive', en: '1. SmartHive prototype' },
        detail: {
          fr: 'Reprise de la brique vision sur un projet initié au FabLab (encadrement D. Orlandi).',
          en: 'Took over the vision module on a FabLab smart-hive project (supervised by D. Orlandi).',
        },
      },
      {
        label: { fr: '2. Inférence embarquée', en: '2. Edge inference' },
        detail: {
          fr: 'Export YOLO vers NCNN pour exécution sur Raspberry Pi ou poste de laboratoire.',
          en: 'YOLO export to NCNN for execution on Raspberry Pi or lab workstation.',
        },
      },
      {
        label: { fr: '3. Travaux Inria (détection & active learning)', en: '3. Inria work (detection & active learning)' },
        detail: {
          fr: 'Comparaisons contrôlées multi-graines et étude critique de l’apprentissage actif.',
          en: 'Multi-seed controlled benchmarks and critical evaluation of active-selection strategies.',
        },
      },
      {
        label: { fr: '4. Suivi & traits biologiques', en: '4. Tracking & biological traits' },
        detail: {
          fr: 'Représentations visuelles, suivi multi-images et validation sans fuite de données.',
          en: 'Visual representations, multi-frame tracking, and leak-free holdout validation.',
        },
      },
    ],
    questions: {
      problem: {
        fr: 'Observer l’activité d’insectes (prédation par le frelon asiatique ou suivi de pollinisateurs) demande des détecteurs qui tiennent hors de leur rucher ou site d’entraînement, tout en limitant le coût d’annotation manuelle et la consommation électrique sur le terrain.',
        en: 'Monitoring insect activity (hornet predation or pollinator tracking) requires detectors that generalize beyond their training site while keeping annotation effort and field power consumption manageable.',
      },
      context: {
        fr: 'D’abord abordé au FabLab Valrose sur SmartHive (projet collectif initié sous l’encadrement de Didier Orlandi), puis approfondi depuis avril 2026 au Centre Inria d’Université Côte d’Azur (stage d’avril à août 2026, suivi d’une collaboration externe).',
        en: 'First explored at FabLab Valrose on SmartHive (a collective project supervised by Didier Orlandi), then expanded since April 2026 at Centre Inria d’Université Côte d’Azur (internship Apr-Aug 2026, ongoing external collaboration).',
      },
      role: {
        fr: 'Sur SmartHive : développement principal de la brique de vision par ordinateur et intégration au suivi temps réel. À l’Inria : contribution au développement des pipelines d’évaluation, expériences contrôlées et analyse critique des métriques.',
        en: 'On SmartHive: lead work on the computer vision module and real-time integration. At Inria: development of evaluation pipelines, controlled experiments, and critical metric analysis.',
      },
      alternatives: {
        fr: 'Sur le terrain : inférence vidéo continue sur Raspberry Pi vs déclenchement acoustique ou migration basse consommation vers microcontrôleur. Côté recherche : sélection active guidée vs échantillonnage aléatoire à budget égal.',
        en: 'In the field: continuous Raspberry Pi inference vs acoustic triggering or low-power STM32 migration. In research: guided active selection vs random sampling at equal annotation budget.',
      },
      decisions: {
        fr: 'Séparer clairement la vitrine publique FabLab (Ruche-public) des dépôts de recherche Inria, et imposer une discipline d’évaluation stricte : toute donnée utilisée pour régler un seuil ou un modèle est marquée consommée et exclue du jeu de validation final.',
        en: 'Keep the public FabLab prototype strictly separated from Inria research repositories, and enforce holdout hygiene where any dataset touched during tuning is marked consumed.',
      },
      built: {
        fr: 'Pour SmartHive : pipeline YOLO/NCNN, backend FastAPI/WebSocket et tableau de bord SvelteKit (dépôt public Ruche-public). Pour AutoTrain : outillage modulaire de détection, revue d’annotations, suivi et évaluation (dépôt privé).',
        en: 'For SmartHive: YOLO/NCNN pipeline, FastAPI/WebSocket backend, and SvelteKit dashboard (public Ruche-public repo). For AutoTrain: modular detection, review, tracking, and evaluation tooling (private repo).',
      },
      tested: {
        fr: 'Essais d’export embarqué et de détection vidéo sur SmartHive ; campagnes d’entraînement multi-graines et comparaisons contrôlées (détection, représentations, apprentissage actif, suivi) dans le cadre Inria.',
        en: 'Edge export and video detection runs on SmartHive; multi-seed training campaigns and controlled comparisons (detection, representations, active learning, tracking) within the Inria project.',
      },
      difficulties: {
        fr: 'Sur SmartHive, l’autonomie énergétique sur batterie reste le verrou principal et les copies FabLab/JPO ont divergé. Côté recherche, plusieurs hypothèses prometteuses sur le papier se sont révélées non concluantes sous protocole strict (résultats négatifs ou absence de gain face au hasard).',
        en: 'On SmartHive, battery autonomy remains the main bottleneck and two local variants diverged. On the research side, several promising hypotheses proved inconclusive or failed to beat random baselines under controlled protocols.',
      },
      working: {
        fr: 'Le prototype logiciel SmartHive (détection + télémétrie + UI) tourne en conditions de laboratoire ; les protocoles de test Inria permettent de trancher objectivement entre résultats exploitables et pistes « NO-GO ».',
        en: 'The SmartHive software stack (detection + telemetry + UI) runs in lab conditions; the Inria evaluation workflow cleanly distinguishes reproducible evidence from NO-GO directions.',
      },
      limits: {
        fr: 'Le code, les corpus vidéo et les résultats chiffrés d’AutoTrain restent non publics par respect du cadre Inria. Sur Ruche-public, le matériel est en migration vers une architecture basse consommation et les clés LoRaWAN de test devront être régénérées avant tout redéploiement.',
        en: 'AutoTrain code, datasets, and internal benchmarks remain non-public under Inria policy. On Ruche-public, hardware is undergoing a low-power redesign and test LoRaWAN keys must be rotated before field deployment.',
      },
    },
    metrics: [
      {
        label: { fr: 'Statut de publication', en: 'Publication status' },
        value: 'SmartHive public / Inria privé',
        caveat: {
          fr: 'Aucune donnée ni figure interne Inria n’est exposée sur ce site.',
          en: 'No internal Inria datasets or unpublished figures are disclosed here.',
        },
      },
      {
        label: { fr: 'Règle de validation', en: 'Validation policy' },
        value: 'Résultats négatifs conservés',
        caveat: {
          fr: 'Les expériences non concluantes restent documentées au même titre que les réussites.',
          en: 'Inconclusive and negative runs are recorded alongside positive baselines.',
        },
      },
    ],
  },
];

export const secondaryProjects: SecondaryProject[] = [
  {
    id: 'pythia',
    title: { fr: 'Pythia & Héphaïstos (+ satellite ESP32-S3)', en: 'Pythia & Hephaistos (+ ESP32-S3 satellite)' },
    subtitle: {
      fr: 'Assistant conversationnel local, moteur agentique durable et prototype vocal embarqué',
      en: 'Local-first AI assistant, durable agentic runtime, and embedded voice prototype',
    },
    domain: 'systems',
    status: 'wip_hardware',
    statusLabel: { fr: 'Logiciel actif · Matériel en montage', en: 'Active software · Hardware in progress' },
    role: { fr: 'Projet personnel', en: 'Personal project' },
    description: {
      fr: 'Plateforme locale pilotant des modèles llama.cpp (sur GPU local ou nœud distant privé) avec deux modes : un chat documentaire avec recherche web SearXNG et un moteur agentique (Héphaïstos) doté de tâches persistantes, verrous d’espace de travail et points de restauration SHA-256.',
      en: 'Local-first platform orchestrating llama.cpp models (on local GPU or private remote nodes) across two modes: a document chat with SearXNG search and an agentic runtime (Hephaistos) with durable tasks, workspace write locks, and SHA-256 rollback manifests.',
    },
    whatWorks: {
      fr: 'Hub Python/SQLite WAL, gestion des créneaux modèles, inspecteur d’exécution SSE, navigateur headless CDP isolé et suite de tests pytest sous CI.',
      en: 'Python/SQLite WAL hub, model slot leasing, SSE run inspector, isolated Chrome CDP browser verification, and pytest CI.',
    },
    limits: {
      fr: 'Le satellite vocal matériel sur ESP32-S3 (micro I2S INMP441 + ampli MAX98357A) dispose de son firmware de test I2S, mais l’enceinte physique reste à assembler et flasher.',
      en: 'The ESP32-S3 voice satellite (INMP441 mic + MAX98357A amp) has bring-up I2S firmware written, but the physical enclosure is not yet assembled or flashed.',
    },
    technologies: ['Python', 'SQLite WAL', 'llama.cpp', 'WebSockets', 'Chrome CDP', 'ESP32-S3', 'I2S'],
    links: [],
  },
  {
    id: 'midas',
    title: { fr: 'MIDAS (SmartPortefeuille V2)', en: 'MIDAS (SmartPortefeuille V2)' },
    subtitle: {
      fr: 'Gestion patrimoniale locale à grand livre déterministe et analyse IA cloisonnée',
      en: 'Local-first portfolio tracker with deterministic ledger and isolated AI analysis',
    },
    domain: 'systems',
    status: 'local_private',
    statusLabel: { fr: 'Opérationnel en local (privé)', en: 'Local production (private)' },
    role: { fr: 'Projet personnel', en: 'Personal project' },
    description: {
      fr: 'Application locale (FastAPI, SvelteKit, SQLite, DuckDB) reposant sur un journal comptable append-only en arithmétique Decimal et des valorisations point-in-time sans fuite future. L’IA sert à la recherche et à la synthèse sans jamais modifier le grand livre.',
      en: 'Local application (FastAPI, SvelteKit, SQLite, DuckDB) built on an append-only Decimal accounting ledger and point-in-time valuations without look-ahead bias. AI layers handle research and synthesis without ever touching reference balances.',
    },
    whatWorks: {
      fr: 'Moteur comptable, conversions multi-devises, import CSV/Excel, sauvegardes automatiques et mode démonstration isolé sur données synthétiques.',
      en: 'Accounting core, multi-currency conversion, CSV/Excel import, automated backups, and an isolated synthetic demo mode.',
    },
    limits: {
      fr: 'Données personnelles strictement privées (dépôt et bases non publiés) ; certaines règles personnelles de rééquilibrage et l’historique immobilier restent en calibration.',
      en: 'Personal financial data remains strictly private (repo and databases offline); personal rebalancing thresholds and real-estate history remain partial.',
    },
    technologies: ['Python', 'FastAPI', 'SvelteKit', 'DuckDB', 'SQLite', 'Decimal Ledger', 'pytest'],
    links: [],
  },
  {
    id: 'sismographe',
    title: { fr: 'Sismographe universitaire', en: 'University seismograph retrofit' },
    subtitle: {
      fr: 'Réhabilitation électronique et acquisition temps réel d’un instrument de laboratoire (L2)',
      en: 'Hardware repair, calibration, and real-time acquisition for a lab seismograph (Year 2)',
    },
    domain: 'instrumentation',
    status: 'rehabilitated',
    statusLabel: { fr: 'Projet collectif L2', en: 'Year-2 group project' },
    role: {
      fr: 'Diagnostic matériel, conditionnement analogique, calibration et chaîne Edge (avec Irem Su Cone et Alex Rognone, encadré par Didier Orlandi)',
      en: 'Hardware diagnostics, analog conditioning, calibration, and edge pipeline (with Irem Su Cone and Alex Rognone, supervised by Didier Orlandi)',
    },
    description: {
      fr: 'Remise en service d’un sismographe universitaire déconnecté : réparation de l’étage de conditionnement analogique, étalonnage sur événements sismiques de référence, numérisation sur Raspberry Pi et publication MQTT vers l’infrastructure universitaire.',
      en: 'Restored a disconnected laboratory seismograph: repaired the analog conditioning stage, calibrated against known seismic events, digitized on a Raspberry Pi, and streamed via MQTT to university servers.',
    },
    whatWorks: {
      fr: 'Chaîne d’acquisition physique réparée et calibrée en L2 ; le site universitaire final a été mis en ligne côté encadrement.',
      en: 'Physical acquisition and calibration completed during Year 2; final public dashboard hosted by university staff.',
    },
    limits: {
      fr: 'Le serveur universitaire hébergeant l’interface (eftis.univ-cotedazur.fr/sismographe/) est actuellement inaccessible depuis l’extérieur (délai d’attente dépassé).',
      en: 'The university endpoint (eftis.univ-cotedazur.fr/sismographe/) currently times out from outside networks.',
    },
    technologies: ['Électronique analogique', 'Calibration', 'Raspberry Pi', 'Python', 'ObsPy', 'MQTT'],
    links: [
      {
        label: { fr: 'Adresse universitaire (hors ligne hors campus)', en: 'University URL (currently unreachable)' },
        url: 'https://eftis.univ-cotedazur.fr/sismographe/',
        kind: 'offline',
      },
    ],
  },
  {
    id: 'neurone-neurolab',
    title: { fr: 'Maquette Neurone & NeuroLab', en: 'Neuron physical model & NeuroLab' },
    subtitle: {
      fr: 'Pédagogie tangible et simulateurs hors ligne de neurophysiologie',
      en: 'Tangible hardware model and offline neurophysiology simulators',
    },
    domain: 'pedagogy',
    status: 'prototype',
    statusLabel: { fr: 'Prototype matériel + suite hors ligne', en: 'Hardware prototype + offline suite' },
    role: { fr: 'Projet personnel / FabLab', en: 'Personal / FabLab project' },
    description: {
      fr: 'Double approche pour rendre la neurophysiologie manipulable : une maquette physique modulaire (dendrites aimantées, circuit RC de sommation spatio-temporelle et LEDs de potentiel de membrane) et NeuroLab, un intégrateur hors ligne de 7 laboratoires interactifs (Nernst/GHK, potentiel d’action, synapses, microcircuits) avec 445 questions vérifiées.',
      en: 'Two complementary tools for teaching neurophysiology: a modular physical neuron (magnetic dendrites, RC spatiotemporal summation circuit, and membrane-potential LEDs) alongside NeuroLab, an offline bundle of 7 interactive labs (Nernst/GHK, action potential, synapses, microcircuits) with 445 verified questions.',
    },
    whatWorks: {
      fr: 'NeuroLab Master V1 fonctionne sans réseau avec auto-test intégré et vérification SHA-256 des sept modules.',
      en: 'NeuroLab Master V1 runs completely offline with built-in self-checks and SHA-256 verification across all seven modules.',
    },
    limits: {
      fr: 'La maquette matérielle reste un prototype d’atelier en cours d’assemblage ; NeuroLab est un bundle HTML local sans dépôt public pour l’instant.',
      en: 'The physical hardware model remains a workshop prototype under assembly; NeuroLab is a local offline bundle without a public repo yet.',
    },
    technologies: ['Neurophysiologie', 'Circuit RC', 'CAO / OpenSCAD', 'HTML / JS hors ligne', 'Pédagogie'],
    image: {
      src: `${BASE}images/neurolab-modules.png`,
      width: 1440,
      height: 1000,
      alt: {
        fr: 'Capture des modules interactifs de neurophysiologie dans NeuroLab Master V1',
        en: 'Screenshot of interactive neurophysiology modules in NeuroLab Master V1',
      },
      caption: {
        fr: 'Vue des 7 laboratoires interactifs de NeuroLab (fonctionnement hors ligne).',
        en: 'Overview of the 7 interactive labs in NeuroLab (offline bundle).',
      },
    },
    links: [],
  },
];

export const methodGroups: MethodGroup[] = [
  {
    id: 'experimental',
    title: { fr: 'Conception expérimentale et métrologie', en: 'Experimental design and metrology' },
    summary: {
      fr: 'Formuler ce qu’une mesure prouve réellement et ce qu’elle ne permet pas de conclure.',
      en: 'Separating what a sensor or benchmark actually supports from what stays unproven.',
    },
    proofs: [
      {
        fr: 'Mise en évidence du biais de sonde thermique (−1,5 °C constant) sur Humuscope',
        en: 'Identified the constant -1.5 °C enclosure air bias on Humuscope',
      },
      {
        fr: 'Séparation stricte entre trames de banc et relevés terrain',
        en: 'Strict separation between bench-test frames and field measurements',
      },
    ],
  },
  {
    id: 'vision',
    title: { fr: 'Vision par ordinateur et évaluation de modèles', en: 'Computer vision and model evaluation' },
    summary: {
      fr: 'Entraînement, export embarqué et protocoles comparatifs sans fuite de données.',
      en: 'Training, edge export, and leak-free comparative evaluation protocols.',
    },
    proofs: [
      {
        fr: 'Stage et collaboration Inria sur la détection et le suivi d’insectes',
        en: 'Inria internship and collaboration on insect detection and tracking',
      },
      {
        fr: 'Export YOLO / NCNN et tableau de bord sur SmartHive (Ruche-public)',
        en: 'YOLO / NCNN edge export and monitoring UI on SmartHive',
      },
    ],
  },
  {
    id: 'embedded',
    title: { fr: 'Électronique, instrumentation et IoT', en: 'Electronics, instrumentation, and IoT' },
    summary: {
      fr: 'Chaînes complètes du capteur analogique ou numérique jusqu’à la base de données.',
      en: 'End-to-end chains from analog/digital sensors through radio transport to storage.',
    },
    proofs: [
      {
        fr: 'ESP32, Heltec LoRa 32 V3, I2C/UART/RS485, trames CRC et TTN/MQTT',
        en: 'ESP32, Heltec LoRa 32 V3, I2C/UART/RS485, CRC framing, and TTN/MQTT',
      },
      {
        fr: 'Réparation du conditionneur de signal sur le sismographe universitaire',
        en: 'Analog signal conditioning repair on the university seismograph',
      },
    ],
  },
  {
    id: 'software',
    title: { fr: 'Développement full-stack et données', en: 'Full-stack engineering and data' },
    summary: {
      fr: 'Applications web maintenables, APIs typées et persistance fiable.',
      en: 'Maintainable web applications, typed APIs, and durable storage.',
    },
    proofs: [
      {
        fr: 'FastAPI, PostgreSQL/pgvector, SQLite, DuckDB, SvelteKit, React/TypeScript',
        en: 'FastAPI, PostgreSQL/pgvector, SQLite, DuckDB, SvelteKit, React/TypeScript',
      },
      {
        fr: 'Grand livre comptable déterministe en Decimal sur MIDAS',
        en: 'Deterministic append-only Decimal accounting engine in MIDAS',
      },
    ],
  },
  {
    id: 'ai',
    title: { fr: 'Fiabilisation et orchestration IA', en: 'AI reliability and orchestration' },
    summary: {
      fr: 'Encadrer les modèles de langage par des schémas, des noyaux calculés et des audits.',
      en: 'Constraining language models with schema checks, deterministic kernels, and audits.',
    },
    proofs: [
      {
        fr: 'Noyaux scientifiques déterministes et ancrage source dans Noépora Learn',
        en: 'Deterministic physics/bio kernels and source citations in Noépora Learn',
      },
      {
        fr: 'Tâches durables, verrous et points de restauration SHA-256 dans Pythia',
        en: 'Durable tasks, workspace locks, and SHA-256 rollbacks in Pythia',
      },
    ],
  },
  {
    id: 'verification',
    title: { fr: 'Débogage, tests et médiation', en: 'Debugging, testing, and outreach' },
    summary: {
      fr: 'Vérifier sur navigateur réel, documenter les limites et expliquer à différents publics.',
      en: 'Verifying in real browsers, documenting limits, and adapting explanations to audiences.',
    },
    proofs: [
      {
        fr: 'Suites Playwright bureau/mobile et tests unitaires Python/JS',
        en: 'Desktop/mobile Playwright checks alongside Python/JS unit test suites',
      },
      {
        fr: 'Supports pédagogiques UniCA (Mission Éco-Responsable) et NeuroLab',
        en: 'Outreach materials for UniCA Eco-Mission and NeuroLab',
      },
    ],
  },
];

export const timeline: TimelineEntry[] = [
  {
    id: 'l3-bioinfo',
    period: { fr: 'En cours · L3 (candidatures Master 2027)', en: 'Ongoing · Year 3 (2027 Master applicant)' },
    title: {
      fr: 'Licence Sciences de la Vie, parcours Bio-informatique',
      en: 'BSc in Life Sciences, Bioinformatics track',
    },
    organization: { fr: 'Université Côte d’Azur · Nice', en: 'Université Côte d’Azur · Nice, France' },
    category: 'education',
    description: {
      fr: 'Formation associant biologie, biostatistiques et informatique, avec des enseignements optionnels en neurosciences intégratives. Parcours poursuivi sur plusieurs années, aujourd’hui en L3 pour préparer les candidatures en master à la rentrée 2027.',
      en: 'Undergraduate program combining biology, biostatistics, and computer science, with an elective track in integrative neuroscience. Multi-year undergraduate path, currently completing Year 3 ahead of 2027 Master applications.',
    },
  },
  {
    id: 'inria-collab',
    period: { fr: 'Avr. - août 2026 (stage) · Depuis sept. 2026 (collaboration)', en: 'Apr - Aug 2026 (intern) · Since Sep 2026 (collaborator)' },
    title: {
      fr: 'Stagiaire puis collaborateur extérieur en vision par ordinateur',
      en: 'Research Intern, then external collaborator in computer vision',
    },
    organization: {
      fr: 'Centre Inria d’Université Côte d’Azur · Sophia Antipolis',
      en: 'Centre Inria d’Université Côte d’Azur · Sophia Antipolis',
    },
    category: 'research',
    description: {
      fr: 'Stage d’avril à août 2026 sur un projet de détection et de suivi d’insectes (apprentissage actif, représentations et protocoles d’évaluation de la généralisation), suivi d’une collaboration externe depuis septembre 2026.',
      en: 'Internship (Apr-Aug 2026) on insect detection and tracking pipelines (active learning, visual representations, generalization protocols), followed by ongoing external collaboration since September 2026.',
    },
  },
  {
    id: 'unica-eco',
    period: { fr: 'Août 2023 - déc. 2025 · Reprise depuis sept. 2026', en: 'Aug 2023 - Dec 2025 · Resumed Sep 2026' },
    title: {
      fr: 'Agent contractuel étudiant, Mission Éco-Responsable',
      en: 'Student Contract Staff, Eco-Responsibility Office',
    },
    organization: { fr: 'Université Côte d’Azur · Nice', en: 'Université Côte d’Azur · Nice' },
    category: 'university',
    description: {
      fr: 'Médiation scientifique, conception de jeux et animations écologiques, puis développement du prototype de composteur instrumenté sous LoRaWAN (poursuivi avec Humuscope). Reprise d’activité depuis septembre 2026.',
      en: 'Science outreach, educational games, and development of the LoRaWAN-instrumented composter prototype (continued as Humuscope). Resumed student contract work in September 2026.',
    },
  },
  {
    id: 'fablab',
    period: { fr: 'Projets universitaires et atelier', en: 'University and workshop projects' },
    title: {
      fr: 'Projets matériels et pédagogiques au FabLab Valrose',
      en: 'Hardware and teaching prototypes at FabLab Valrose',
    },
    organization: { fr: 'Campus Valrose · Université Côte d’Azur', en: 'Valrose Campus · Université Côte d’Azur' },
    category: 'university',
    description: {
      fr: 'Participation aux projets collectifs encadrés par Didier Orlandi (réhabilitation du sismographe en L2, brique vision de la ruche connectée SmartHive) et prototypage de maquettes de neurophysiologie.',
      en: 'Collaborative builds supervised by Didier Orlandi (Year-2 seismograph retrofit, SmartHive computer vision module) alongside modular neuroscience teaching models.',
    },
  },
  {
    id: 'civic-cse-ypsa',
    period: { fr: 'Juil. 2024 - en cours (YPSA) · Août 2025 - 2029 (CSE)', en: 'Jul 2024 - present (YPSA) · Aug 2025 - 2029 (CSA)' },
    title: {
      fr: 'Délégué au Conseil des Suisses de l’étranger (CSE) & membre du comité YPSA',
      en: 'Delegate to the Council of the Swiss Abroad (CSA) & YPSA Board Member',
    },
    organization: {
      fr: 'Organisation des Suisses de l’étranger (Berne) & Youth Parliament of the Swiss Abroad',
      en: 'Organisation of the Swiss Abroad (Bern) & Youth Parliament of the Swiss Abroad',
    },
    category: 'civic',
    description: {
      fr: 'Mandat électif représentant les Suisses de France au CSE (2025-2029) et organisation d’événements au sein du comité du Parlement des Jeunes Suisses de l’Étranger.',
      en: 'Elected delegate representing Swiss citizens in France at the CSA (2025-2029 term) and events coordination on the Youth Parliament of the Swiss Abroad board.',
    },
  },
  {
    id: 'crete-2021',
    period: { fr: 'Juin - août 2021', en: 'Jun - Aug 2021' },
    title: { fr: 'Stage en exploitation agricole', en: 'Agricultural farm internship' },
    organization: { fr: 'Grillo’s stable · Crète, Grèce', en: 'Grillo’s stable · Crete, Greece' },
    category: 'field',
    description: {
      fr: 'Trois mois de travail de terrain et d’entretien en contexte anglophone et international.',
      en: 'Three months of hands-on farm work and daily operations in an international English-speaking setting.',
    },
  },
];
