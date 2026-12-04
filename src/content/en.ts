import type { Content } from "./types";

/**
 * English content. Typed with `Content`, like fr.ts: TypeScript flags any missing key.
 * Faithful translation of fr.ts: same facts, figures and roles; English number and date formats.
 */
export const en: Content = {
  meta: {
    lang: "en",
    title: "Atou Diagne | Data Analyst, Data Scientist and Full-Stack Developer",
    description:
      "Portfolio of Atou Diagne, based in Dakar: Data Analyst and Data Scientist in training, with a solid background in full-stack development. Data, machine learning and web application projects.",
    ogLocale: "en_GB",
    ogDescription: "Hybrid data and software development profile, based in Dakar. Data, machine learning and web application projects.",
    twitterDescription: "Hybrid data and software development profile, based in Dakar.",
    ogImageAlt: "Atou Diagne, Data Analyst, Data Scientist and Full-Stack Developer",
    numberLocale: "en-GB",
    colon: ": ",
  },

  // TODO: add public/CV_Atou_DIAGNE_EN.pdf, then point href to it, set hrefLang to "en" and remove `note`.
  cv: { href: "/CV_Atou_DIAGNE_IA.pdf", downloadName: "CV_Atou_DIAGNE.pdf", hrefLang: "fr", note: "(in French)" },

  nav: {
    skip: "Skip to content",
    mainLabel: "Main navigation",
    mobileLabel: "Mobile navigation",
    links: [
      { id: "a-propos", label: "About" },
      { id: "competences", label: "Skills" },
      { id: "projets", label: "Projects" },
      { id: "parcours", label: "Background" },
      { id: "contact", label: "Contact" },
    ],
    cv: "CV",
    theme: "Switch between light and dark theme",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    homeSuffix: ", back to home",
    languageLabel: "Site language",
  },

  hero: {
    location: "Dakar, Senegal",
    rolesLabel: "Data Analyst, Data Scientist, Machine Learning and Full-Stack Developer",
    roles: ["Data Analyst", "Data Scientist", "Machine Learning", "Full-Stack Developer"],
    pitch:
      "I combine full-stack software development with data work (cleaning, exploratory analysis, machine learning, visualisation) to build data- and AI-driven solutions.",
    ctaProjects: "View my projects",
    ctaCv: "Download CV",
    ctaContact: "Get in touch",
    tracks: { data: "Data / AI", fullstack: "Full-stack" },
    now: [
      { label: "Currently training", value: "Artificial Intelligence · Orange Digital Center" },
      { label: "Master's (2nd year)", value: "AI & Data Science · Swiss UMEF University" },
      { label: "Latest experience", value: "Full-Stack Developer · Keops Technologies" },
    ],
    scroll: "Scroll",
  },

  about: {
    title: "About",
    lead: "A hybrid profile, between code and data.",
    paragraphs: [
      "A Data Analyst and Data Scientist in training, I first built a solid foundation in full-stack software development: websites, APIs, databases and deployment.",
      "Now in continuing education at Orange Digital Center (Artificial Intelligence) and in the second year of a Master's degree in AI & Data Science at Swiss UMEF University, I am developing my skills in processing, analysing and getting value from data: cleaning, exploratory analysis, machine learning and visualisation.",
      "My goal: bring these two worlds together to design data- and AI-driven solutions, from analysis to application.",
    ],
    tracks: [
      {
        id: "fullstack",
        title: "Full-stack development",
        description:
          "Websites and applications: modern, responsive interfaces, APIs, databases, performance optimisation and deployment.",
        tags: ["FastAPI", "Laravel", "React", "PostgreSQL"],
      },
      {
        id: "data",
        title: "Data & AI",
        description: "Processing data and turning it into value: cleaning, exploratory analysis, machine learning and visualisation.",
        tags: ["Python", "Pandas", "Scikit-learn", "Power BI"],
      },
    ],
    portrait: {
      figure: "fig. 01 · profile",
      caption: "Dakar, Senegal",
      legendData: "Data / AI",
      legendDev: "Full-stack",
    },
    facts: [
      { value: "23,000+", label: "responses analysed in my Stack Overflow Survey 2025 study" },
      { value: "M2", label: "Master's degree (2nd year) in AI & Data Science at Swiss UMEF University, in progress" },
      { value: "TB", label: "Bachelor's degree at ISI, graduated with highest honours (mention Très Bien)" },
    ],
    languagesTitle: "Languages",
    languages: [
      { name: "French", level: "Native" },
      { name: "English", level: "Intermediate" },
    ],
    softSkillsTitle: "Strengths",
    softSkills: [
      "Rigour and attention to detail",
      "Analytical and synthesis skills",
      "Teamwork",
      "Autonomy",
      "Time management",
      "Clear communication",
      "Curiosity about technology",
      "Adaptability",
      "Problem solving",
    ],
    tracksTechLabel: (track) => `${track}: main technologies`,
    photo: { src: "/images/atou.webp", alt: "Portrait of Atou Diagne, smiling, arms crossed" },
  },

  skills: {
    title: "Skills",
    lead: "The tools I master, showing which ones can be seen at work in my public repositories.",
    legend: { core: "Solid: used in a public project", secondary: "Outlined: mastered, no public project" },
    groups: [
      {
        id: "data",
        title: "Data & AI",
        description: "Collect, clean, explore and visualise data, then put it to work in models and LLMs.",
        blocks: [
          {
            label: "Analysis & visualisation",
            core: ["Pandas", "NumPy", "SQL", "Exploratory data analysis (EDA)", "Matplotlib", "Seaborn", "Power BI"],
            items: ["Statistical testing"],
          },
          {
            label: "Data preparation & machine learning",
            core: ["Scikit-learn", "Data leakage prevention", "Supervised modelling", "TensorFlow / Keras"],
            items: ["PyTorch"],
          },
          {
            label: "Text & vision",
            core: ["NLTK", "spaCy", "TF-IDF", "OpenCV", "YOLO"],
            items: [],
          },
          {
            label: "Generative AI & agents",
            core: [
              "Prompt engineering",
              "Corpus preparation for RAG",
              "LLM APIs (Groq)",
              "Embeddings",
              "ChromaDB",
              "Function calling",
              "AI agents (ReAct)",
              "LangGraph",
              "MCP",
              "Human-in-the-loop",
              "Agent evaluation",
            ],
            items: [],
          },
        ],
      },
      {
        id: "dev",
        title: "Development",
        description: "Building complete applications: APIs, databases and interfaces.",
        blocks: [
          {
            label: "Languages",
            core: ["Python", "JavaScript", "TypeScript", "PHP", "Java", "C#", "HTML", "CSS"],
            items: [],
          },
          {
            label: "Backend & APIs",
            core: ["FastAPI", "Laravel", "REST API design", "SQLAlchemy", "JWT / Sanctum authentication", "OAuth 2.0 (Google Calendar, Gmail)"],
            items: ["Node.js"],
          },
          {
            label: "Frontend",
            core: ["React", "Tailwind CSS", "Vite", "Angular", "Bootstrap", "Alpine.js"],
            items: [],
          },
          {
            label: "Databases",
            core: ["PostgreSQL", "MySQL", "Migrations (Alembic, Laravel)", "SQL Server", "SQLite"],
            items: [],
          },
          {
            label: "Software design",
            core: ["Layered architecture", "Relational modelling", "Data validation (Pydantic)"],
            items: [],
          },
          {
            label: "Desktop applications",
            core: ["JavaFX", "Hibernate / JPA", ".NET Framework (WPF)", "Entity Framework", "LiveCharts", "iTextSharp (PDF)"],
            items: [],
          },
        ],
      },
      {
        id: "tools",
        title: "Tools",
        description: "Version, test, containerise and deploy.",
        blocks: [
          {
            label: "Code & version control",
            core: ["Git", "GitHub", "Jupyter Notebook", "Google Colab", "VS Code"],
            items: [],
          },
          { label: "Testing & APIs", core: ["pytest", "Swagger / OpenAPI"], items: ["Postman", "JUnit"] },
          {
            label: "Containers & deployment",
            core: ["Docker", "Docker Compose", "Netlify", "Render", "Maven"],
            items: [],
          },
        ],
      },
    ],
  },

  projects: {
    title: "Projects",
    lead: "Data and AI case studies, complemented by two full-stack projects. For group projects, my contribution is stated.",
    filters: [
      { id: "all", label: "All" },
      { id: "data", label: "Data & AI" },
      { id: "web", label: "Full-stack web" },
    ],
    filterLabel: "Filter projects by category",
    stackLabel: "Technologies used",
    categoryLabels: { data: "Data & AI", web: "Full-stack web" },
    resultsLabel: (count) => `${count} project${count > 1 ? "s" : ""} shown`,
    repoLinkLabel: (project, repo) => `${project}: ${repo === "Code" ? "" : `${repo} `}code on GitHub, opens in a new tab`,
    demoLabel: "Demo",
    demoLinkLabel: (project) => `${project}: live demo, opens in a new tab`,
    noteLabel: "Note",
    caseLabels: { problem: "Problem", data: "Data", method: "Method", result: "Result" },
    roleLabel: "My role",
    other: {
      title: "Other projects",
      items: [
        {
          title: "Data preparation · 3 workshops",
          description:
            "Guided workshops from the AI training programme: IoT sensor readings (507 rows), 1,200 customer reviews and 1,032 waste images cleaned and prepared, split before any transformation to avoid data leakage.",
          stack: ["Pandas", "Scikit-learn", "NLTK", "spaCy", "Pillow", "TensorFlow"],
          repos: [
            { label: "Tabular", url: "https://github.com/Atou-D10/atelier_prepa_donnees_tab" },
            { label: "Text", url: "https://github.com/Atou-D10/atelier_prepa_donnees_textuelles" },
            { label: "Images", url: "https://github.com/Atou-D10/atelier_prepa_donnees_images" },
          ],
        },
        {
          title: "Carpooling",
          description:
            "Desktop carpooling application: driver and passenger areas, vehicles, trips and bookings, hashed passwords (BCrypt) and email sending.",
          stack: ["Java", "JavaFX", "Hibernate / JPA", "MySQL", "Maven"],
          repos: [{ label: "Code", url: "https://github.com/Atou-D10/Covoiturage_java" }],
        },
        {
          title: "Complaint management",
          description:
            "WPF desktop application: filing and assigning complaints, managing police stations and investigators, chart-based tracking and PDF reports.",
          stack: ["C#", ".NET Framework (WPF)", "Entity Framework", "SQL Server", "LiveCharts", "iTextSharp"],
          repos: [{ label: "Code", url: "https://github.com/Atou-D10/Gestion_plainte_C-" }],
        },
      ],
    },
    items: [
      // ---------- Featured projects ----------
      {
        slug: "rag-code-du-travail",
        categories: ["data"],
        featured: { cover: "ai" },
        title: "RAG assistant for the Labour Code",
        subtitle: "LLM, semantic search and evaluation",
        description:
          "Assistant that answers questions in French about Senegal's new Labour Code, citing the articles it used, and declines off-topic questions.",
        team: {
          label: "Group project · 5 people",
          role: "corpus collection and preparation: PDF extraction, cleaning, detection of the 462 articles and their hierarchy, splitting into 524 overlapping chunks.",
        },
        caseStudy: {
          problem: "Answer legal questions based solely on the text of the law, without the model making things up.",
          data: "Law No. 2026-18 on the Labour Code (462 articles) and 23 evaluation questions with reference answers.",
          method: "multilingual-e5-small embeddings, ChromaDB vector store, LLM via Groq, function calling, guardrails, and latency and cost tracing.",
          result: "Correct article retrieved in 94% of cases (MRR 0.85); 5 out of 5 off-topic questions declined; 12 answers out of 17 passed the automated check.",
        },
        stack: ["Python", "sentence-transformers", "ChromaDB", "Groq", "PyMuPDF", "pandas"],
        repos: [{ label: "Code", url: "https://github.com/Atou-D10/p1ia_groupe3_llm-projet" }],
      },
      {
        slug: "agent-sama-ker",
        categories: ["data"],
        featured: { cover: "agent" },
        title: "AI agent for booking property viewings",
        subtitle: "Sama Kër Immobilier workshop · LangGraph and MCP",
        description:
          "Agent that reads viewing requests received by email, searches the property catalogue, offers genuinely free time slots and drafts the reply. Nothing is sent without an adviser's approval.",
        team: {
          label: "Group project · 3 people",
          role: "pair programming with rotating roles (driver, navigator, reviewer); every member can explain the whole pipeline. As driver: the Google Calendar integration (OAuth, free slots, human approval) and the evaluation (measurement script over the 15 test emails).",
        },
        caseStudy: {
          problem:
            "A fictional Dakar real estate agency answers viewing requests by hand, late, and sometimes promises the same time slot twice.",
          data: "Property catalogue in SQLite, advisers' Google calendars, test Gmail inbox; 15 evaluation emails (ambiguous, out of scope, prompt injection, mixed French and Wolof).",
          method:
            "LangGraph ReAct agent on Groq with tool calling, catalogue served over MCP (FastMCP), Google Calendar and Gmail APIs via OAuth, pausing with interrupt() and approval on a Streamlit page.",
          result:
            "15 out of 15 emails handled correctly after the fix (13 out of 15 before); on average 2.9 tool calls and 16,326 tokens per email.",
        },
        stack: ["Python", "LangGraph", "MCP", "Groq", "Google Calendar", "Gmail", "SQLite", "Streamlit"],
        repos: [{ label: "Code", url: "https://github.com/Mayra-99/Atelier-Sama-K-r-Immobilier" }],
      },
      {
        slug: "compteur-trafic",
        categories: ["data"],
        title: "Computer vision traffic counter",
        subtitle: "Object detection and tracking in video",
        description:
          "Automatic counting of cars, motorcycles, buses and pedestrians crossing a virtual line in a street video filmed in Dakar.",
        team: {
          label: "Group project · 3 people",
          role: "line-crossing counting logic (one count per track ID), annotated video and chart of crossings per minute.",
        },
        caseStudy: {
          problem: "Measure street traffic without counting by hand.",
          data: "3 min 12 s video filmed by the group; one minute counted by hand serves as the reference.",
          method: "YOLO11 detection, ByteTrack tracking, line-crossing counting, Gradio demo on a Colab GPU.",
          result: "On the reference minute: 65 out of 65 cars and 18 out of 20 motorcycles; 1 bus and 2 pedestrians over-counted, causes analysed.",
        },
        stack: ["Python", "YOLO11", "ByteTrack", "OpenCV", "Gradio", "Matplotlib"],
        repos: [{ label: "Code", url: "https://github.com/Atou-D10/compteur-trafic-p5" }],
      },
      {
        slug: "stack-overflow-survey",
        categories: ["data"],
        featured: { cover: "survey" },
        title: "Developer job market analysis",
        subtitle: "Stack Overflow Developer Survey 2025",
        description:
          "Study of the factors associated with developer pay and satisfaction: language, experience, work arrangement, education and role.",
        caseStudy: {
          problem: "Which factors go hand in hand with higher developer salaries?",
          data: "49,191 raw responses, 172 columns; 23,044 after filtering out salary outliers.",
          method: "Cleaning with pandas, exploding multi-value columns, median salaries with a 100-respondent threshold, export to Power BI.",
          result: "Median salary from $25,523 (0 to 2 years of experience) to $110,000 (over 20 years); 7-page Power BI dashboard.",
        },
        stack: ["Python", "Pandas", "NumPy", "Power BI", "Jupyter"],
        repos: [{ label: "Code", url: "https://github.com/Atou-D10/So-survey-analysis" }],
      },

      // ---------- Other projects (compact rows) ----------
      {
        slug: "churn-telco",
        categories: ["data"],
        title: "Customer churn prediction",
        subtitle: "IBM Telco Customer Churn",
        description: "Analysis of customer departures at a telecom operator, ahead of a model to flag at-risk customers.",
        caseStudy: {
          problem: "Spot customers likely to leave early enough.",
          data: "7,043 customers, 26.5% churn.",
          method: "Exploratory analysis controlling for confounders, removal of leaky columns, stratified 80/20 split.",
          result: "Key factors: month-to-month contract (42.7% churn vs 2.8% on two-year contracts), first year of tenure (47.4%), fibre, electronic check.",
        },
        note: "Work in progress: exploration and preparation done, modelling to come.",
        stack: ["Python", "Pandas", "Seaborn", "Scikit-learn", "Jupyter"],
        repos: [{ label: "Code", url: "https://github.com/Atou-D10/customer-churn-prediction" }],
      },
      {
        slug: "meteo-dakar",
        categories: ["data"],
        title: "Dakar weather: from API to SQL",
        subtitle: "2025 data pipeline",
        description: "End-to-end data pipeline, from the weather API to SQL queries and charts.",
        caseStudy: {
          problem: "Describe Dakar's 2025 climate by going through every step of a data flow.",
          data: "Open-Meteo API: 365 days (temperature, rain, wind).",
          method: "Collection with Requests, cleaning with Pandas, PostgreSQL table, SQL queries (DATE_TRUNC, CTE, LEFT JOIN), Matplotlib charts.",
          result: "89 rainy days, 65 of them from July to September; monthly average from 21.0 °C (March) to 29.4 °C (October).",
        },
        stack: ["Python", "Requests", "Pandas", "PostgreSQL", "SQL", "Matplotlib"],
        repos: [{ label: "Code", url: "https://github.com/Atou-D10/Projet_Meteo" }],
      },
      {
        slug: "atelier-couture-api",
        categories: ["web"],
        title: "Tailoring workshop management API",
        subtitle: "Python backend · FastAPI",
        description: "REST API to track a workshop's customers, measurements, orders, payments and deliveries.",
        caseStudy: {
          problem: "Replace a workshop's paper records and enforce its business rules.",
          data: "Relational PostgreSQL model (customers, measurements, orders, payments, deliveries…), Alembic migrations.",
          method: "Layered architecture (routers, services, models), JWT authentication, role-based permissions, Docker Compose.",
          result: "44 routes documented with Swagger and 98 pytest tests.",
        },
        stack: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "Alembic", "pytest", "Docker"],
        repos: [{ label: "Code", url: "https://github.com/Atou-D10/atelier-couture-api" }],
      },
      {
        slug: "gestion-immobiliere",
        categories: ["web"],
        title: "Real estate management platform",
        subtitle: "Laravel API and React interface",
        description:
          "Web application for a real estate agency: properties with images, viewings, contracts, messages, and customer and manager dashboards.",
        caseStudy: {
          problem: "Centralise an agency's properties, viewings and contracts, for its customers and its managers alike.",
          data: "MySQL database: properties, images, viewings, contracts, messages and users with roles.",
          method: "Laravel 10 REST API with Sanctum authentication; React interface with protected routes and role-based redirection.",
          result: "Complete user journey, from login to dashboard; security limitations identified and documented in the README.",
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
    title: "Background",
    lead: "Between software development and data: the steps that shaped my profile.",
    educationTitle: "Education",
    experienceTitle: "Work experience",
    currentLabel: "In progress",
    education: [
      {
        title: "Artificial Intelligence training programme",
        org: "Orange Digital Center, Dakar",
        period: "July 2026 – present",
        current: true,
      },
      {
        title: "Master's degree (2nd year) in AI and Data Science",
        org: "Swiss UMEF University, Dakar",
        period: "2025 – present",
        current: true,
      },
      {
        title: "FORCE-N certificates",
        org: "FORCE-N",
        period: "2025",
        items: [
          { title: "Certificate in Computing and the Internet", period: "February – March 2025" },
          { title: "Certificate in Front-End Development", period: "May – September 2025" },
        ],
      },
      {
        title: "Bachelor's degree in Computer Science, Application Development",
        org: "Université Numérique Cheikh Hamidou Kane (UNCHK)",
        period: "2022 – 2025",
      },
      {
        title: "Bachelor's degree in Computer Science applied to Business Management",
        org: "Institut Supérieur d'Informatique (ISI)",
        period: "2021 – 2024",
        mention: "Graduated with highest honours (mention Très Bien)",
      },
    ],
    experience: [
      {
        title: "Full-Stack Developer",
        org: "Keops Technologies",
        period: "August – October 2025",
        missions: [
          "Developed and maintained websites for the company and its clients",
          "Optimised features and improved application performance",
          "Managed the database and took part in deployment",
          "Built modern, responsive web interfaces",
          "Occasionally took part in internal data analysis to support feature optimisation",
        ],
      },
    ],
  },

  contact: {
    title: "Contact",
    lead: "A project, a role or a collaboration in data or software development? Drop me a line.",
    pitch: "Let's talk about your project.",
    form: {
      label: "Contact form",
      name: "Name",
      email: "Email",
      message: "Message",
      required: "required",
      submit: "Send message",
      sending: "Sending…",
      successTitle: "Message sent.",
      successText: "Thank you, your message has been sent.",
      sendAnother: "Send another message",
      errorBefore: "Sending failed. Please try again, or ",
      errorLink: "email me directly",
      errorAfter: ".",
      errors: {
        name: "Please enter your name.",
        email: "Please enter your email address.",
        emailInvalid: "This email address doesn't look valid.",
        message: "Please write your message.",
      },
      honeypot: "Don't fill in this field if you're human",
    },
    channelsTitle: "Contact details",
    labels: { email: "Email", github: "GitHub", linkedin: "LinkedIn", location: "Location" },
    copy: { idle: "Copy", done: "Copied", aria: "Copy email address", announce: "Email address copied" },
    openInNewTab: "opens in a new tab",
    location: "Dakar, Senegal · open to remote work",
  },

  footer: {
    tagline: "Data Analyst, Data Scientist and Full-Stack Developer, based in Dakar.",
    navLabel: "Footer navigation",
    rights: "All rights reserved.",
    backToTop: "Back to top",
    built: "Designed and built with React, Tailwind CSS and Framer Motion.",
  },
};
