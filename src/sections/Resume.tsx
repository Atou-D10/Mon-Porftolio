import { ArrowUpRight, Download, FileText } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { useContent, type Content } from "../content";

type Version = Content["resume"]["versions"][number];

/**
 * Section CV : une version par langue, l'anglaise en premier (recruteurs internationaux).
 * Deux actions par version : télécharger le PDF (attribut download) ou le consulter dans un nouvel onglet.
 * Les fichiers sont servis depuis le dossier public (aucun service externe).
 */
export function Resume() {
  const { resume } = useContent();

  return (
    <section id="cv" aria-labelledby="resume-title" className="relative py-4 md:py-6">
      <div className="container-page">
        <div className="grid gap-8 border-y border-line py-10 md:py-12 lg:grid-cols-12 lg:items-center lg:gap-12">
          <Reveal className="lg:col-span-5">
            <h2 id="resume-title" className="text-3xl font-semibold sm:text-4xl">
              {resume.title}
              <span className="text-signal">.</span>
            </h2>
            <p className="mt-3 max-w-md text-base text-muted sm:text-lg">{resume.lead}</p>
          </Reveal>

          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {resume.versions.map((version, i) => (
              <Reveal as="li" key={version.lang} delay={80 * i}>
                <ResumeCard version={version} primary={i === 0} content={resume} />
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function ResumeCard({ version, primary, content }: { version: Version; primary: boolean; content: Content["resume"] }) {
  return (
    <article
      className={`flex h-full flex-col gap-5 rounded-2xl border bg-elev/50 p-5 transition-colors duration-300 ${
        primary ? "border-line-strong hover:border-fg/40" : "border-line hover:border-line-strong"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        {/* Nom et description dans la langue du CV ; les boutons restent dans la langue de l'interface */}
        <div lang={version.lang}>
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-muted">
            {version.lang} · PDF
          </p>
          <h3 className="mt-2 text-xl font-semibold">{version.name}</h3>
          <p className="mt-0.5 text-sm text-muted">{version.description}</p>
        </div>
        <FileText size={22} aria-hidden="true" className={primary ? "text-signal" : "text-muted"} />
      </div>

      <div className="mt-auto flex flex-wrap gap-2">
        <a
          href={version.href}
          download={version.downloadName}
          hrefLang={version.lang}
          type="application/pdf"
          aria-label={content.downloadAria(version.name)}
          className={`inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-[opacity,background-color,border-color] duration-300 ${
            primary ? "bg-fg text-bg hover:opacity-85" : "border border-line-strong text-fg hover:border-fg"
          }`}
        >
          <Download size={15} aria-hidden="true" />
          {content.download}
        </a>
        <a
          href={version.href}
          target="_blank"
          rel="noopener noreferrer"
          hrefLang={version.lang}
          type="application/pdf"
          aria-label={content.viewAria(version.name)}
          className="group/view inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-muted transition-colors hover:text-fg"
        >
          {content.view}
          <ArrowUpRight
            size={15}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover/view:-translate-y-0.5 group-hover/view:translate-x-0.5"
          />
        </a>
      </div>
    </article>
  );
}
