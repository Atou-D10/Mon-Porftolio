import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { useContent, type SkillGroup } from "../content";

/**
 * Accent et grille de chaque groupe. Le nombre de colonnes est choisi pour que
 * chaque ligne soit complète (4 sous-catégories → 2 colonnes, 6 → 2 ou 3,
 * 3 → 3) : aucune case vide, en bureau comme en mobile.
 */
const groupStyles: Record<SkillGroup["id"], { dot: string; core: string; soft: string; grid: string; letter: string }> = {
  data: {
    dot: "bg-data",
    core: "skill-solid-data",
    soft: "skill-soft-data",
    grid: "sm:grid-cols-2",
    letter: "A",
  },
  dev: {
    dot: "bg-signal",
    core: "skill-solid-signal",
    soft: "skill-soft-signal",
    grid: "sm:grid-cols-2 lg:grid-cols-3",
    letter: "B",
  },
  tools: {
    // Outils : même teinte que le développement (aucune compétence en gris)
    dot: "bg-signal",
    core: "skill-solid-signal",
    soft: "skill-soft-signal",
    grid: "md:grid-cols-3",
    letter: "C",
  },
};

export function Skills() {
  const { skills } = useContent();

  return (
    <section id="competences" aria-labelledby="skills-title" className="relative py-24 md:py-32">
      <div className="container-page">
        <SectionHeading index={2} title={skills.title} lead={skills.lead} id="skills-title" />

        {/* Légende : plein (projet public) · atténué (maîtrisé, sans projet public) */}
        <Reveal className="mb-8 border-b border-line pb-4 font-mono text-xs text-muted">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="inline-flex items-center gap-2">
              <span aria-hidden="true" className="skill-solid-data h-3 w-5 rounded-full border" />
              {skills.legend.core}
            </span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span className="inline-flex items-center gap-2">
              <span aria-hidden="true" className="skill-soft-data h-3 w-5 rounded-full border" />
              {skills.legend.secondary}
            </span>
          </p>
        </Reveal>

        <div className="flex flex-col gap-6 md:gap-8">
          {skills.groups.map((group) => (
            <SkillPanel key={group.id} group={group} legend={skills.legend} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillPanel({ group, legend }: { group: SkillGroup; legend: { core: string; secondary: string } }) {
  const style = groupStyles[group.id];
  const titleId = `skills-${group.id}`;

  return (
    <Reveal as="article" aria-labelledby={titleId} className="overflow-hidden rounded-3xl border border-line bg-elev/40">
      {/* En-tête du groupe */}
      <header className="flex flex-col gap-2 border-b border-line px-6 py-5 md:flex-row md:items-center md:gap-8 md:px-7">
        <h3 id={titleId} className="flex shrink-0 items-center gap-3 text-2xl font-semibold md:w-64">
          <span aria-hidden="true" className={`size-2.5 rounded-full ${style.dot}`} />
          <span aria-hidden="true" className="font-mono text-xs font-normal text-muted">
            {style.letter}
          </span>
          {group.title}
        </h3>
        <p className="text-sm text-muted md:flex-1">{group.description}</p>
      </header>

      {/* Sous-catégories : lignes de 1 px dessinées par l'espacement sur fond « line » */}
      <div className={`grid gap-px bg-line ${style.grid}`}>
        {group.blocks.map((block, i) => (
          <Reveal key={i} delay={60 * i} className="flex flex-col gap-4 bg-bg p-6 md:p-7">
            <h4 className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted">{block.label}</h4>

            {block.core.length > 0 && (
              <ul aria-label={`${block.label}, ${legend.core.toLowerCase()}`} className="flex flex-wrap gap-2">
                {block.core.map((name) => (
                  <li
                    key={name}
                    className={`rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-transform duration-300 ease-out-expo hover:-translate-y-0.5 ${style.core}`}
                  >
                    {name}
                  </li>
                ))}
              </ul>
            )}

            {block.items.length > 0 && (
              <ul aria-label={`${block.label}, ${legend.secondary.toLowerCase()}`} className="flex flex-wrap gap-2">
                {block.items.map((name) => (
                  <li
                    key={name}
                    className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-transform duration-300 ease-out-expo hover:-translate-y-0.5 ${style.soft}`}
                  >
                    {name}
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
        ))}
      </div>
    </Reveal>
  );
}
