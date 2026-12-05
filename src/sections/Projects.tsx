import { AnimatePresence, m } from "framer-motion";
import { ArrowUpRight, Maximize2, X } from "lucide-react";
import { useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import { GitHubIcon } from "../components/BrandIcons";
import { ProjectCover } from "../components/ProjectCover";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { useContent, type Content, type Project, type ProjectCategory } from "../content";

type Filter = "all" | ProjectCategory;
type ProjectsContent = Content["projects"];

/** Couleur associée à chaque catégorie : turquoise pour la data et l'IA, orange pour le développement. */
const categoryDot: Record<ProjectCategory, string> = {
  ai: "bg-data",
  ml: "bg-data",
  vision: "bg-data",
  software: "bg-signal",
};

const ease = [0.16, 1, 0.3, 1] as const;

/** Entrée / sortie des cartes au changement de filtre : fondu simple, sans animation de « layout ». */
const itemMotion = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0 },
  transition: { duration: 0.4, ease },
} as const;

export function Projects() {
  const { projects } = useContent();
  const [filter, setFilter] = useState<Filter>("all");

  const visible = useMemo(
    () => projects.items.filter((p) => filter === "all" || p.categories.includes(filter)),
    [projects.items, filter],
  );
  const featured = visible.filter((p) => p.featured);
  const others = visible.filter((p) => !p.featured);
  // Nombre impair de projets phares : le premier occupe toute la largeur, les suivants vont par deux.
  const firstWide = featured.length % 2 === 1;

  return (
    <section id="projets" aria-labelledby="projects-title" className="relative py-24 md:py-32">
      <div className="container-page">
        <SectionHeading index={3} title={projects.title} lead={projects.lead} id="projects-title" />

        {/* Filtres par catégorie */}
        <Reveal className="mb-10">
          <div role="group" aria-label={projects.filterLabel} className="flex flex-wrap gap-2">
            {projects.filters.map((f) => {
              const active = filter === f.id;
              const count = f.id === "all" ? projects.items.length : projects.items.filter((p) => p.categories.includes(f.id as ProjectCategory)).length;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(f.id)}
                  className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors duration-300 ${
                    active ? "border-fg bg-fg text-bg" : "border-line-strong text-muted hover:border-fg hover:text-fg"
                  }`}
                >
                  {f.id !== "all" && (
                    <span aria-hidden="true" className={`size-2 rounded-full ${categoryDot[f.id as ProjectCategory]}`} />
                  )}
                  {f.label}
                  <span aria-hidden="true" className={`font-mono text-xs ${active ? "text-bg/70" : "text-muted"}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
          {/* Annonce du résultat pour les lecteurs d'écran */}
          <p className="sr-only" aria-live="polite">
            {projects.resultsLabel(visible.length)}
          </p>
        </Reveal>

        <Reveal className="flex flex-col gap-10">
          {/* Projets phares */}
          {featured.length > 0 && (
            <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <AnimatePresence mode="popLayout" initial={false}>
                {featured.map((project, i) => {
                  const wide = firstWide && i === 0;
                  return (
                    <m.li key={project.slug} {...itemMotion} className={wide ? "md:col-span-2" : undefined}>
                      <FeaturedCard project={project} content={projects} wide={wide} />
                    </m.li>
                  );
                })}
              </AnimatePresence>
            </ul>
          )}

          {/* Autres études de cas, en lignes pleine largeur */}
          {others.length > 0 && (
            <ul className="border-t border-line">
              <AnimatePresence mode="popLayout" initial={false}>
                {others.map((project) => (
                  <m.li key={project.slug} {...itemMotion} className="border-b border-line">
                    <ProjectRow project={project} content={projects} />
                  </m.li>
                ))}
              </AnimatePresence>
            </ul>
          )}
        </Reveal>

        {/* Autres projets : ligne discrète, toujours visible quel que soit le filtre */}
        {projects.other.items.length > 0 && (
          <Reveal className="mt-16">
            <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-muted">{projects.other.title}</h3>
            <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {projects.other.items.map((item) => (
                <li key={item.repos[0].url}>
                  <OtherProject item={item} content={projects} />
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/* ------------------------------ Cartes ------------------------------ */

/** Carte d'un projet phare : visuel, résumé, chiffre clé, rôle, stack et actions. */
function FeaturedCard({ project, content, wide }: { project: Project; content: ProjectsContent; wide: boolean }) {
  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-elev/60 transition-[border-color,transform,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_24px_60px_-32px_rgb(0_0_0/0.45)] focus-within:border-line-strong ${
        wide ? "md:grid md:grid-cols-2" : ""
      }`}
    >
      <div
        className={`relative aspect-[16/9] overflow-hidden border-b border-line bg-bg ${
          wide ? "md:aspect-auto md:h-full md:min-h-[22rem] md:border-b-0 md:border-r" : ""
        }`}
      >
        {project.featured && <ProjectCover kind={project.featured.cover} />}
      </div>

      <div className="flex flex-1 flex-col gap-5 p-6 md:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <CategoryTags categories={project.categories} labels={content.categoryLabels} />
          {project.inProgress && <StatusBadge label={content.inProgressLabel} />}
        </div>

        <div>
          <h3 className="text-2xl font-semibold leading-tight">{project.title}</h3>
          {project.subtitle && <p className="mt-2 font-mono text-xs text-muted">{project.subtitle}</p>}
        </div>

        <p className="text-[0.95rem] leading-relaxed text-muted">{project.summary}</p>

        {project.keyResult && <KeyResult result={project.keyResult} />}

        <TeamLine team={project.team} roleLabel={content.roleLabel} />

        <div className="mt-auto flex flex-col gap-5 pt-1">
          <StackList stack={project.stack} label={content.stackLabel} />
          <ProjectActions project={project} content={content} />
        </div>
      </div>
    </article>
  );
}

/** Étude de cas secondaire : ligne compacte, mêmes informations clés, même fenêtre de détail. */
function ProjectRow({ project, content }: { project: Project; content: ProjectsContent }) {
  return (
    <article className="group relative grid gap-5 px-1 py-7 transition-colors duration-300 hover:bg-elev/40 sm:px-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-12">
      {/* Repère coloré au survol */}
      <span
        aria-hidden="true"
        className={`absolute inset-y-4 left-0 w-0.5 origin-top scale-y-0 rounded-full transition-transform duration-500 ease-out-expo group-hover:scale-y-100 ${
          categoryDot[project.categories[0]]
        }`}
      />

      <div className="flex flex-col gap-2.5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <h3 className="text-xl font-semibold">{project.title}</h3>
          <CategoryTags categories={project.categories} labels={content.categoryLabels} />
          {project.inProgress && <StatusBadge label={content.inProgressLabel} />}
        </div>
        {project.subtitle && <p className="font-mono text-xs text-muted">{project.subtitle}</p>}
        <p className="text-sm leading-relaxed text-muted">{project.summary}</p>
        <TeamLine team={project.team} roleLabel={content.roleLabel} />
      </div>

      <div className="flex flex-col gap-4 lg:items-start">
        {project.keyResult && <KeyResult result={project.keyResult} compact />}
        <StackList stack={project.stack} label={content.stackLabel} />
        <ProjectActions project={project} content={content} />
      </div>
    </article>
  );
}

type OtherItem = ProjectsContent["other"]["items"][number];

/** Projet secondaire : titre, une phrase, stack et lien, sans étude de cas. */
function OtherProject({ item, content }: { item: OtherItem; content: ProjectsContent }) {
  const { colon } = useContent().meta;
  return (
    <article className="flex h-full flex-col gap-3 rounded-2xl border border-line px-5 py-4 transition-colors duration-300 hover:border-line-strong">
      <h4 className="font-semibold">{item.title}</h4>
      {item.team && (
        <p className="text-xs text-muted">
          <span className="font-mono uppercase tracking-[0.14em] text-data">{item.team.label}</span> · {content.roleLabel}
          {colon}
          {item.team.role}
        </p>
      )}
      <p className="text-sm text-muted">{item.description}</p>
      <StackList stack={item.stack} label={content.stackLabel} />
      <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
        {item.repos.map((repo) => (
          <RepoLink key={repo.url} repo={repo} label={content.repoLinkLabel(item.title, repo.label)} small />
        ))}
      </div>
    </article>
  );
}

/* ------------------------------ Éléments communs ------------------------------ */

function CategoryTags({ categories, labels }: { categories: ProjectCategory[]; labels: Record<ProjectCategory, string> }) {
  return (
    <ul className="flex flex-wrap gap-x-3 gap-y-1.5 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted">
      {categories.map((c) => (
        <li key={c} className="inline-flex items-center gap-2">
          <span aria-hidden="true" className={`size-2 rounded-full ${categoryDot[c]}`} />
          {labels[c]}
        </li>
      ))}
    </ul>
  );
}

/** Badge « En cours » : un projet inachevé n'est jamais présenté comme terminé. */
function StatusBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-signal/40 bg-signal/10 px-2.5 py-0.5 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-fg">
      <span aria-hidden="true" className="size-1.5 rounded-full bg-signal" />
      {label}
    </span>
  );
}

/** Chiffre clé mesuré dans le dépôt. */
function KeyResult({ result, compact = false }: { result: NonNullable<Project["keyResult"]>; compact?: boolean }) {
  return (
    <p className={`flex items-baseline gap-3 border-l-2 border-signal ${compact ? "pl-3" : "pl-4"}`}>
      <span className={`shrink-0 font-display font-semibold tracking-tight text-fg ${compact ? "text-2xl" : "text-3xl"}`}>
        {result.value}
      </span>
      <span className="text-sm leading-snug text-muted">{result.label}</span>
    </p>
  );
}

/** Contribution : projet individuel ou de groupe, et rôle personnel en quelques mots. */
function TeamLine({ team, roleLabel }: { team: Project["team"]; roleLabel: string }) {
  const { colon } = useContent().meta;
  return (
    <p className="text-sm">
      <span className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-data">{team.label}</span>
      <span className="text-muted"> · </span>
      <span className="font-medium">
        {roleLabel}
        {colon}
      </span>
      <span className="text-muted">{team.short}</span>
    </p>
  );
}

function StackList({ stack, label }: { stack: string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-1.5">
      {stack.map((tech) => (
        <li key={tech} className="rounded-full border border-line px-2.5 py-1 font-mono text-[0.7rem] text-muted">
          {tech}
        </li>
      ))}
    </ul>
  );
}

function RepoLink({ repo, label, small = false }: { repo: Project["repos"][number]; label: string; small?: boolean }) {
  return (
    <a
      href={repo.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`group/link inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line-strong font-medium transition-colors hover:border-fg hover:bg-fg hover:text-bg ${
        small ? "px-3 py-1 text-xs" : "min-h-10 px-4 text-sm"
      }`}
    >
      <GitHubIcon width={small ? 13 : 15} height={small ? 13 : 15} />
      {repo.label}
      <ArrowUpRight
        size={small ? 12 : 14}
        aria-hidden="true"
        className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
      />
    </a>
  );
}

/** Bouton « Étude de cas » (ouvre la fenêtre de détail), démo éventuelle et dépôts GitHub. */
function ProjectActions({ project, content }: { project: Project; content: ProjectsContent }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={content.detailsLinkLabel(project.title)}
        onClick={() => dialog.current?.showModal()}
        className="inline-flex min-h-10 items-center gap-2 rounded-full bg-fg px-4 text-sm font-semibold text-bg transition-opacity hover:opacity-85"
      >
        {content.detailsLabel}
        <Maximize2 size={14} aria-hidden="true" />
      </button>
      {project.demo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={content.demoLinkLabel(project.title)}
          className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-signal px-4 text-sm font-semibold text-on-accent"
        >
          {content.demoLabel}
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      )}
      {project.repos.map((repo) => (
        <RepoLink key={repo.url} repo={repo} label={content.repoLinkLabel(project.title, repo.label)} />
      ))}
      <ProjectDialog dialogRef={dialog} project={project} content={content} />
    </div>
  );
}

/* ------------------------------ Fenêtre de détail ------------------------------ */

/**
 * Étude de cas complète dans un <dialog> natif :
 * focus piégé et restauré, fermeture par Échap, par le bouton ou par un clic sur le fond.
 * Le contenu est présent dans le HTML prérendu (lisible par les moteurs de recherche).
 */
function ProjectDialog({
  dialogRef,
  project,
  content,
}: {
  dialogRef: RefObject<HTMLDialogElement | null>;
  project: Project;
  content: ProjectsContent;
}) {
  const labels = content.caseLabels;
  const study = project.caseStudy;
  const titleId = `dialog-${project.slug}`;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      className="project-dialog m-auto w-[min(52rem,calc(100vw-1.5rem))] max-w-none overflow-hidden rounded-3xl border border-line-strong bg-bg p-0 text-fg backdrop:bg-black/65 backdrop:backdrop-blur-sm"
    >
      <div className="flex max-h-[calc(100dvh-1.5rem)] flex-col">
        <header className="flex items-start justify-between gap-4 border-b border-line px-5 py-5 md:px-8">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <CategoryTags categories={project.categories} labels={content.categoryLabels} />
              {project.inProgress && <StatusBadge label={content.inProgressLabel} />}
            </div>
            <h3 id={titleId} className="mt-3 text-2xl font-semibold leading-tight sm:text-3xl">
              {project.title}
            </h3>
            {project.subtitle && <p className="mt-2 font-mono text-xs text-muted">{project.subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label={content.closeLabel}
            className="grid size-10 shrink-0 place-items-center rounded-full border border-line-strong text-muted transition-colors hover:border-fg hover:text-fg"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </header>

        <div className="flex flex-col gap-8 overflow-y-auto overscroll-contain px-5 py-6 md:px-8 md:py-8">
          {/* Problème, solution, données */}
          <dl className="grid gap-5 md:grid-cols-3">
            {(
              [
                [labels.problem, study.problem],
                [labels.solution, study.solution],
                [labels.data, study.data],
              ] as const
            ).map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-line bg-elev/60 p-4">
                <dt className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted">{label}</dt>
                <dd className="mt-2 text-sm leading-relaxed">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="grid gap-8 md:grid-cols-2">
            <DialogBlock title={labels.approach}>
              <ol className="space-y-2.5 text-sm">
                {study.approach.map((step, i) => (
                  <li key={i} className="flex gap-3">
                    <span aria-hidden="true" className="mt-0.5 font-mono text-xs text-data">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </DialogBlock>

            <DialogBlock title={labels.results} accent>
              <ul className="space-y-2.5 text-sm">
                {study.results.map((r, i) => (
                  <li key={i} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.6rem] h-px w-3 shrink-0 bg-signal" />
                    <span className="font-medium">{r}</span>
                  </li>
                ))}
              </ul>
              {study.limits && (
                <div className="mt-5 rounded-2xl border border-line bg-elev/60 p-4">
                  <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted">{labels.limits}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{study.limits}</p>
                </div>
              )}
            </DialogBlock>
          </div>

          <DialogBlock title={labels.role}>
            <p className="text-sm leading-relaxed">
              <span className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-data">{project.team.label}</span>
              <span className="text-muted"> · </span>
              {project.team.role.charAt(0).toUpperCase() + project.team.role.slice(1)}
            </p>
          </DialogBlock>

          <div className="flex flex-col gap-6 border-t border-line pt-6 md:flex-row md:items-start md:justify-between">
            <DialogBlock title={labels.stack}>
              <StackList stack={project.stack} label={labels.stack} />
            </DialogBlock>
            <DialogBlock title={labels.links}>
              <div className="flex flex-wrap gap-2">
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={content.demoLinkLabel(project.title)}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-signal px-4 text-sm font-semibold text-on-accent"
                  >
                    {content.demoLabel}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
                {project.repos.map((repo) => (
                  <RepoLink key={repo.url} repo={repo} label={content.repoLinkLabel(project.title, repo.label)} />
                ))}
              </div>
            </DialogBlock>
          </div>
        </div>
      </div>
    </dialog>
  );
}

function DialogBlock({ title, accent = false, children }: { title: string; accent?: boolean; children: ReactNode }) {
  return (
    <section>
      <h4 className={`mb-3 flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.14em] ${accent ? "text-fg" : "text-muted"}`}>
        {accent && <span aria-hidden="true" className="size-1.5 rounded-full bg-signal" />}
        {title}
      </h4>
      {children}
    </section>
  );
}
