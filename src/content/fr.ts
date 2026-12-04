import type { Content } from "./types";

/** Espace insécable (avant « : » en français). */
const NBSP = String.fromCharCode(0xa0);

/**
 * Contenu français du site.
 * Source de vérité : CV_Atou_DIAGNE_IA.pdf et README des dépôts GitHub.
 */
export const fr: Content = {
  meta: {
    lang: "fr",
    title: "Atou Diagne | Data Analyst, Data Scientist et Développeur Fullstack",
    description:
      "Portfolio d'Atou Diagne, basé à Dakar : Data Analyst et Data Scientist en formation, avec une base solide en développement fullstack. Projets data, machine learning et applications web.",
    ogLocale: "fr_FR",
    ogDescription: "Profil hybride data et développement, basé à Dakar. Projets data, machine learning et applications web.",
    twitterDescription: "Profil hybride data et développement, basé à Dakar.",
    ogImageAlt: "Atou Diagne, Data Analyst, Data Scientist et Développeur Fullstack",
    numberLocale: "fr-FR",
    colon: `${NBSP}: `,
  },

  cv: { href: "/CV_Atou_DIAGNE_IA.pdf", downloadName: "CV_Atou_DIAGNE.pdf", hrefLang: "fr" },

  nav: {
    skip: "Aller au contenu",
    mainLabel: "Navigation principale",
    mobileLabel: "Navigation mobile",
    links: [
      { id: "a-propos", label: "À propos" },
      { id: "competences", label: "Compétences" },
      { id: "projets", label: "Projets" },
      { id: "parcours", label: "Parcours" },
      { id: "contact", label: "Contact" },
    ],
    cv: "CV",
    theme: "Basculer entre thème clair et sombre",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    homeSuffix: ", retour à l'accueil",
    languageLabel: "Langue du site",
  },

  hero: {
    location: "Dakar, Sénégal",
    rolesLabel: "Data Analyst, Data Scientist, Machine Learning et Développeur Fullstack",
    roles: ["Data Analyst", "Data Scientist", "Machine Learning", "Développeur Fullstack"],
    pitch:
      "Je combine développement logiciel fullstack et traitement de la donnée (nettoyage, analyse exploratoire, machine learning, visualisation) pour construire des solutions basées sur la donnée et l'IA.",
    ctaProjects: "Voir mes projets",
    ctaCv: "Télécharger le CV",
    ctaContact: "Me contacter",
    tracks: { data: "Data / IA", fullstack: "Fullstack" },
    now: [
      { label: "En formation", value: "Intelligence Artificielle · Orange Digital Center" },
      { label: "Master 2", value: "IA & Data Science · Swiss UMEF University" },
      { label: "Dernière expérience", value: "Développeur Full Stack · Keops Technologies" },
    ],
    scroll: "Défiler",
  },

  about: {
    title: "À propos",
    lead: "Un profil hybride, entre le code et la donnée.",
    paragraphs: [
      "Data Analyst et Data Scientist en formation, j'ai d'abord construit une base solide en développement logiciel fullstack : sites web, API, bases de données et déploiement.",
      "En formation continue à l'Orange Digital Center (Intelligence Artificielle) et en Master 2 IA & Data Science à Swiss UMEF University, je développe aujourd'hui mes compétences en traitement, analyse et valorisation des données : nettoyage, analyse exploratoire, machine learning et visualisation.",
      "Mon objectif : relier ces deux mondes pour concevoir des solutions basées sur la donnée et l'IA, de l'analyse jusqu'à l'application.",
    ],
    tracks: [
      {
        id: "fullstack",
        title: "Développement fullstack",
        description:
          "Sites web et applications : interfaces modernes et responsives, API, bases de données, optimisation des performances et déploiement.",
        tags: ["FastAPI", "Laravel", "React", "PostgreSQL"],
      },
      {
        id: "data",
        title: "Data & IA",
        description:
          "Traitement et valorisation des données : nettoyage, analyse exploratoire, machine learning et visualisation.",
        tags: ["Python", "Pandas", "Scikit-learn", "Power BI"],
      },
    ],
    portrait: {
      figure: "fig. 01 · profil",
      caption: "Dakar, Sénégal",
      legendData: "Data / IA",
      legendDev: "Fullstack",
    },
    facts: [
      { value: "23 000+", label: "réponses analysées dans mon étude Stack Overflow Survey 2025" },
      { value: "M2", label: "IA & Data Science à Swiss UMEF University, en cours" },
      { value: "TB", label: "mention Très Bien en Licence à l'ISI" },
    ],
    languagesTitle: "Langues",
    languages: [
      { name: "Français", level: "Langue maternelle" },
      { name: "Anglais", level: "Intermédiaire" },
    ],
    softSkillsTitle: "Qualités",
    softSkills: [
      "Rigueur et sens du détail",
      "Esprit d'analyse et de synthèse",
      "Travail en équipe",
      "Autonomie",
      "Gestion du temps",
      "Bonne communication",
      "Curiosité technologique",
      "Capacité d'adaptation",
      "Résolution de problèmes",
    ],
    tracksTechLabel: (track) => `${track}${NBSP}: technologies principales`,
    photo: { src: "/images/atou.webp", alt: "Portrait d'Atou Diagne, souriant, bras croisés" },
  },

  skills: {
    title: "Compétences",
    lead: "Les outils que je maîtrise, en distinguant ceux que l'on peut voir à l'œuvre dans mes dépôts publics.",
    legend: { core: "Plein : utilisé dans un projet public", secondary: "Atténué : maîtrisé, sans projet public" },
    // Plein (core) : prouvé dans au moins un dépôt public (imports, dépendances, notebooks, analyse statique).
    // Atténué (items) : maîtrisé, sans preuve dans un dépôt public. Aucun niveau gris.
    groups: [
      {
        id: "data",
        title: "Data & IA",
        description: "Collecter, nettoyer, explorer et visualiser la donnée, puis la mettre au service de modèles et de LLM.",
        blocks: [
          {
            label: "Analyse & visualisation",
            core: ["Pandas", "NumPy", "SQL", "Analyse exploratoire (EDA)", "Matplotlib", "Seaborn", "Power BI"],
            items: ["Tests statistiques"],
          },
          {
            label: "Préparation & machine learning",
            core: ["Scikit-learn", "Prévention des fuites de données", "Modélisation supervisée", "TensorFlow / Keras"],
            items: ["PyTorch"],
          },
          {
            label: "Texte & vision",
            core: ["NLTK", "spaCy", "TF-IDF", "OpenCV", "YOLO"],
            items: [],
          },
          {
            label: "IA générative & agents",
            core: [
              "Prompt engineering",
              "Préparation de corpus pour le RAG",
              "API de LLM (Groq)",
              "Embeddings",
              "ChromaDB",
              "Function calling",
              "Agents IA (ReAct)",
              "LangGraph",
              "MCP",
              "Human-in-the-loop",
              "Évaluation d'agent",
            ],
            items: [],
          },
        ],
      },
      {
        id: "dev",
        title: "Développement",
        description: "Concevoir des applications complètes : API, bases de données et interfaces.",
        blocks: [
          {
            label: "Langages",
            core: ["Python", "JavaScript", "TypeScript", "PHP", "Java", "C#", "HTML", "CSS"],
            items: [],
          },
          {
            label: "Backend & API",
            core: ["FastAPI", "Laravel", "Conception d'API REST", "SQLAlchemy", "Authentification JWT / Sanctum", "OAuth 2.0 (Google Calendar, Gmail)"],
            items: ["Node.js"],
          },
          {
            label: "Frontend",
            core: ["React", "Tailwind CSS", "Vite", "Angular", "Bootstrap", "Alpine.js"],
            items: [],
          },
          {
            label: "Bases de données",
            core: ["PostgreSQL", "MySQL", "Migrations (Alembic, Laravel)", "SQL Server", "SQLite"],
            items: [],
          },
          {
            label: "Conception",
            core: ["Architecture en couches", "Modélisation relationnelle", "Validation des données (Pydantic)"],
            items: [],
          },
          {
            label: "Applications desktop",
            core: ["JavaFX", "Hibernate / JPA", ".NET Framework (WPF)", "Entity Framework", "LiveCharts", "iTextSharp (PDF)"],
            items: [],
          },
        ],
      },
      {
        id: "tools",
        title: "Outils",
        description: "Versionner, tester, conteneuriser et déployer.",
        blocks: [
          {
            label: "Code & versionnement",
            core: ["Git", "GitHub", "Jupyter Notebook", "Google Colab", "VS Code"],
            items: [],
          },
          { label: "Tests & API", core: ["pytest", "Swagger / OpenAPI"], items: ["Postman", "JUnit"] },
          {
            label: "Conteneurs & déploiement",
            core: ["Docker", "Docker Compose", "Netlify", "Render", "Maven"],
            items: [],
          },
        ],
      },
    ],
  },

  projects: {
    title: "Projets",
    lead: "Des études de cas en data et en IA, complétées par deux projets fullstack. Pour les projets de groupe, ma contribution est précisée.",
    filters: [
      { id: "all", label: "Tous" },
      { id: "data", label: "Data & IA" },
      { id: "web", label: "Fullstack web" },
    ],
    filterLabel: "Filtrer les projets par catégorie",
    stackLabel: "Technologies utilisées",
    categoryLabels: { data: "Data & IA", web: "Fullstack web" },
    resultsLabel: (count) => `${count} projet${count > 1 ? "s" : ""} affiché${count > 1 ? "s" : ""}`,
    repoLinkLabel: (project, repo) => `${project} : code ${repo === "Code" ? "" : `(${repo}) `}sur GitHub, nouvel onglet`,
    demoLabel: "Démo",
    demoLinkLabel: (project) => `${project} : démo en ligne, nouvel onglet`,
    noteLabel: "Précision",
    caseLabels: { problem: "Problème", data: "Données", method: "Méthode", result: "Résultat" },
    roleLabel: "Mon rôle",
    other: {
      title: "Autres projets",
      // Ateliers guidés de la formation en IA, puis projets d'examen plus anciens conservés pour les compétences
      // desktop (Java, C#, un seul commit chacun, signé Atou-D).
      items: [
        {
          title: "Préparation de données · 3 ateliers",
          description:
            "Ateliers guidés de la formation en IA : capteurs IoT (507 lignes), 1 200 avis clients et 1 032 images de déchets nettoyés et préparés, découpés avant toute transformation pour éviter les fuites de données.",
          stack: ["Pandas", "Scikit-learn", "NLTK", "spaCy", "Pillow", "TensorFlow"],
          repos: [
            { label: "Tableaux", url: "https://github.com/Atou-D10/atelier_prepa_donnees_tab" },
            { label: "Texte", url: "https://github.com/Atou-D10/atelier_prepa_donnees_textuelles" },
            { label: "Images", url: "https://github.com/Atou-D10/atelier_prepa_donnees_images" },
          ],
        },
        {
          title: "Covoiturage",
          description:
            "Application desktop de covoiturage : espaces conducteur et passager, véhicules, trajets et réservations, mots de passe hachés (BCrypt) et envoi d'e-mails.",
          stack: ["Java", "JavaFX", "Hibernate / JPA", "MySQL", "Maven"],
          repos: [{ label: "Code", url: "https://github.com/Atou-D10/Covoiturage_java" }],
        },
        {
          title: "Gestion des plaintes",
          description:
            "Application desktop WPF : dépôt et affectation des plaintes, gestion des commissariats et des enquêteurs, suivi graphique et rapports PDF.",
          stack: ["C#", ".NET Framework (WPF)", "Entity Framework", "SQL Server", "LiveCharts", "iTextSharp"],
          repos: [{ label: "Code", url: "https://github.com/Atou-D10/Gestion_plainte_C-" }],
        },
      ],
    },
    // Source de vérité : README, rapports et historique Git de chaque dépôt.
    items: [
      // ---------- Projets phares ----------
      {
        slug: "rag-code-du-travail",
        categories: ["data"],
        featured: { cover: "ai" },
        title: "Assistant RAG sur le Code du travail",
        subtitle: "LLM, recherche sémantique et évaluation",
        description:
          "Assistant qui répond en français aux questions sur le nouveau Code du travail sénégalais en citant les articles utilisés, et qui refuse les questions hors sujet.",
        team: {
          label: "Projet de groupe · 5 personnes",
          role: "collecte et préparation du corpus : extraction du PDF, nettoyage, détection des 462 articles et de leur hiérarchie, découpage en 524 chunks avec chevauchement.",
        },
        caseStudy: {
          problem: "Répondre à des questions juridiques en s'appuyant uniquement sur le texte de loi, sans que le modèle invente.",
          data: "Loi n° 2026-18 portant Code du travail (462 articles) et 23 questions d'évaluation avec réponses de référence.",
          method: "Embeddings multilingual-e5-small, base ChromaDB, LLM via Groq, function calling, garde-fous et traces de latence et de coût.",
          result: "Bon article retrouvé dans 94 % des cas (MRR 0,85) ; 5 questions hors sujet sur 5 refusées ; 12 réponses sur 17 validées par le contrôle automatique.",
        },
        stack: ["Python", "sentence-transformers", "ChromaDB", "Groq", "PyMuPDF", "pandas"],
        repos: [{ label: "Code", url: "https://github.com/Atou-D10/p1ia_groupe3_llm-projet" }],
      },
      {
        // Dépôt hébergé sur le compte de Maimouna Diallo (Mayra-99). Chiffres : evaluation/resultats_ex6_*.json.
        slug: "agent-sama-ker",
        categories: ["data"],
        featured: { cover: "agent" },
        title: "Agent IA de prise de rendez-vous",
        subtitle: "Atelier Sama Kër Immobilier · LangGraph et MCP",
        description:
          "Agent qui lit les demandes de visite reçues par email, cherche les biens dans le catalogue, propose des créneaux réellement libres et prépare la réponse. Rien ne part sans l'accord d'un conseiller.",
        team: {
          label: "Projet de groupe · 3 personnes",
          role: "pair-programming à rôles tournants (pilote, copilote, vérificateur) ; chaque membre peut expliquer l'ensemble du pipeline. En pilote : l'agenda Google Calendar (OAuth, créneaux libres, validation humaine) et l'évaluation (script de mesure sur les 15 emails de test).",
        },
        caseStudy: {
          problem:
            "Une agence immobilière fictive de Dakar répond à la main aux demandes de visite, en retard, et promet parfois deux fois le même créneau.",
          data: "Catalogue de biens en SQLite, agendas Google des conseillers, boîte Gmail de test ; 15 emails d'évaluation (ambigus, hors périmètre, injection de prompt, français et wolof).",
          method:
            "Agent ReAct LangGraph sur Groq avec appel d'outils, catalogue servi par MCP (FastMCP), API Google Calendar et Gmail en OAuth, mise en pause par interrupt() et validation sur une page Streamlit.",
          result:
            "15 emails sur 15 traités correctement après correction (13 sur 15 avant) ; en moyenne 2,9 appels d'outils et 16 326 tokens par email.",
        },
        stack: ["Python", "LangGraph", "MCP", "Groq", "Google Calendar", "Gmail", "SQLite", "Streamlit"],
        repos: [{ label: "Code", url: "https://github.com/Mayra-99/Atelier-Sama-K-r-Immobilier" }],
      },
      {
        slug: "compteur-trafic",
        categories: ["data"],
        title: "Compteur de trafic par vision",
        subtitle: "Détection et suivi d'objets dans une vidéo",
        description:
          "Comptage automatique des voitures, motos, bus et piétons qui franchissent une ligne virtuelle dans une vidéo de rue filmée à Dakar.",
        team: {
          label: "Projet de groupe · 3 personnes",
          role: "logique de comptage au franchissement de la ligne (un seul comptage par identifiant), vidéo annotée et graphique des passages par minute.",
        },
        caseStudy: {
          problem: "Mesurer le trafic d'une rue sans comptage manuel.",
          data: "Vidéo de 3 min 12 filmée par le groupe ; une minute comptée à la main sert de référence.",
          method: "Détection YOLO11, suivi ByteTrack, comptage au franchissement de la ligne, démo Gradio sur GPU Colab.",
          result: "Sur la minute de référence : 65 voitures sur 65 et 18 motos sur 20 ; 1 bus et 2 piétons comptés en trop, causes analysées.",
        },
        stack: ["Python", "YOLO11", "ByteTrack", "OpenCV", "Gradio", "Matplotlib"],
        repos: [{ label: "Code", url: "https://github.com/Atou-D10/compteur-trafic-p5" }],
      },
      {
        slug: "stack-overflow-survey",
        categories: ["data"],
        featured: { cover: "survey" },
        title: "Analyse du marché des développeurs",
        subtitle: "Stack Overflow Developer Survey 2025",
        description:
          "Étude des facteurs associés au salaire et à la satisfaction des développeurs : langage, expérience, mode de travail, études et poste.",
        caseStudy: {
          problem: "Quels facteurs vont de pair avec un salaire plus élevé chez les développeurs ?",
          data: "49 191 réponses brutes, 172 colonnes ; 23 044 après filtrage des salaires aberrants.",
          method: "Nettoyage pandas, éclatement des colonnes multi-valeurs, salaires médians avec un seuil de 100 répondants, export vers Power BI.",
          result: "Salaire médian de 25 523 $ (0 à 2 ans d'expérience) à 110 000 $ (plus de 20 ans) ; tableau de bord Power BI de 7 pages.",
        },
        stack: ["Python", "Pandas", "NumPy", "Power BI", "Jupyter"],
        repos: [{ label: "Code", url: "https://github.com/Atou-D10/So-survey-analysis" }],
      },

      // ---------- Autres projets (lignes compactes) ----------
      {
        slug: "churn-telco",
        categories: ["data"],
        title: "Prédiction du churn client",
        subtitle: "IBM Telco Customer Churn",
        description: "Analyse des départs de clients d'un opérateur télécom, en vue d'un modèle de détection des clients à risque.",
        caseStudy: {
          problem: "Repérer assez tôt les clients susceptibles de partir.",
          data: "7 043 clients, 26,5 % de départs.",
          method: "Analyse exploratoire avec contrôle des effets de confusion, retrait des colonnes à fuite de données, découpage stratifié 80/20.",
          result: "Facteurs clés : contrat mensuel (42,7 % de départs contre 2,8 % sur deux ans), première année d'ancienneté (47,4 %), fibre, chèque électronique.",
        },
        note: "Projet en cours : exploration et préparation terminées, modélisation à venir.",
        stack: ["Python", "Pandas", "Seaborn", "Scikit-learn", "Jupyter"],
        repos: [{ label: "Code", url: "https://github.com/Atou-D10/customer-churn-prediction" }],
      },
      {
        slug: "meteo-dakar",
        categories: ["data"],
        title: "Météo de Dakar : de l'API à SQL",
        subtitle: "Pipeline de données 2025",
        description: "Chaîne de données complète, de l'API météo jusqu'aux requêtes SQL et aux graphiques.",
        caseStudy: {
          problem: "Décrire le climat de Dakar en 2025 en passant par chaque étape d'un flux de données.",
          data: "API Open-Meteo : 365 jours (températures, pluie, vent).",
          method: "Collecte avec Requests, nettoyage Pandas, table PostgreSQL, requêtes SQL (DATE_TRUNC, CTE, LEFT JOIN), graphiques Matplotlib.",
          result: "89 jours de pluie, dont 65 de juillet à septembre ; moyenne mensuelle de 21,0 °C (mars) à 29,4 °C (octobre).",
        },
        stack: ["Python", "Requests", "Pandas", "PostgreSQL", "SQL", "Matplotlib"],
        repos: [{ label: "Code", url: "https://github.com/Atou-D10/Projet_Meteo" }],
      },
      {
        slug: "atelier-couture-api",
        categories: ["web"],
        title: "API de gestion d'un atelier de couture",
        subtitle: "Backend Python · FastAPI",
        description: "API REST pour suivre les clients, les mesures, les commandes, les paiements et les livraisons d'un atelier.",
        caseStudy: {
          problem: "Remplacer le suivi papier d'un atelier et appliquer ses règles de gestion.",
          data: "Modèle relationnel PostgreSQL (clients, mesures, commandes, paiements, livraisons…), migrations Alembic.",
          method: "Architecture en couches (routers, services, modèles), authentification JWT, droits par rôle, Docker Compose.",
          result: "44 routes documentées par Swagger et 98 tests pytest.",
        },
        stack: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "Alembic", "pytest", "Docker"],
        repos: [{ label: "Code", url: "https://github.com/Atou-D10/atelier-couture-api" }],
      },
      {
        slug: "gestion-immobiliere",
        categories: ["web"],
        title: "Plateforme de gestion immobilière",
        subtitle: "API Laravel et interface React",
        description:
          "Application web d'agence immobilière : biens avec images, visites, contrats, messages, et tableaux de bord client et gestionnaire.",
        caseStudy: {
          problem: "Centraliser les biens, les visites et les contrats d'une agence, pour ses clients comme pour ses gestionnaires.",
          data: "Base MySQL : biens, images, visites, contrats, messages et utilisateurs avec rôle.",
          method: "API REST Laravel 10 avec authentification Sanctum ; interface React avec routes protégées et redirection selon le rôle.",
          result: "Parcours complet, de la connexion au tableau de bord ; limites de sécurité identifiées et documentées dans le README.",
        },
        stack: ["Laravel", "Sanctum", "MySQL", "React", "React Router", "Bootstrap"],
        repos: [
          { label: "Front", url: "https://github.com/Atou-D10/Gestion_Agence_Immo_front" },
          { label: "API", url: "https://github.com/Atou-D10/Gestion_Agence_Immo" },
        ],
      },
    ],
  },

  journey: {
    title: "Parcours",
    lead: "Entre développement et data : les étapes qui ont construit mon profil.",
    educationTitle: "Formations",
    experienceTitle: "Expérience professionnelle",
    currentLabel: "En cours",
    // Ordre : de la plus récente à la plus ancienne (source : CV)
    education: [
      {
        title: "Formation en Intelligence Artificielle",
        org: "Orange Digital Center, Dakar",
        period: "Juillet 2026 – présent",
        current: true,
      },
      {
        title: "Master 2 IA et Data Science",
        org: "Swiss UMEF University, Dakar",
        period: "2025 – présent",
        current: true,
      },
      {
        title: "Certificats FORCE-N",
        org: "FORCE-N",
        period: "2025",
        items: [
          { title: "Certificat en Informatique et Internet", period: "février – mars 2025" },
          { title: "Certificat en développement Front-End", period: "mai – septembre 2025" },
        ],
      },
      {
        title: "Licence Informatique, Développement d'application",
        org: "Université Numérique Cheikh Hamidou Kane (UNCHK)",
        period: "2022 – 2025",
      },
      {
        title: "Licence Informatique appliquée à la gestion des entreprises",
        org: "Institut Supérieur d'Informatique (ISI)",
        period: "2021 – 2024",
        mention: "Mention Très Bien",
      },
    ],
    experience: [
      {
        title: "Développeur Full Stack",
        org: "Keops Technologies",
        period: "Août – octobre 2025",
        missions: [
          "Développement et maintenance de sites web pour l'entreprise et ses clients",
          "Optimisation des fonctionnalités et amélioration des performances applicatives",
          "Gestion de la base de données et participation au déploiement",
          "Intégration d'interfaces web modernes et responsives",
          "Participation ponctuelle à l'analyse de données internes pour soutenir l'optimisation de fonctionnalités",
        ],
      },
    ],
  },

  contact: {
    title: "Contact",
    lead: "Un projet, un poste ou une collaboration en data ou en développement ? Écrivez-moi.",
    pitch: "Parlons de votre projet.",
    form: {
      label: "Formulaire de contact",
      name: "Nom",
      email: "E-mail",
      message: "Message",
      required: "obligatoire",
      submit: "Envoyer le message",
      sending: "Envoi en cours…",
      successTitle: "Message envoyé.",
      successText: "Merci, votre message a bien été envoyé.",
      sendAnother: "Envoyer un autre message",
      errorBefore: "L'envoi a échoué. Réessayez, ou ",
      errorLink: "écrivez-moi directement par e-mail",
      errorAfter: ".",
      errors: {
        name: "Indiquez votre nom.",
        email: "Indiquez votre adresse e-mail.",
        emailInvalid: "Cette adresse e-mail ne semble pas valide.",
        message: "Écrivez votre message.",
      },
      honeypot: "Ne remplissez pas ce champ si vous êtes humain",
    },
    channelsTitle: "Coordonnées",
    labels: { email: "E-mail", github: "GitHub", linkedin: "LinkedIn", location: "Localisation" },
    copy: { idle: "Copier", done: "Copié", aria: "Copier l'adresse e-mail", announce: "Adresse e-mail copiée" },
    openInNewTab: "nouvel onglet",
    location: "Dakar, Sénégal · ouvert au remote",
  },

  footer: {
    tagline: "Data Analyst, Data Scientist et Développeur Fullstack, basé à Dakar.",
    navLabel: "Navigation du pied de page",
    rights: "Tous droits réservés.",
    backToTop: "Retour en haut",
    built: "Conçu et développé avec React, Tailwind CSS et Framer Motion.",
  },
};
