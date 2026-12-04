import { StrictMode, startTransition } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "./index.css";
import App from "./App";
import { detectLocale } from "./content";

const container = document.getElementById("root")!;
const locale = detectLocale();
const app = (
  <StrictMode>
    <App initialLocale={locale} />
  </StrictMode>
);

// En production, le HTML est prérendu au build (scripts/prerender.mjs) : on l'hydrate.
// L'hydratation est lancée en transition : React la découpe en petites tâches
// (avec les frontières <Suspense> de App.tsx), sans bloquer le thread principal.
// En développement, le conteneur est vide : rendu classique côté client.
// Le HTML prérendu est en français : dans une autre langue, il est remplacé par un rendu
// client (l'hydrater avec un autre texte provoquerait une erreur de correspondance).
if (container.firstElementChild && locale === "fr") {
  startTransition(() => {
    hydrateRoot(container, app);
  });
} else {
  container.replaceChildren();
  createRoot(container).render(app);
}
