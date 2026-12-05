/**
 * Schéma du contenu du site.
 * Chaque langue (fr.ts, en.ts) implémente ce type :
 * TypeScript signale ainsi toute traduction manquante.
 */

export type Locale = "fr" | "en";

export type SectionId = "accueil" | "a-propos" | "competences" | "projets" | "parcours" | "contact";

/** Filtres de la section Projets. Un projet peut appartenir à plusieurs catégories. */
export type ProjectCategory = "ai" | "ml" | "vision" | "software";

/** Visuel généré affiché sur les cartes des projets phares (aucune photo). */
export type ProjectCover = "survey" | "realestate" | "ai" | "vision" | "agent" | "churn";

export interface Project {
  slug: string;
  categories: ProjectCategory[];
  /** Projet phare : grande carte avec visuel. Sinon, ligne compacte. */
  featured?: { cover: ProjectCover };
  /** Projet encore en développement : badge « En cours », jamais présenté comme terminé. */
  inProgress?: boolean;
  title: string;
  subtitle?: string;
  /** Résumé de la carte : le problème et la solution en une ou deux phrases. */
  summary: string;
  /** Chiffre clé affiché sur la carte (uniquement un résultat mesuré dans le dépôt). */
  keyResult?: { value: string; label: string };
  /**
   * Étude de cas, affichée dans la fenêtre de détail.
   * Uniquement des faits vérifiables dans le dépôt (README, notebooks, rapports, historique Git).
   */
  caseStudy: {
    problem: string;
    solution: string;
    data: string;
    approach: string[];
    results: string[];
    /** Limites ou état d'avancement, présentés honnêtement. */
    limits?: string;
  };
  /** Contribution : projet individuel ou de groupe ; pour un groupe, rôle établi d'après l'historique Git. */
  team: { label: string; short: string; role: string };
  stack: string[];
  /** Dépôts GitHub : un ou plusieurs (ex. front et API). */
  repos: { label: string; url: string }[];
  /** Lien de démo en ligne : le bouton n'apparaît que si ce champ est renseigné. */
  demo?: string;
}

/** Niveaux de compétence, sans pourcentage : la preuve est un dépôt public, pas une auto-évaluation chiffrée. */
export type SkillLevel = "project" | "operational" | "learning";

export interface SkillGroup {
  id: "data" | "ml" | "ai" | "dev" | "tools";
  title: string;
  description: string;
  /**
   * Sous-catégories. `project` : utilisée dans au moins un dépôt public ;
   * `operational` : maîtrisée, sans dépôt public ; `learning` : en cours d'apprentissage.
   */
  blocks: { label: string; project: string[]; operational: string[]; learning?: string[] }[];
}

export interface EducationItem {
  title: string;
  org: string;
  /** Période affichée dans la colonne de dates de la timeline. */
  period: string;
  /** Formation en cours : badge « En cours » et point pulsé. */
  current?: boolean;
  /** Précision affichée sous l'établissement (ex. année en cours d'un cursus). */
  detail?: string;
  /** Mention obtenue (badge discret à côté de l'établissement). */
  mention?: string;
}

export interface ExperienceItem {
  title: string;
  org: string;
  period: string;
  missions: string[];
}

export interface Content {
  meta: {
    lang: Locale;
    title: string;
    description: string;
    /** Balises Open Graph et Twitter, mises à jour au changement de langue. */
    ogLocale: string;
    ogDescription: string;
    twitterDescription: string;
    ogImageAlt: string;
    /** Format des nombres animés (séparateur de milliers). */
    numberLocale: string;
    /** Deux-points typographique : espace insécable avant en français, aucune espace en anglais. */
    colon: string;
  };
  /** CV de la langue active. `note` : mention affichée si le CV n'existe pas dans cette langue. */
  cv: { href: string; downloadName: string; hrefLang: Locale; note?: string };
  nav: {
    skip: string;
    mainLabel: string;
    mobileLabel: string;
    links: { id: SectionId; label: string }[];
    cv: string;
    theme: string;
    openMenu: string;
    closeMenu: string;
    /** Complément lu après le nom sur le lien du logo. */
    homeSuffix: string;
    /** Lien GitHub de la navigation (nom accessible, ouvre un nouvel onglet). */
    github: string;
    /** Nom accessible du sélecteur de langue. */
    languageLabel: string;
  };
  hero: {
    location: string;
    /** Intitulé de poste affiché sous le nom. */
    headline: string;
    rolesLabel: string;
    roles: string[];
    pitch: string;
    ctaProjects: string;
    ctaCv: string;
    tracks: { data: string; fullstack: string };
    now: { label: string; value: string }[];
    scroll: string;
  };
  about: {
    title: string;
    lead: string;
    paragraphs: string[];
    /** Les deux facettes du profil hybride. */
    tracks: { id: "fullstack" | "data"; title: string; description: string; tags: string[] }[];
    facts: { value: string; label: string }[];
    portrait: { figure: string; caption: string; legendData: string; legendDev: string };
    languagesTitle: string;
    languages: { name: string; level: string }[];
    softSkillsTitle: string;
    softSkills: string[];
    /** Nom accessible de la liste des technologies d'une facette du profil. */
    tracksTechLabel: (track: string) => string;
    /** Photo optionnelle : renseigner { src, alt } pour l'afficher à la place du monogramme. */
    photo?: { src: string; alt: string };
  };
  skills: {
    title: string;
    lead: string;
    legend: Record<SkillLevel, string>;
    groups: SkillGroup[];
  };
  projects: {
    title: string;
    lead: string;
    filters: { id: "all" | ProjectCategory; label: string }[];
    filterLabel: string;
    stackLabel: string;
    categoryLabels: Record<ProjectCategory, string>;
    resultsLabel: (count: number) => string;
    repoLinkLabel: (project: string, repo: string) => string;
    demoLabel: string;
    demoLinkLabel: (project: string) => string;
    inProgressLabel: string;
    caseLabels: {
      problem: string;
      solution: string;
      data: string;
      approach: string;
      results: string;
      limits: string;
      role: string;
      stack: string;
      links: string;
    };
    roleLabel: string;
    /** Bouton d'ouverture de l'étude de cas (texte visible) et son nom accessible. */
    detailsLabel: string;
    detailsLinkLabel: (project: string) => string;
    closeLabel: string;
    items: Project[];
    /** Ligne discrète sous la grille : projets plus anciens, sans étude de cas. */
    other: {
      title: string;
      items: {
        title: string;
        description: string;
        stack: string[];
        /** Un ou plusieurs dépôts ; le libellé du bouton est « Code » s'il n'y en a qu'un. */
        repos: { label: string; url: string }[];
        team?: { label: string; role: string };
      }[];
    };
  };
  /** Section CV : une version par langue, l'anglaise en premier (recruteurs internationaux). */
  resume: {
    title: string;
    lead: string;
    download: string;
    view: string;
    downloadAria: (version: string) => string;
    viewAria: (version: string) => string;
    /** Nom et description restent dans la langue du CV (attribut lang). */
    versions: { lang: Locale; name: string; description: string; href: string; downloadName: string }[];
  };
  journey: {
    title: string;
    lead: string;
    /** Diplômes, formations professionnelles et certifications, présentés séparément. */
    education: { id: "degrees" | "training" | "certifications"; title: string; items: EducationItem[] }[];
    experienceTitle: string;
    currentLabel: string;
    experience: ExperienceItem[];
  };
  contact: {
    title: string;
    lead: string;
    /** Accroche affichée en grand dans la colonne des coordonnées. */
    pitch: string;
    form: {
      label: string;
      name: string;
      email: string;
      subject: string;
      message: string;
      required: string;
      /** Aide affichée sous le champ message (longueur minimale). */
      messageHint: string;
      submit: string;
      sending: string;
      successTitle: string;
      successText: string;
      sendAnother: string;
      /** Cause de l'échec d'envoi, suivie de errorBefore + lien e-mail + errorAfter. */
      failure: { network: string; server: string; config: string };
      errorBefore: string;
      errorLink: string;
      errorAfter: string;
      errors: {
        name: string;
        email: string;
        emailInvalid: string;
        subject: string;
        message: string;
        messageShort: string;
      };
      honeypot: string;
    };
    channelsTitle: string;
    labels: { email: string; github: string; linkedin: string; location: string };
    copy: { idle: string; done: string; aria: string; announce: string };
    openInNewTab: string;
    location: string;
  };
  footer: {
    tagline: string;
    navLabel: string;
    rights: string;
    backToTop: string;
    built: string;
  };
}
