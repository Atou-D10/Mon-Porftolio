import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { en } from "./en";
import { fr } from "./fr";
import type { Content, Locale } from "./types";

const dictionaries: Record<Locale, Content> = { fr, en };
// eslint-disable-next-line react-refresh/only-export-components
export const LOCALES: Locale[] = ["fr", "en"];

const STORAGE_KEY = "lang";
const SITE_URL = "https://atou-diagne-portfolio.netlify.app";
const isLocale = (v: unknown): v is Locale => v === "fr" || v === "en";

/**
 * Langue de départ, par ordre de priorité :
 * 1. paramètre d'URL ?lang=en (lien partagé) ;
 * 2. choix mémorisé dans localStorage ;
 * 3. langue du navigateur : français si elle commence par « fr », anglais sinon.
 * Côté serveur (prérendu), toujours le français.
 */
// eslint-disable-next-line react-refresh/only-export-components
export function detectLocale(): Locale {
  if (typeof window === "undefined") return "fr";
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  if (isLocale(fromUrl)) return fromUrl;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isLocale(stored)) return stored;
  } catch {
    /* stockage indisponible (navigation privée, cookies bloqués) */
  }
  return (navigator.language ?? "").toLowerCase().startsWith("fr") ? "fr" : "en";
}

const ContentContext = createContext<Content>(fr);
const LocaleContext = createContext<{ locale: Locale; setLocale: (locale: Locale) => void }>({
  locale: "fr",
  setLocale: () => {},
});

/** Met à jour <html lang>, le titre, la description et les balises Open Graph / Twitter. */
function applyDocumentMeta(t: Content) {
  const d = document;
  d.documentElement.lang = t.meta.lang;
  d.title = t.meta.title;
  const set = (selector: string, value: string) => d.head.querySelector(selector)?.setAttribute("content", value);
  set('meta[name="description"]', t.meta.description);
  set('meta[property="og:locale"]', t.meta.ogLocale);
  set('meta[property="og:locale:alternate"]', t.meta.lang === "fr" ? "en_GB" : "fr_FR");
  set('meta[property="og:title"]', t.meta.title);
  set('meta[property="og:description"]', t.meta.ogDescription);
  set('meta[property="og:image:alt"]', t.meta.ogImageAlt);
  set('meta[name="twitter:title"]', t.meta.title);
  set('meta[name="twitter:description"]', t.meta.twitterDescription);
  set('meta[name="twitter:image:alt"]', t.meta.ogImageAlt);
  // Chaque version linguistique est sa propre URL canonique (cohérent avec les balises hreflang)
  const url = new URL("/", SITE_URL);
  if (t.meta.lang !== "fr") url.searchParams.set("lang", t.meta.lang);
  d.head.querySelector('link[rel="canonical"]')?.setAttribute("href", url.href);
  set('meta[property="og:url"]', url.href);
}

/**
 * Élément visible en haut de l'écran, juste sous l'en-tête fixe : après le changement de langue,
 * la page est recalée pour qu'il reste au même endroit (les textes n'ont pas la même longueur).
 */
function findScrollAnchor(): { el: Element; top: number } | null {
  const y = 96;
  const hit = document.elementFromPoint(window.innerWidth / 2, y);
  const el = hit?.closest("li, article, p, h2, h3, h4, dl, div") ?? hit;
  if (!el || el === document.body || el === document.documentElement) return null;
  return { el, top: el.getBoundingClientRect().top };
}

export function ContentProvider({ initialLocale = "fr", children }: { initialLocale?: Locale; children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const anchor = useRef<{ el: Element; top: number } | null>(null);

  const setLocale = useCallback(
    (next: Locale) => {
      if (next === locale) return;
      anchor.current = findScrollAnchor();
      setLocaleState(next);
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* le choix ne sera simplement pas mémorisé */
      }
      // URL partageable : ?lang=en ; le français (langue par défaut) garde une URL propre
      const url = new URL(window.location.href);
      if (next === "fr") url.searchParams.delete("lang");
      else url.searchParams.set("lang", next);
      window.history.replaceState(window.history.state, "", url);
    },
    [locale],
  );

  // Avant l'affichage : recale le défilement sur l'élément repéré
  useLayoutEffect(() => {
    const a = anchor.current;
    anchor.current = null;
    if (!a || !a.el.isConnected) return;
    const delta = a.el.getBoundingClientRect().top - a.top;
    if (Math.abs(delta) > 1) window.scrollTo({ top: window.scrollY + delta, behavior: "instant" });
  }, [locale]);

  const content = dictionaries[locale];

  useEffect(() => {
    applyDocumentMeta(content);
    // Fin du masquage posé par index.html quand la page prérendue (française) doit s'afficher en anglais
    delete document.documentElement.dataset.langPending;
  }, [content]);

  const localeValue = useMemo(() => ({ locale, setLocale }), [locale, setLocale]);

  return (
    <LocaleContext.Provider value={localeValue}>
      <ContentContext.Provider value={content}>{children}</ContentContext.Provider>
    </LocaleContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useContent = () => useContext(ContentContext);
// eslint-disable-next-line react-refresh/only-export-components
export const useLocale = () => useContext(LocaleContext);
