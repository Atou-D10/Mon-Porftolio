import type { Content } from "./types";

/** Espace insécable (avant « : » en français). */
const NBSP = String.fromCharCode(0xa0);

/**
 * Typographie française : espace insécable avant « ; : ! ? », pour qu'aucun signe
 * ne se retrouve seul en début de ligne. Appliquée à toutes les chaînes du contenu
 * (les fonctions, qui produisent des libellés accessibles, sont laissées telles quelles).
 */
function frenchSpacing<T>(value: T): T {
  if (typeof value === "string") return value.replace(/ ([;:!?])/g, `${NBSP}$1`) as T;
  if (Array.isArray(value)) return value.map(frenchSpacing) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, frenchSpacing(v)])) as T;
  }
  return value;
}

/**
 * Contenu français du site.
 * Source de vérité : CV (public/CV_ATOU_DIAGNE_AI_Data_Developer.pdf) et README des dépôts GitHub.
 */
export const fr: Content = frenchSpacing<Content>({
  meta: {
    lang: "fr",
    title: "Atou Diagne | AI & Data Developer · Data Science, ML et LLM",
    description:
      "AI & Data Developer à Dakar : agents IA, RAG, machine learning, computer vision et API. Études de cas avec résultats mesurés et code sur GitHub.",
    ogLocale: "fr_FR",
    ogDescription:
      "Développement logiciel, data science et IA : agents LLM, RAG, machine learning et vision par ordinateur. Basé à Dakar, ouvert au remote.",
    twitterDescription: "AI & Data Developer basé à Dakar : data science, machine learning et IA.",
    ogImageAlt: "Atou Diagne, AI & Data Developer",
    numberLocale: "fr-FR",
    colon: `${NBSP}: `,
  },

  cv: { href: "/CV_ATOU_DIAGNE_AI_Data_Developer.pdf", downloadName: "CV_ATOU_DIAGNE_AI_Data_Developer.pdf", hrefLang: "fr" },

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
    github: "GitHub, nouvel onglet",
    languageLabel: "Langue du site",
  },

  hero: {
    location: "Dakar, Sénégal",
    headline: "AI & Data Developer",
    rolesLabel: "Data Science, Machine Learning, AI Engineering et développement logiciel",
    roles: ["Data Science", "Machine Learning", "AI Engineering · LLM", "Développement logiciel"],
    pitch:
      "Je conçois des solutions d'IA de bout en bout : préparer et analyser les données, entraîner et évaluer des modèles, construire des assistants LLM (RAG, agents), puis les intégrer dans des applications web et des API.",
    ctaProjects: "Voir mes projets",
    ctaCv: "Télécharger mon CV",
    tracks: { data: "Data / IA", fullstack: "Développement" },
    now: [
      { label: "En formation", value: "Intelligence Artificielle · Orange Digital Center, depuis juillet 2026" },
      { label: "Master 2 · 2026", value: "IA & Data Science · SWISS UMEF University" },
      { label: "Dernière expérience", value: "Développeur Full Stack · Keops Technologies" },
    ],
    scroll: "Défiler",
  },

  about: {
    title: "À propos",
    lead: "Du code à la donnée, et de la donnée à l'IA.",
    paragraphs: [
      "AI & Data Developer, je combine développement logiciel, data science, machine learning et AI engineering.",
      "J'ai d'abord construit une base solide en développement fullstack : sites web, API, bases de données et déploiement, notamment comme développeur chez Keops Technologies. J'applique aujourd'hui ces réflexes d'ingénieur à la donnée et à l'IA : analyse exploratoire, machine learning, vision par ordinateur, assistants RAG et agents LLM évalués sur des jeux de test.",
      "En Master 2 IA & Data Science à SWISS UMEF University (cursus commencé en 2025) et en formation Intelligence Artificielle à l'Orange Digital Center depuis juillet 2026, je vise des solutions complètes : de la donnée brute jusqu'à l'application utilisable.",
    ],
    tracks: [
      {
        id: "fullstack",
        title: "Développement logiciel",
        description:
          "API, interfaces web et applications : architecture en couches, bases de données, tests, conteneurs et déploiement.",
        tags: ["FastAPI", "Laravel", "React", "Docker"],
      },
      {
        id: "data",
        title: "Data Science & IA",
        description:
          "De l'analyse exploratoire aux modèles, puis aux applications LLM : machine learning, vision par ordinateur, RAG et agents.",
        tags: ["Python", "Scikit-learn", "YOLO11", "LangGraph"],
      },
    ],
    portrait: {
      figure: "fig. 01 · profil",
      caption: "Dakar, Sénégal",
      legendData: "Data / IA",
      legendDev: "Développement",
    },
    facts: [
      { value: "23 000+", label: "réponses analysées dans mon étude Stack Overflow Survey 2025" },
      { value: "M2", label: "Master 2 IA & Data Science à SWISS UMEF University, en cours" },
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
    lead: "Aucun pourcentage : chaque technologie indique si on peut la voir à l'œuvre dans un dépôt public.",
    legend: {
      project: "Pratiqué en projet (dépôt public)",
      operational: "Opérationnel, sans dépôt public",
      learning: "En apprentissage",
    },
    // project : prouvé dans au moins un dépôt public (imports, dépendances, notebooks, analyse statique).
    // operational : maîtrisé, sans preuve dans un dépôt public. learning : à renseigner par Atou.
    groups: [
      {
        id: "data",
        title: "Data Science & Analytics",
        description: "Collecter, nettoyer, explorer et restituer la donnée.",
        blocks: [
          {
            label: "Analyse & statistiques",
            project: ["Python", "Pandas", "NumPy", "Analyse exploratoire (EDA)"],
            operational: ["Tests statistiques"],
          },
          {
            label: "Collecte & préparation",
            project: ["SQL", "Requests (API)", "Nettoyage de données", "Prévention des fuites de données"],
            operational: [],
          },
          {
            label: "Visualisation & BI",
            project: ["Matplotlib", "Seaborn", "Power BI"],
            operational: [],
          },
        ],
      },
      {
        id: "ml",
        title: "Machine Learning & Deep Learning",
        description: "Entraîner et évaluer des modèles sur des données tabulaires, du texte et des images.",
        blocks: [
          {
            label: "Machine learning",
            project: ["Scikit-learn", "Modélisation supervisée", "Découpage stratifié"],
            operational: [],
          },
          {
            label: "Deep learning & vision",
            project: ["TensorFlow / Keras", "OpenCV", "YOLO", "ByteTrack"],
            operational: ["PyTorch"],
          },
          {
            label: "Traitement du langage",
            project: ["NLTK", "spaCy", "TF-IDF"],
            operational: [],
          },
        ],
      },
      {
        id: "ai",
        title: "AI Engineering & LLM",
        description: "Construire des applications à base de LLM : RAG, agents outillés, intégrations et évaluation.",
        blocks: [
          {
            label: "RAG & recherche sémantique",
            project: ["Préparation de corpus (chunking)", "Embeddings", "sentence-transformers", "ChromaDB"],
            operational: [],
          },
          {
            label: "LLM & agents",
            project: [
              "API de LLM (Groq)",
              "Prompt engineering",
              "Function calling",
              "Agents IA (ReAct)",
              "LangGraph",
              "MCP",
              "Human-in-the-loop",
            ],
            operational: [],
          },
          {
            label: "Évaluation & démos",
            project: ["Évaluation de RAG et d'agent", "Garde-fous", "Streamlit", "Gradio"],
            operational: [],
          },
        ],
      },
      {
        id: "dev",
        title: "Développement logiciel",
        description: "Concevoir des applications complètes : API, interfaces web et applications desktop.",
        blocks: [
          {
            label: "Langages",
            project: ["Python", "JavaScript", "TypeScript", "PHP", "Java", "C#", "HTML", "CSS"],
            operational: [],
          },
          {
            label: "Backend & API",
            project: [
              "FastAPI",
              "Laravel",
              "Conception d'API REST",
              "Architecture en couches",
              "SQLAlchemy",
              "Pydantic",
              "JWT / Sanctum",
              "OAuth 2.0 (Google Calendar, Gmail)",
            ],
            operational: ["Node.js"],
          },
          {
            label: "Frontend",
            project: ["React", "Tailwind CSS", "Vite", "Angular", "Bootstrap", "Alpine.js"],
            operational: [],
          },
          {
            label: "Applications desktop",
            project: ["JavaFX", "Hibernate / JPA", ".NET Framework (WPF)", "Entity Framework", "LiveCharts", "iTextSharp (PDF)"],
            operational: [],
          },
        ],
      },
      {
        id: "tools",
        title: "Bases de données & outils",
        description: "Stocker, versionner, tester, conteneuriser et déployer.",
        blocks: [
          {
            label: "Bases de données",
            project: ["PostgreSQL", "MySQL", "SQL Server", "SQLite", "Migrations (Alembic, Laravel)", "Modélisation relationnelle"],
            operational: [],
          },
          {
            label: "Code & versionnement",
            project: ["Git", "GitHub", "Jupyter Notebook", "Google Colab", "VS Code"],
            operational: [],
          },
          { label: "Tests & documentation d'API", project: ["pytest", "Swagger / OpenAPI"], operational: ["Postman", "JUnit"] },
          {
            label: "Conteneurs & déploiement",
            project: ["Docker", "Docker Compose", "Netlify", "Render", "Maven"],
            operational: [],
          },
        ],
      },
    ],
  },

  projects: {
    title: "Projets",
    lead: "Des études de cas en IA, data science et vision par ordinateur, complétées par des projets de développement logiciel. Chaque fiche précise mon rôle et les résultats réellement mesurés.",
    filters: [
      { id: "all", label: "Tous" },
      { id: "ai", label: "IA & LLM" },
      { id: "ml", label: "Data Science & ML" },
      { id: "vision", label: "Computer Vision" },
      { id: "software", label: "Développement logiciel" },
    ],
    filterLabel: "Filtrer les projets par catégorie",
    stackLabel: "Technologies utilisées",
    categoryLabels: { ai: "IA & LLM", ml: "Data Science & ML", vision: "Computer Vision", software: "Développement logiciel" },
    resultsLabel: (count) => `${count} projet${count > 1 ? "s" : ""} affiché${count > 1 ? "s" : ""}`,
    repoLinkLabel: (project, repo) => `${project} : code ${repo === "Code" ? "" : `(${repo}) `}sur GitHub, nouvel onglet`,
    demoLabel: "Démo",
    demoLinkLabel: (project) => `${project} : démo en ligne, nouvel onglet`,
    inProgressLabel: "En cours",
    caseLabels: {
      problem: "Problème",
      solution: "Solution",
      data: "Données",
      approach: "Approche technique",
      results: "Résultats",
      limits: "Limites et suite",
      role: "Mon rôle",
      stack: "Technologies",
      links: "Liens",
    },
    roleLabel: "Mon rôle",
    detailsLabel: "Étude de cas",
    detailsLinkLabel: (project) => `${project} : ouvrir l'étude de cas`,
    closeLabel: "Fermer",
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
    // Source de vérité : README, notebooks, rapports et historique Git de chaque dépôt.
    // Projets individuels : un seul auteur (Atou-D10 / Atou Diagne) dans l'historique Git.
    items: [
      // ---------- Projets phares ----------
      {
        // Dépôt hébergé sur le compte de Maimouna Diallo (Mayra-99). Chiffres : evaluation/resultats_ex6_*.json.
        slug: "agent-sama-ker",
        categories: ["ai", "software"],
        featured: { cover: "agent" },
        title: "Agent IA de prise de rendez-vous",
        subtitle: "LangGraph · MCP · validation humaine",
        summary:
          "L'agent lit les demandes de visite reçues par email, cherche les biens, propose des créneaux réellement libres et prépare la réponse. Rien ne part sans l'accord d'un conseiller.",
        keyResult: { value: "15/15", label: "emails de test traités correctement (13/15 avant correction)" },
        caseStudy: {
          problem:
            "Une agence immobilière fictive de Dakar répond à la main aux demandes de visite, en retard, et promet parfois deux fois le même créneau.",
          solution:
            "Un agent qui traite chaque demande de bout en bout : compréhension de l'email, recherche du bien, créneaux libres dans l'agenda du conseiller, rédaction de la réponse, puis pause jusqu'à la validation humaine.",
          data: "Catalogue de biens en SQLite, agendas Google des conseillers, boîte Gmail de test ; 15 emails d'évaluation (ambigus, hors périmètre, injection de prompt, en français et en wolof).",
          approach: [
            "Agent ReAct construit avec LangGraph, modèle servi par Groq, avec appel d'outils",
            "Catalogue de biens exposé à l'agent par un serveur MCP (FastMCP)",
            "API Google Calendar et Gmail connectées en OAuth 2.0",
            "Mise en pause par interrupt() et validation du conseiller sur une page Streamlit",
            "Script d'évaluation sur les 15 emails de test : exactitude, appels d'outils et tokens",
          ],
          results: [
            "15 emails sur 15 traités correctement après correction (13 sur 15 avant)",
            "En moyenne 2,9 appels d'outils et 16 326 tokens par email",
          ],
          limits:
            "Une panne passagère de Google Agenda fait transmettre la demande au conseiller au lieu d'y répondre : c'est le comportement prudent prévu ; réessayer une fois avant de transmettre est l'amélioration identifiée.",
        },
        team: {
          label: "Projet de groupe · 3 personnes",
          short: "intégration Google Calendar et évaluation",
          role: "pair-programming à rôles tournants (pilote, copilote, vérificateur) ; chaque membre peut expliquer l'ensemble du pipeline. En pilote : l'agenda Google Calendar (OAuth, créneaux libres, validation humaine) et l'évaluation (script de mesure sur les 15 emails de test).",
        },
        stack: ["Python", "LangGraph", "MCP", "Groq", "Google Calendar", "Gmail", "SQLite", "Streamlit"],
        repos: [{ label: "Code", url: "https://github.com/Mayra-99/Atelier-Sama-K-r-Immobilier" }],
      },
      {
        slug: "rag-code-du-travail",
        categories: ["ai"],
        featured: { cover: "ai" },
        title: "Assistant RAG sur le Code du travail sénégalais",
        subtitle: "Recherche sémantique · LLM · évaluation",
        summary:
          "Assistant qui répond en français aux questions sur le nouveau Code du travail sénégalais en citant les articles utilisés, et qui refuse les questions hors sujet.",
        keyResult: { value: "94 %", label: "de questions où le bon article est retrouvé (MRR 0,85)" },
        caseStudy: {
          problem: "Répondre à des questions juridiques en s'appuyant uniquement sur le texte de loi, sans que le modèle invente.",
          solution:
            "Une chaîne RAG : le texte de loi est découpé et indexé, les passages pertinents sont retrouvés par recherche sémantique, puis le LLM rédige une réponse sourcée, avec des garde-fous pour les questions hors sujet.",
          data: "Loi n° 2026-18 portant Code du travail (462 articles) et 23 questions d'évaluation avec réponses de référence.",
          approach: [
            "Extraction du PDF (PyMuPDF), nettoyage, détection des 462 articles et de leur hiérarchie",
            "Découpage en 524 chunks avec chevauchement",
            "Embeddings multilingual-e5-small et base vectorielle ChromaDB",
            "Génération via Groq avec function calling et garde-fous",
            "Traces de latence et de coût, évaluation sur les 23 questions de référence",
          ],
          results: [
            "Bon article retrouvé dans 94 % des cas (MRR 0,85)",
            "5 questions hors sujet sur 5 refusées",
            "12 réponses sur 17 validées par le contrôle automatique",
          ],
        },
        team: {
          label: "Projet de groupe · 5 personnes",
          short: "collecte et préparation du corpus",
          role: "collecte et préparation du corpus : extraction du PDF, nettoyage, détection des 462 articles et de leur hiérarchie, découpage en 524 chunks avec chevauchement.",
        },
        stack: ["Python", "sentence-transformers", "ChromaDB", "Groq", "PyMuPDF", "pandas"],
        repos: [{ label: "Code", url: "https://github.com/Atou-D10/p1ia_groupe3_llm-projet" }],
      },
      {
        slug: "churn-telco",
        categories: ["ml"],
        featured: { cover: "churn" },
        inProgress: true,
        title: "Prédiction du churn client",
        subtitle: "IBM Telco Customer Churn · analyse et préparation",
        summary:
          "Repérer les clients d'un opérateur télécom susceptibles de partir. L'analyse exploratoire et la préparation des données sont terminées ; la modélisation est en cours.",
        keyResult: { value: "42,7 %", label: "de départs en contrat mensuel, contre 2,8 % sur deux ans" },
        caseStudy: {
          problem: "Repérer assez tôt les clients susceptibles de partir.",
          solution:
            "Identifier les facteurs de départ par une analyse exploratoire rigoureuse, puis préparer les données pour un modèle de détection des clients à risque.",
          data: "7 043 clients d'un opérateur télécom (jeu IBM Telco Customer Churn), 26,5 % de départs.",
          approach: [
            "Analyse exploratoire avec contrôle des effets de confusion (contrat, moyen de paiement, type d'internet)",
            "Retrait des colonnes porteuses de fuite de données",
            "Découpage stratifié 80/20 avant toute transformation",
            "Métriques retenues pour la modélisation : recall, F1-score et PR-AUC, l'accuracy étant trompeuse avec 73,5 % de clients restés",
          ],
          results: [
            "Contrat mensuel : 42,7 % de départs, contre 2,8 % sur deux ans",
            "Première année d'ancienneté : 47,4 % de départs",
            "À contrat mensuel égal, la fibre reste plus risquée que le DSL (54,6 % contre 32,2 %)",
          ],
          limits:
            "Projet en cours : pas encore de modèle, donc aucune performance prédictive à annoncer. Prochaine étape : pipeline scikit-learn, régression logistique de référence, puis modèles à base d'arbres.",
        },
        team: {
          label: "Projet individuel",
          short: "analyse et préparation des données",
          role: "conception et réalisation complètes : analyse exploratoire, préparation des données et documentation.",
        },
        stack: ["Python", "Pandas", "Seaborn", "Scikit-learn", "Jupyter"],
        repos: [{ label: "Code", url: "https://github.com/Atou-D10/customer-churn-prediction" }],
      },
      {
        slug: "compteur-trafic",
        categories: ["vision"],
        featured: { cover: "vision" },
        title: "Compteur de trafic par vision par ordinateur",
        subtitle: "YOLO11 · ByteTrack · OpenCV",
        summary:
          "Comptage automatique des voitures, motos, bus et piétons qui franchissent une ligne virtuelle dans une vidéo de rue filmée à Dakar.",
        keyResult: { value: "65/65", label: "voitures comptées sur la minute de référence" },
        caseStudy: {
          problem: "Mesurer le trafic d'une rue sans comptage manuel.",
          solution:
            "Détecter et suivre chaque usager de la route image par image, puis le compter une seule fois quand il franchit une ligne virtuelle.",
          data: "Vidéo de 3 min 12 filmée par le groupe ; une minute comptée à la main sert de référence.",
          approach: [
            "Détection des objets avec YOLO11",
            "Suivi multi-objets avec ByteTrack : un identifiant par usager",
            "Comptage au franchissement de la ligne, un seul comptage par identifiant",
            "Vidéo annotée et graphique des passages par minute (Matplotlib)",
            "Démo Gradio exécutée sur GPU Colab",
          ],
          results: [
            "65 voitures sur 65 et 18 motos sur 20 sur la minute de référence",
            "1 bus et 2 piétons comptés en trop, causes analysées",
          ],
        },
        team: {
          label: "Projet de groupe · 3 personnes",
          short: "logique de comptage et visualisation",
          role: "logique de comptage au franchissement de la ligne (un seul comptage par identifiant), vidéo annotée et graphique des passages par minute.",
        },
        stack: ["Python", "YOLO11", "ByteTrack", "OpenCV", "Gradio", "Matplotlib"],
        repos: [{ label: "Code", url: "https://github.com/Atou-D10/compteur-trafic-p5" }],
      },
      {
        slug: "stack-overflow-survey",
        categories: ["ml"],
        featured: { cover: "survey" },
        title: "Analyse du marché des développeurs",
        subtitle: "Stack Overflow Developer Survey 2025 · Power BI",
        summary:
          "Quels facteurs vont de pair avec un salaire plus élevé chez les développeurs ? Étude de l'enquête Stack Overflow 2025, restituée dans un tableau de bord Power BI.",
        keyResult: { value: "23 044", label: "réponses analysées après nettoyage" },
        caseStudy: {
          problem: "Quels facteurs vont de pair avec un salaire plus élevé chez les développeurs ?",
          solution:
            "Un nettoyage en Python, puis un tableau de bord Power BI pour explorer salaire et satisfaction selon le langage, l'expérience, le mode de travail, les études et le poste.",
          data: "49 191 réponses brutes, 172 colonnes ; 23 044 après filtrage des salaires aberrants.",
          approach: [
            "Nettoyage avec pandas et filtrage des salaires aberrants",
            "Éclatement des colonnes multi-valeurs (langages, outils…)",
            "Salaires médians calculés seulement pour les groupes d'au moins 100 répondants",
            "Export des tables vers Power BI",
          ],
          results: [
            "Salaire médian de 25 523 $ (0 à 2 ans d'expérience) à 110 000 $ (plus de 20 ans)",
            "Tableau de bord Power BI de 7 pages",
          ],
        },
        team: {
          label: "Projet individuel",
          short: "analyse et tableau de bord",
          role: "conception et réalisation complètes : nettoyage, analyse et tableau de bord Power BI.",
        },
        stack: ["Python", "Pandas", "NumPy", "Power BI", "Jupyter"],
        repos: [{ label: "Code", url: "https://github.com/Atou-D10/So-survey-analysis" }],
      },

      // ---------- Autres études de cas (lignes compactes) ----------
      {
        slug: "meteo-dakar",
        categories: ["ml"],
        title: "Météo de Dakar : de l'API à SQL",
        subtitle: "Pipeline de données · PostgreSQL",
        summary:
          "Chaîne de données complète sur le climat de Dakar en 2025 : collecte par API, nettoyage, stockage PostgreSQL, requêtes SQL et graphiques.",
        keyResult: { value: "89", label: "jours de pluie en 2025, dont 65 de juillet à septembre" },
        caseStudy: {
          problem: "Décrire le climat de Dakar en 2025 en passant par chaque étape d'un flux de données.",
          solution: "Un flux de données de bout en bout, de l'API jusqu'aux graphiques, chaque étape étant réalisée et documentée.",
          data: "API Open-Meteo : 365 jours (températures, pluie, vent).",
          approach: [
            "Collecte avec Requests sur l'API Open-Meteo",
            "Nettoyage avec Pandas",
            "Chargement dans une table PostgreSQL",
            "Requêtes SQL : DATE_TRUNC, CTE, LEFT JOIN",
            "Graphiques Matplotlib",
          ],
          results: [
            "89 jours de pluie, dont 65 de juillet à septembre",
            "Moyenne mensuelle de 21,0 °C (mars) à 29,4 °C (octobre)",
          ],
        },
        team: { label: "Projet individuel", short: "pipeline complet", role: "conception et réalisation complètes du pipeline." },
        stack: ["Python", "Requests", "Pandas", "PostgreSQL", "SQL", "Matplotlib"],
        repos: [{ label: "Code", url: "https://github.com/Atou-D10/Projet_Meteo" }],
      },
      {
        slug: "atelier-couture-api",
        categories: ["software"],
        title: "API de gestion d'un atelier de couture",
        subtitle: "Backend Python · FastAPI · PostgreSQL",
        summary:
          "API REST qui remplace le suivi papier d'un atelier : clients, mesures, commandes, paiements et livraisons, avec ses règles de gestion.",
        keyResult: { value: "98", label: "tests pytest · 44 routes documentées" },
        caseStudy: {
          problem: "Remplacer le suivi papier d'un atelier et appliquer ses règles de gestion.",
          solution: "Une API en couches, sécurisée par JWT avec des droits par rôle, documentée par Swagger et conteneurisée.",
          data: "Modèle relationnel PostgreSQL (clients, mesures, commandes, paiements, livraisons…), migrations Alembic.",
          approach: [
            "Architecture en couches : routers, services, modèles",
            "SQLAlchemy et migrations Alembic",
            "Authentification JWT et droits par rôle (accueil, tailleur…)",
            "Documentation Swagger, tests pytest, Docker Compose et jeu de démonstration",
          ],
          results: ["44 routes documentées par Swagger", "98 tests pytest"],
        },
        team: { label: "Projet individuel", short: "conception et développement", role: "conception et développement complets de l'API." },
        stack: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "Alembic", "pytest", "Docker"],
        repos: [{ label: "Code", url: "https://github.com/Atou-D10/atelier-couture-api" }],
      },
      {
        slug: "gestion-immobiliere",
        categories: ["software"],
        title: "Plateforme de gestion immobilière",
        subtitle: "API Laravel · interface React",
        summary:
          "Application web d'agence immobilière : biens avec images, visites, contrats et messages, avec un tableau de bord pour les clients et un pour les gestionnaires.",
        caseStudy: {
          problem: "Centraliser les biens, les visites et les contrats d'une agence, pour ses clients comme pour ses gestionnaires.",
          solution: "Une API REST Laravel consommée par une interface React, avec des parcours distincts selon le rôle.",
          data: "Base MySQL : biens, images, visites, contrats, messages et utilisateurs avec rôle.",
          approach: [
            "API REST Laravel 10 avec authentification Sanctum",
            "Interface React : routes protégées et redirection selon le rôle",
            "Mise en page Bootstrap",
          ],
          results: ["Parcours complet, de la connexion au tableau de bord"],
          limits: "Limites de sécurité identifiées et documentées dans le README.",
        },
        team: { label: "Projet individuel", short: "API et interface", role: "conception et développement de l'API et de l'interface." },
        stack: ["Laravel", "Sanctum", "MySQL", "React", "React Router", "Bootstrap"],
        repos: [
          { label: "Front", url: "https://github.com/Atou-D10/Gestion_Agence_Immo_front" },
          { label: "API", url: "https://github.com/Atou-D10/Gestion_Agence_Immo" },
        ],
      },
    ],
  },

  resume: {
    title: "Mon CV",
    lead: "Découvrez mon parcours, mes compétences et mes réalisations.",
    download: "Télécharger",
    view: "Consulter",
    downloadAria: (version) => `Télécharger le CV, version ${version} (PDF)`,
    viewAria: (version) => `Consulter le CV, version ${version} (PDF, nouvel onglet)`,
    versions: [
      {
        lang: "en",
        name: "English",
        description: "English resume",
        href: "/CV_ATOU_DIAGNE_AI_Data_Developer_EN.pdf",
        downloadName: "CV_ATOU_DIAGNE_AI_Data_Developer_EN.pdf",
      },
      {
        lang: "fr",
        name: "Français",
        description: "CV en français",
        href: "/CV_ATOU_DIAGNE_AI_Data_Developer.pdf",
        downloadName: "CV_ATOU_DIAGNE_AI_Data_Developer.pdf",
      },
    ],
  },

  journey: {
    title: "Parcours",
    lead: "Diplômes, formation professionnelle, certifications et expérience : les étapes qui ont construit mon profil.",
    experienceTitle: "Expérience professionnelle",
    currentLabel: "En cours",
    // Ordre : du plus récent au plus ancien dans chaque groupe (source : CV et précisions d'Atou).
    education: [
      {
        id: "degrees",
        title: "Diplômes et cursus universitaires",
        items: [
          {
            title: "Master Intelligence Artificielle & Data Science",
            org: "SWISS UMEF University, Dakar",
            period: "2025 – présent",
            current: true,
            detail: "Cursus commencé en 2025 · Master 2 en 2026",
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
      },
      {
        id: "training",
        title: "Formation professionnelle",
        items: [
          {
            title: "Formation en Intelligence Artificielle",
            org: "Orange Digital Center, Dakar",
            period: "Juillet 2026 – présent",
            current: true,
          },
        ],
      },
      {
        id: "certifications",
        title: "Certifications",
        items: [
          { title: "Certificat en développement Front-End", org: "FORCE-N", period: "Mai – septembre 2025" },
          { title: "Certificat en Informatique et Internet", org: "FORCE-N", period: "Février – mars 2025" },
        ],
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
    lead: "Ouvert aux opportunités professionnelles et aux collaborations en IA, Data Science et développement logiciel, au Sénégal comme à l’international. Échangeons !",
    pitch: "Parlons de votre projet.",
    form: {
      label: "Formulaire de contact",
      name: "Nom complet",
      email: "Adresse e-mail",
      subject: "Sujet",
      message: "Message",
      required: "obligatoire",
      messageHint: "10 caractères minimum.",
      submit: "Envoyer le message",
      sending: "Envoi en cours…",
      successTitle: "Message envoyé.",
      successText: "Merci, votre message a bien été envoyé. Je vous répondrai à l'adresse e-mail indiquée.",
      sendAnother: "Envoyer un autre message",
      failure: {
        network: "Le message n'a pas pu partir : vérifiez votre connexion internet, puis réessayez.",
        server: "Le service d'envoi a refusé le message. Réessayez dans quelques instants.",
        config: "L'envoi de messages est momentanément indisponible.",
      },
      errorBefore: "Vous pouvez aussi ",
      errorLink: "m'écrire directement par e-mail",
      errorAfter: ".",
      errors: {
        name: "Indiquez votre nom.",
        email: "Indiquez votre adresse e-mail.",
        emailInvalid: "Cette adresse e-mail ne semble pas valide.",
        subject: "Indiquez le sujet de votre message.",
        message: "Écrivez votre message.",
        messageShort: "Votre message est trop court (10 caractères minimum).",
      },
      honeypot: "Ne remplissez pas ce champ si vous êtes humain",
    },
    channelsTitle: "Coordonnées",
    labels: { email: "E-mail", github: "GitHub", linkedin: "LinkedIn", location: "Localisation" },
    copy: { idle: "Copier", done: "Copié", aria: "Copier l'adresse e-mail", announce: "Adresse e-mail copiée" },
    openInNewTab: "nouvel onglet",
    location: "Dakar, Sénégal · remote et opportunités internationales",
  },

  footer: {
    tagline: "AI & Data Developer basé à Dakar : data science, machine learning, IA et développement logiciel.",
    navLabel: "Navigation du pied de page",
    rights: "Tous droits réservés.",
    backToTop: "Retour en haut",
    built: "Conçu et développé avec React, Tailwind CSS et Framer Motion.",
  },
});
