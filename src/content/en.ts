import type { Content } from "./types";

/**
 * English content. Typed with `Content`, like fr.ts: TypeScript flags any missing key.
 * Faithful translation of fr.ts: same facts, figures and roles; English number and date formats.
 */
export const en: Content = {
  meta: {
    lang: "en",
    title: "Atou Diagne | AI & Data Developer · Data Science, ML and LLMs",
    description:
      "AI & Data Developer based in Dakar: AI agents, RAG, machine learning, computer vision and APIs. Case studies with measured results and code on GitHub.",
    ogLocale: "en_GB",
    ogDescription:
      "Software development, data science and AI: LLM agents, RAG, machine learning and computer vision. Based in Dakar, open to remote work.",
    twitterDescription: "AI & Data Developer based in Dakar: data science, machine learning and AI.",
    ogImageAlt: "Atou Diagne, AI & Data Developer",
    numberLocale: "en-GB",
    colon: ": ",
  },

  cv: { href: "/CV_ATOU_DIAGNE_AI_Data_Developer_EN.pdf", downloadName: "CV_ATOU_DIAGNE_AI_Data_Developer_EN.pdf", hrefLang: "en" },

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
    github: "GitHub, opens in a new tab",
    languageLabel: "Site language",
  },

  hero: {
    location: "Dakar, Senegal",
    headline: "AI & Data Developer",
    rolesLabel: "Data Science, Machine Learning, AI Engineering and software development",
    roles: ["Data Science", "Machine Learning", "AI Engineering · LLMs", "Software development"],
    pitch:
      "I build end-to-end AI solutions: preparing and analysing data, training and evaluating models, building LLM assistants (RAG, agents), then integrating them into web applications and APIs.",
    ctaProjects: "View my projects",
    ctaCv: "Download my CV",
    tracks: { data: "Data / AI", fullstack: "Software" },
    now: [
      { label: "Currently training", value: "Artificial Intelligence · Orange Digital Center, since July 2026" },
      { label: "Master's, 2nd year · 2026", value: "AI & Data Science · SWISS UMEF University" },
      { label: "Latest experience", value: "Full-Stack Developer · Keops Technologies" },
    ],
    scroll: "Scroll",
  },

  about: {
    title: "About",
    lead: "From code to data, and from data to AI.",
    paragraphs: [
      "As an AI & Data Developer, I combine software development, data science, machine learning and AI engineering.",
      "I first built a solid foundation in full-stack development: websites, APIs, databases and deployment, including as a developer at Keops Technologies. I now bring those engineering habits to data and AI: exploratory analysis, machine learning, computer vision, RAG assistants and LLM agents evaluated on test sets.",
      "In the second year of a Master's in AI & Data Science at SWISS UMEF University (started in 2025) and in Orange Digital Center's Artificial Intelligence programme since July 2026, I aim for complete solutions: from raw data to an application people can use.",
    ],
    tracks: [
      {
        id: "fullstack",
        title: "Software development",
        description: "APIs, web interfaces and applications: layered architecture, databases, testing, containers and deployment.",
        tags: ["FastAPI", "Laravel", "React", "Docker"],
      },
      {
        id: "data",
        title: "Data Science & AI",
        description: "From exploratory analysis to models, then to LLM applications: machine learning, computer vision, RAG and agents.",
        tags: ["Python", "Scikit-learn", "YOLO11", "LangGraph"],
      },
    ],
    portrait: {
      figure: "fig. 01 · profile",
      caption: "Dakar, Senegal",
      legendData: "Data / AI",
      legendDev: "Software",
    },
    facts: [
      { value: "23,000+", label: "responses analysed in my Stack Overflow Survey 2025 study" },
      { value: "M2", label: "Master's degree (2nd year) in AI & Data Science at SWISS UMEF University, in progress" },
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
    lead: "No percentages: each technology shows whether it can be seen at work in a public repository.",
    legend: {
      project: "Used in a project (public repository)",
      operational: "Operational, no public repository",
      learning: "Currently learning",
    },
    groups: [
      {
        id: "data",
        title: "Data Science & Analytics",
        description: "Collect, clean, explore and present data.",
        blocks: [
          {
            label: "Analysis & statistics",
            project: ["Python", "Pandas", "NumPy", "Exploratory data analysis (EDA)"],
            operational: ["Statistical testing"],
          },
          {
            label: "Collection & preparation",
            project: ["SQL", "Requests (APIs)", "Data cleaning", "Data leakage prevention"],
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
        description: "Train and evaluate models on tabular data, text and images.",
        blocks: [
          {
            label: "Machine learning",
            project: ["Scikit-learn", "Supervised modelling", "Stratified splitting"],
            operational: [],
          },
          {
            label: "Deep learning & vision",
            project: ["TensorFlow / Keras", "OpenCV", "YOLO", "ByteTrack"],
            operational: ["PyTorch"],
          },
          {
            label: "Natural language processing",
            project: ["NLTK", "spaCy", "TF-IDF"],
            operational: [],
          },
        ],
      },
      {
        id: "ai",
        title: "AI Engineering & LLMs",
        description: "Build LLM-based applications: RAG, tool-using agents, integrations and evaluation.",
        blocks: [
          {
            label: "RAG & semantic search",
            project: ["Corpus preparation (chunking)", "Embeddings", "sentence-transformers", "ChromaDB"],
            operational: [],
          },
          {
            label: "LLMs & agents",
            project: [
              "LLM APIs (Groq)",
              "Prompt engineering",
              "Function calling",
              "AI agents (ReAct)",
              "LangGraph",
              "MCP",
              "Human-in-the-loop",
            ],
            operational: [],
          },
          {
            label: "Evaluation & demos",
            project: ["RAG and agent evaluation", "Guardrails", "Streamlit", "Gradio"],
            operational: [],
          },
        ],
      },
      {
        id: "dev",
        title: "Software development",
        description: "Build complete applications: APIs, web interfaces and desktop applications.",
        blocks: [
          {
            label: "Languages",
            project: ["Python", "JavaScript", "TypeScript", "PHP", "Java", "C#", "HTML", "CSS"],
            operational: [],
          },
          {
            label: "Backend & APIs",
            project: [
              "FastAPI",
              "Laravel",
              "REST API design",
              "Layered architecture",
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
            label: "Desktop applications",
            project: ["JavaFX", "Hibernate / JPA", ".NET Framework (WPF)", "Entity Framework", "LiveCharts", "iTextSharp (PDF)"],
            operational: [],
          },
        ],
      },
      {
        id: "tools",
        title: "Databases & tools",
        description: "Store, version, test, containerise and deploy.",
        blocks: [
          {
            label: "Databases",
            project: ["PostgreSQL", "MySQL", "SQL Server", "SQLite", "Migrations (Alembic, Laravel)", "Relational modelling"],
            operational: [],
          },
          {
            label: "Code & version control",
            project: ["Git", "GitHub", "Jupyter Notebook", "Google Colab", "VS Code"],
            operational: [],
          },
          { label: "Testing & API documentation", project: ["pytest", "Swagger / OpenAPI"], operational: ["Postman", "JUnit"] },
          {
            label: "Containers & deployment",
            project: ["Docker", "Docker Compose", "Netlify", "Render", "Maven"],
            operational: [],
          },
        ],
      },
    ],
  },

  projects: {
    title: "Projects",
    lead: "Case studies in AI, data science and computer vision, complemented by software development projects. Each one states my role and the results actually measured.",
    filters: [
      { id: "all", label: "All" },
      { id: "ai", label: "AI & LLMs" },
      { id: "ml", label: "Data Science & ML" },
      { id: "vision", label: "Computer Vision" },
      { id: "software", label: "Software development" },
    ],
    filterLabel: "Filter projects by category",
    stackLabel: "Technologies used",
    categoryLabels: { ai: "AI & LLMs", ml: "Data Science & ML", vision: "Computer Vision", software: "Software development" },
    resultsLabel: (count) => `${count} project${count > 1 ? "s" : ""} shown`,
    repoLinkLabel: (project, repo) => `${project}: ${repo === "Code" ? "" : `${repo} `}code on GitHub, opens in a new tab`,
    demoLabel: "Demo",
    demoLinkLabel: (project) => `${project}: live demo, opens in a new tab`,
    inProgressLabel: "In progress",
    caseLabels: {
      problem: "Problem",
      solution: "Solution",
      data: "Data",
      approach: "Technical approach",
      results: "Results",
      limits: "Limitations and next steps",
      role: "My role",
      stack: "Technologies",
      links: "Links",
    },
    roleLabel: "My role",
    detailsLabel: "Case study",
    detailsLinkLabel: (project) => `${project}: open the case study`,
    closeLabel: "Close",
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
        slug: "agent-sama-ker",
        categories: ["ai", "software"],
        featured: { cover: "agent" },
        title: "AI agent for booking property viewings",
        subtitle: "LangGraph · MCP · human approval",
        summary:
          "The agent reads viewing requests received by email, searches the properties, offers genuinely free time slots and drafts the reply. Nothing is sent without an adviser's approval.",
        keyResult: { value: "15/15", label: "test emails handled correctly (13/15 before the fix)" },
        caseStudy: {
          problem:
            "A fictional Dakar real estate agency answers viewing requests by hand, late, and sometimes promises the same time slot twice.",
          solution:
            "An agent that handles each request end to end: understanding the email, finding the property, free slots in the adviser's calendar, drafting the reply, then pausing until a human approves.",
          data: "Property catalogue in SQLite, advisers' Google calendars, test Gmail inbox; 15 evaluation emails (ambiguous, out of scope, prompt injection, in French and in Wolof).",
          approach: [
            "ReAct agent built with LangGraph, model served by Groq, with tool calling",
            "Property catalogue exposed to the agent through an MCP server (FastMCP)",
            "Google Calendar and Gmail APIs connected via OAuth 2.0",
            "Pausing with interrupt() and adviser approval on a Streamlit page",
            "Evaluation script over the 15 test emails: accuracy, tool calls and tokens",
          ],
          results: [
            "15 out of 15 emails handled correctly after the fix (13 out of 15 before)",
            "On average 2.9 tool calls and 16,326 tokens per email",
          ],
          limits:
            "A temporary Google Calendar outage makes the agent hand the request over to the adviser instead of answering it: this is the intended safe behaviour; retrying once before handing over is the identified improvement.",
        },
        team: {
          label: "Group project · 3 people",
          short: "Google Calendar integration and evaluation",
          role: "pair programming with rotating roles (driver, navigator, reviewer); every member can explain the whole pipeline. As driver: the Google Calendar integration (OAuth, free slots, human approval) and the evaluation (measurement script over the 15 test emails).",
        },
        stack: ["Python", "LangGraph", "MCP", "Groq", "Google Calendar", "Gmail", "SQLite", "Streamlit"],
        repos: [{ label: "Code", url: "https://github.com/Mayra-99/Atelier-Sama-K-r-Immobilier" }],
      },
      {
        slug: "rag-code-du-travail",
        categories: ["ai"],
        featured: { cover: "ai" },
        title: "RAG assistant for Senegal's Labour Code",
        subtitle: "Semantic search · LLM · evaluation",
        summary:
          "Assistant that answers questions in French about Senegal's new Labour Code, citing the articles it used, and declines off-topic questions.",
        keyResult: { value: "94%", label: "of questions where the right article is retrieved (MRR 0.85)" },
        caseStudy: {
          problem: "Answer legal questions based solely on the text of the law, without the model making things up.",
          solution:
            "A RAG pipeline: the law is split and indexed, relevant passages are retrieved by semantic search, then the LLM writes a sourced answer, with guardrails for off-topic questions.",
          data: "Law No. 2026-18 on the Labour Code (462 articles) and 23 evaluation questions with reference answers.",
          approach: [
            "PDF extraction (PyMuPDF), cleaning, detection of the 462 articles and their hierarchy",
            "Splitting into 524 overlapping chunks",
            "multilingual-e5-small embeddings and a ChromaDB vector store",
            "Generation via Groq with function calling and guardrails",
            "Latency and cost tracing, evaluation on the 23 reference questions",
          ],
          results: [
            "Correct article retrieved in 94% of cases (MRR 0.85)",
            "5 out of 5 off-topic questions declined",
            "12 answers out of 17 passed the automated check",
          ],
        },
        team: {
          label: "Group project · 5 people",
          short: "corpus collection and preparation",
          role: "corpus collection and preparation: PDF extraction, cleaning, detection of the 462 articles and their hierarchy, splitting into 524 overlapping chunks.",
        },
        stack: ["Python", "sentence-transformers", "ChromaDB", "Groq", "PyMuPDF", "pandas"],
        repos: [{ label: "Code", url: "https://github.com/Atou-D10/p1ia_groupe3_llm-projet" }],
      },
      {
        slug: "churn-telco",
        categories: ["ml"],
        featured: { cover: "churn" },
        inProgress: true,
        title: "Customer churn prediction",
        subtitle: "IBM Telco Customer Churn · analysis and preparation",
        summary:
          "Spot a telecom operator's customers who are likely to leave. Exploratory analysis and data preparation are done; modelling is in progress.",
        keyResult: { value: "42.7%", label: "churn on month-to-month contracts, vs 2.8% on two-year contracts" },
        caseStudy: {
          problem: "Spot customers likely to leave early enough.",
          solution:
            "Identify churn drivers through rigorous exploratory analysis, then prepare the data for a model that flags at-risk customers.",
          data: "7,043 customers of a telecom operator (IBM Telco Customer Churn dataset), 26.5% churn.",
          approach: [
            "Exploratory analysis controlling for confounders (contract, payment method, internet type)",
            "Removal of columns that leak the target",
            "Stratified 80/20 split before any transformation",
            "Metrics chosen for modelling: recall, F1-score and PR-AUC, since accuracy is misleading with 73.5% of customers staying",
          ],
          results: [
            "Month-to-month contracts: 42.7% churn, vs 2.8% on two-year contracts",
            "First year of tenure: 47.4% churn",
            "For the same month-to-month contract, fibre remains riskier than DSL (54.6% vs 32.2%)",
          ],
          limits:
            "Work in progress: no model yet, so no predictive performance to report. Next step: a scikit-learn pipeline, a logistic regression baseline, then tree-based models.",
        },
        team: {
          label: "Individual project",
          short: "data analysis and preparation",
          role: "designed and carried out end to end: exploratory analysis, data preparation and documentation.",
        },
        stack: ["Python", "Pandas", "Seaborn", "Scikit-learn", "Jupyter"],
        repos: [{ label: "Code", url: "https://github.com/Atou-D10/customer-churn-prediction" }],
      },
      {
        slug: "compteur-trafic",
        categories: ["vision"],
        featured: { cover: "vision" },
        title: "Computer vision traffic counter",
        subtitle: "YOLO11 · ByteTrack · OpenCV",
        summary:
          "Automatic counting of cars, motorcycles, buses and pedestrians crossing a virtual line in a street video filmed in Dakar.",
        keyResult: { value: "65/65", label: "cars counted on the reference minute" },
        caseStudy: {
          problem: "Measure street traffic without counting by hand.",
          solution: "Detect and track every road user frame by frame, then count each one once when it crosses a virtual line.",
          data: "3 min 12 s video filmed by the group; one minute counted by hand serves as the reference.",
          approach: [
            "Object detection with YOLO11",
            "Multi-object tracking with ByteTrack: one ID per road user",
            "Line-crossing counting, one count per track ID",
            "Annotated video and chart of crossings per minute (Matplotlib)",
            "Gradio demo running on a Colab GPU",
          ],
          results: [
            "65 out of 65 cars and 18 out of 20 motorcycles on the reference minute",
            "1 bus and 2 pedestrians over-counted, causes analysed",
          ],
        },
        team: {
          label: "Group project · 3 people",
          short: "counting logic and visualisation",
          role: "line-crossing counting logic (one count per track ID), annotated video and chart of crossings per minute.",
        },
        stack: ["Python", "YOLO11", "ByteTrack", "OpenCV", "Gradio", "Matplotlib"],
        repos: [{ label: "Code", url: "https://github.com/Atou-D10/compteur-trafic-p5" }],
      },
      {
        slug: "stack-overflow-survey",
        categories: ["ml"],
        featured: { cover: "survey" },
        title: "Developer job market analysis",
        subtitle: "Stack Overflow Developer Survey 2025 · Power BI",
        summary:
          "Which factors go hand in hand with higher developer salaries? A study of the 2025 Stack Overflow survey, presented in a Power BI dashboard.",
        keyResult: { value: "23,044", label: "responses analysed after cleaning" },
        caseStudy: {
          problem: "Which factors go hand in hand with higher developer salaries?",
          solution:
            "Cleaning in Python, then a Power BI dashboard to explore pay and satisfaction by language, experience, work arrangement, education and role.",
          data: "49,191 raw responses, 172 columns; 23,044 after filtering out salary outliers.",
          approach: [
            "Cleaning with pandas and filtering out salary outliers",
            "Exploding multi-value columns (languages, tools…)",
            "Median salaries computed only for groups of at least 100 respondents",
            "Export of the tables to Power BI",
          ],
          results: [
            "Median salary from $25,523 (0 to 2 years of experience) to $110,000 (over 20 years)",
            "7-page Power BI dashboard",
          ],
        },
        team: {
          label: "Individual project",
          short: "analysis and dashboard",
          role: "designed and carried out end to end: cleaning, analysis and Power BI dashboard.",
        },
        stack: ["Python", "Pandas", "NumPy", "Power BI", "Jupyter"],
        repos: [{ label: "Code", url: "https://github.com/Atou-D10/So-survey-analysis" }],
      },

      // ---------- Other case studies (compact rows) ----------
      {
        slug: "meteo-dakar",
        categories: ["ml"],
        title: "Dakar weather: from API to SQL",
        subtitle: "Data pipeline · PostgreSQL",
        summary:
          "End-to-end data pipeline on Dakar's 2025 climate: API collection, cleaning, PostgreSQL storage, SQL queries and charts.",
        keyResult: { value: "89", label: "rainy days in 2025, 65 of them from July to September" },
        caseStudy: {
          problem: "Describe Dakar's 2025 climate by going through every step of a data flow.",
          solution: "An end-to-end data flow, from the API to the charts, with every step carried out and documented.",
          data: "Open-Meteo API: 365 days (temperature, rain, wind).",
          approach: [
            "Collection with Requests from the Open-Meteo API",
            "Cleaning with Pandas",
            "Loading into a PostgreSQL table",
            "SQL queries: DATE_TRUNC, CTE, LEFT JOIN",
            "Matplotlib charts",
          ],
          results: [
            "89 rainy days, 65 of them from July to September",
            "Monthly average from 21.0 °C (March) to 29.4 °C (October)",
          ],
        },
        team: { label: "Individual project", short: "full pipeline", role: "designed and built the whole pipeline." },
        stack: ["Python", "Requests", "Pandas", "PostgreSQL", "SQL", "Matplotlib"],
        repos: [{ label: "Code", url: "https://github.com/Atou-D10/Projet_Meteo" }],
      },
      {
        slug: "atelier-couture-api",
        categories: ["software"],
        title: "Tailoring workshop management API",
        subtitle: "Python backend · FastAPI · PostgreSQL",
        summary:
          "REST API replacing a workshop's paper records: customers, measurements, orders, payments and deliveries, with its business rules.",
        keyResult: { value: "98", label: "pytest tests · 44 documented routes" },
        caseStudy: {
          problem: "Replace a workshop's paper records and enforce its business rules.",
          solution: "A layered API secured with JWT and role-based permissions, documented with Swagger and containerised.",
          data: "Relational PostgreSQL model (customers, measurements, orders, payments, deliveries…), Alembic migrations.",
          approach: [
            "Layered architecture: routers, services, models",
            "SQLAlchemy and Alembic migrations",
            "JWT authentication and role-based permissions (front desk, tailor…)",
            "Swagger documentation, pytest tests, Docker Compose and a demo dataset",
          ],
          results: ["44 routes documented with Swagger", "98 pytest tests"],
        },
        team: { label: "Individual project", short: "design and development", role: "designed and developed the whole API." },
        stack: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "Alembic", "pytest", "Docker"],
        repos: [{ label: "Code", url: "https://github.com/Atou-D10/atelier-couture-api" }],
      },
      {
        slug: "gestion-immobiliere",
        categories: ["software"],
        title: "Real estate management platform",
        subtitle: "Laravel API · React interface",
        summary:
          "Web application for a real estate agency: properties with images, viewings, contracts and messages, with one dashboard for customers and one for managers.",
        caseStudy: {
          problem: "Centralise an agency's properties, viewings and contracts, for its customers and its managers alike.",
          solution: "A Laravel REST API consumed by a React interface, with separate user journeys depending on the role.",
          data: "MySQL database: properties, images, viewings, contracts, messages and users with roles.",
          approach: [
            "Laravel 10 REST API with Sanctum authentication",
            "React interface: protected routes and role-based redirection",
            "Bootstrap layout",
          ],
          results: ["Complete user journey, from login to dashboard"],
          limits: "Security limitations identified and documented in the README.",
        },
        team: { label: "Individual project", short: "API and interface", role: "designed and developed the API and the interface." },
        stack: ["Laravel", "Sanctum", "MySQL", "React", "React Router", "Bootstrap"],
        repos: [
          { label: "Front", url: "https://github.com/Atou-D10/Gestion_Agence_Immo_front" },
          { label: "API", url: "https://github.com/Atou-D10/Gestion_Agence_Immo" },
        ],
      },
    ],
  },

  resume: {
    title: "My CV",
    lead: "Discover my background, skills and achievements.",
    download: "Download",
    view: "View",
    downloadAria: (version) => `Download the CV, ${version} version (PDF)`,
    viewAria: (version) => `View the CV, ${version} version (PDF, opens in a new tab)`,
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
    title: "Background",
    lead: "Degrees, professional training, certifications and experience: the steps that shaped my profile.",
    experienceTitle: "Work experience",
    currentLabel: "In progress",
    education: [
      {
        id: "degrees",
        title: "Degrees",
        items: [
          {
            title: "Master's in Artificial Intelligence & Data Science",
            org: "SWISS UMEF University, Dakar",
            period: "2025 – present",
            current: true,
            detail: "Started in 2025 · second year (Master 2) in 2026",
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
      },
      {
        id: "training",
        title: "Professional training",
        items: [
          {
            title: "Artificial Intelligence training programme",
            org: "Orange Digital Center, Dakar",
            period: "July 2026 – present",
            current: true,
          },
        ],
      },
      {
        id: "certifications",
        title: "Certifications",
        items: [
          { title: "Certificate in Front-End Development", org: "FORCE-N", period: "May – September 2025" },
          { title: "Certificate in Computing and the Internet", org: "FORCE-N", period: "February – March 2025" },
        ],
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
    lead: "An internship, a junior role, a freelance assignment or an international collaboration in AI, data science or software development? Drop me a line.",
    pitch: "Let's talk about your project.",
    form: {
      label: "Contact form",
      name: "Full name",
      email: "Email address",
      subject: "Subject",
      message: "Message",
      required: "required",
      messageHint: "At least 10 characters.",
      submit: "Send message",
      sending: "Sending…",
      successTitle: "Message sent.",
      successText: "Thank you, your message has been sent. I will reply to the email address you provided.",
      sendAnother: "Send another message",
      failure: {
        network: "Your message could not be sent: check your internet connection, then try again.",
        server: "The sending service rejected the message. Please try again in a moment.",
        config: "Sending messages is temporarily unavailable.",
      },
      errorBefore: "You can also ",
      errorLink: "email me directly",
      errorAfter: ".",
      errors: {
        name: "Please enter your name.",
        email: "Please enter your email address.",
        emailInvalid: "This email address doesn't look valid.",
        subject: "Please enter the subject of your message.",
        message: "Please write your message.",
        messageShort: "Your message is too short (at least 10 characters).",
      },
      honeypot: "Don't fill in this field if you're human",
    },
    channelsTitle: "Contact details",
    labels: { email: "Email", github: "GitHub", linkedin: "LinkedIn", location: "Location" },
    copy: { idle: "Copy", done: "Copied", aria: "Copy email address", announce: "Email address copied" },
    openInNewTab: "opens in a new tab",
    location: "Dakar, Senegal · remote and international opportunities",
  },

  footer: {
    tagline: "AI & Data Developer based in Dakar: data science, machine learning, AI and software development.",
    navLabel: "Footer navigation",
    rights: "All rights reserved.",
    backToTop: "Back to top",
    built: "Designed and built with React, Tailwind CSS and Framer Motion.",
  },
};
