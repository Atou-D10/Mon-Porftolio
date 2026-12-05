import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { useContent, type SkillGroup, type SkillLevel } from "../content";

type Tone = "data" | "signal";

/** Data, ML et IA en turquoise ; développement et outils en orange (aucune compétence en gris). */
const groupTone: Record<SkillGroup["id"], Tone> = { data: "data", ml: "data", ai: "data", dev: "signal", tools: "signal" };

/** Classe de chaque niveau (voir .skill-* dans index.css). */
const levelClass: Record<SkillLevel, Record<Tone, string>> = {
  project: { data: "skill-solid-data", signal: "skill-solid-signal" },
  operational: { data: "skill-soft-data", signal: "skill-soft-signal" },
  learning: { data: "skill-learning-data", signal: "skill-learning-signal" },
};

const LEVELS: SkillLevel[] = ["project", "operational", "learning"];

/** Colonnes selon le nombre de sous-catégories, pour que chaque ligne soit complète. */
const gridFor = (count: number) => (count % 3 === 0 ? "md:grid-cols-3" : count % 2 === 0 ? "sm:grid-cols-2" : "");

const itemsOf = (block: SkillGroup["blocks"][number], level: SkillLevel) =>
  level === "project" ? block.project : level === "operational" ? block.operational : (block.learning ?? []);

export function Skills() {
  const { skills } = useContent();
  // La légende ne montre que les niveaux réellement utilisés
  const used = LEVELS.filter((level) => skills.groups.some((g) => g.blocks.some((b) => itemsOf(b, level).length > 0)));

  return (
    <section id="competences" aria-labelledby="skills-title" className="relative py-24 md:py-32">
      <div className="container-page">
        <SectionHeading index={2} title={skills.title} lead={skills.lead} id="skills-title" />

        <Reveal className="mb-8 border-b border-line pb-4 font-mono text-xs text-muted">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {used.map((level) => (
              <li key={level} className="inline-flex items-center gap-2">
                <span aria-hidden="true" className={`${levelClass[level].data} h-3 w-5 rounded-full border`} />
                {skills.legend[level]}
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="flex flex-col gap-6 md:gap-8">
          {skills.groups.map((group, i) => (
            <SkillPanel key={group.id} group={group} legend={skills.legend} letter={String.fromCharCode(65 + i)} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillPanel({ group, legend, letter }: { group: SkillGroup; legend: Record<SkillLevel, string>; letter: string }) {
  const tone = groupTone[group.id];
  const titleId = `skills-${group.id}`;

  return (
    <Reveal as="article" aria-labelledby={titleId} className="overflow-hidden rounded-3xl border border-line bg-elev/40">
      <header className="flex flex-col gap-2 border-b border-line px-6 py-5 md:flex-row md:items-center md:gap-8 md:px-7">
        <h3 id={titleId} className="flex shrink-0 items-center gap-3 text-xl font-semibold sm:text-2xl md:w-[22rem]">
          <span aria-hidden="true" className={`size-2.5 shrink-0 rounded-full ${tone === "data" ? "bg-data" : "bg-signal"}`} />
          <span aria-hidden="true" className="font-mono text-xs font-normal text-muted">
            {letter}
          </span>
          {group.title}
        </h3>
        <p className="text-sm text-muted md:flex-1">{group.description}</p>
      </header>

      {/* Sous-catégories : lignes de 1 px dessinées par l'espacement sur fond « line » */}
      <div className={`grid gap-px bg-line ${gridFor(group.blocks.length)}`}>
        {group.blocks.map((block, i) => (
          <div key={i} className="flex flex-col gap-3 bg-bg p-6 md:p-7">
            <h4 className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted">{block.label}</h4>
            {LEVELS.map((level) => {
              const items = itemsOf(block, level);
              if (items.length === 0) return null;
              return (
                <ul key={level} aria-label={`${block.label}, ${legend[level].toLowerCase()}`} className="flex flex-wrap gap-2">
                  {items.map((name) => (
                    <li
                      key={name}
                      className={`rounded-full border px-3 py-1.5 text-sm ${level === "project" ? "font-semibold" : "font-medium"} ${levelClass[level][tone]}`}
                    >
                      {name}
                    </li>
                  ))}
                </ul>
              );
            })}
          </div>
        ))}
      </div>
    </Reveal>
  );
}
