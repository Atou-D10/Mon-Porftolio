import { LOCALES, useContent, useLocale, type Locale } from "../content";

/** Nom de chaque langue écrit dans cette langue (lu correctement grâce à l'attribut lang). */
const NAMES: Record<Locale, string> = { fr: "Français", en: "English" };

/**
 * Sélecteur texte « FR | EN » : deux boutons natifs (Tab, Entrée, Espace),
 * la langue active est signalée par aria-pressed et mise en évidence.
 * Cibles de 44 × 40 px dans l'en-tête, 48 × 44 px dans le menu mobile (`large`).
 */
export function LanguageSwitcher({ className = "", large = false }: { className?: string; large?: boolean }) {
  const t = useContent();
  const { locale, setLocale } = useLocale();

  return (
    <div
      role="group"
      aria-label={t.nav.languageLabel}
      className={`items-center rounded-full border border-line bg-elev/80 p-0.5 font-mono text-xs ${className}`}
    >
      {LOCALES.map((code, i) => {
        const active = code === locale;
        return (
          <span key={code} className="flex items-center">
            {i > 0 && (
              <span aria-hidden="true" className="select-none text-line-strong">
                |
              </span>
            )}
            <button
              type="button"
              lang={code}
              aria-label={NAMES[code]}
              aria-pressed={active}
              onClick={() => setLocale(code)}
              className={`grid ${large ? "h-11 min-w-12 text-sm" : "h-10 min-w-11"} place-items-center rounded-full px-2 uppercase tracking-[0.08em] transition-colors duration-300 ${
                active ? "bg-soft font-semibold text-fg" : "text-muted hover:text-fg"
              }`}
            >
              {code}
            </button>
          </span>
        );
      })}
    </div>
  );
}
