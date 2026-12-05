# Portfolio d'Atou Diagne

Portfolio personnel d'un AI & Data Developer basé à Dakar : développement logiciel, data science, machine learning et AI engineering.
En ligne : <https://atou-diagne-portfolio.netlify.app>

## Stack

- **Vite + React 19 + TypeScript**
- **Tailwind CSS 4** : design system dans `src/index.css` (couleurs en variables CSS, thème clair et sombre)
- **Framer Motion** : animations interactives, chargées à la demande
- **Prérendu statique** au build (`scripts/prerender.mjs`) : le HTML contient tout le contenu, pour le SEO
- **Formspree** pour le formulaire de contact (`src/lib/formspree.ts`)

## Scripts

```bash
npm install           # installer les dépendances
npm run dev           # serveur de développement (http://localhost:5173)
npm run build         # build de production + prérendu dans dist/
npm run preview       # prévisualiser le build (http://localhost:4173)
npm run lint          # vérification ESLint
npm run generate:assets  # régénérer les icônes et l'image Open Graph
```

## Modifier le contenu

Tous les textes sont dans **`src/content/fr.ts`** (français) et **`src/content/en.ts`** (anglais), typés par `src/content/types.ts` : TypeScript signale toute clé manquante dans l'une des deux langues. Les données personnelles indépendantes de la langue (e-mail, liens) sont dans `src/content/profile.ts`.

- **Ajouter une photo** : déposer l'image dans `public/images/` (format 4:5, environ 800 × 1000 px, en WebP de préférence), puis renseigner `photo: { src: "/images/atou.webp", alt: "…" }` dans la section `about` de `fr.ts`. La section À propos passe alors en mise en page « portrait + texte ».
- **Projets** : chaque projet a un résumé (`summary`), un chiffre clé facultatif (`keyResult`), une contribution (`team: { label, short, role }`, rôle établi d'après l'historique Git) et une étude de cas (`caseStudy: { problem, solution, data, approach[], results[], limits? }`) affichée dans une fenêtre de détail (`<dialog>` natif, présente dans le HTML prérendu). `featured` donne une grande carte avec visuel ; `inProgress: true` affiche le badge « En cours ». Catégories (filtres) : `ai`, `ml`, `vision`, `software`. N'écrire que des faits vérifiables dans le dépôt.
- **Compétences** : trois niveaux par sous-catégorie, sans pourcentage : `project` (utilisée dans un dépôt public), `operational` (maîtrisée, sans dépôt public), `learning` (en apprentissage, facultatif). La légende n'affiche que les niveaux utilisés.
- **Parcours** : `journey.education` est découpé en trois groupes : diplômes (`degrees`, en frise), formation professionnelle (`training`) et certifications (`certifications`).
- **Ajouter une démo à un projet** : renseigner `demo: "https://…"` sur le projet dans `fr.ts`. Le bouton « Démo » apparaît automatiquement.
- **CV** : `public/CV_ATOU_DIAGNE_AI_Data_Developer.pdf` (français) et `public/CV_ATOU_DIAGNE_AI_Data_Developer_EN.pdf` (anglais). La section « Mon CV » (`src/sections/Resume.tsx`, contenu `resume` dans `fr.ts` / `en.ts`) propose les deux versions, l'anglaise en premier, avec « Télécharger » et « Consulter ». Les boutons CV de l'en-tête, du Hero et du pied de page (`cv`) donnent la version de la langue active.
- **Langues** : sélecteur FR | EN dans l'en-tête et le menu mobile. Langue initiale : paramètre `?lang=en` (lien partageable), sinon choix mémorisé (`localStorage.lang`), sinon langue du navigateur (français si elle commence par « fr », anglais sinon). Le HTML prérendu est en français ; en anglais, la page est rendue côté client.

## Formulaire de contact (Formspree)

Les messages sont envoyés à [Formspree](https://formspree.io), qui les transfère par e-mail. L'identifiant du formulaire est lu au build dans la variable **`VITE_FORMSPREE_ID`** (identifiant seul, ex. `xyzabcde`, ou URL `https://formspree.io/f/xyzabcde`) :

- en local : copier `.env.example` en `.env.local` et renseigner la valeur, puis relancer `npm run dev` ;
- sur Netlify : *Site configuration → Environment variables* → ajouter `VITE_FORMSPREE_ID`, puis redéployer (la valeur est intégrée au build).

Sans identifiant, le formulaire affiche un message d'indisponibilité avec un lien vers l'e-mail. Anti-spam : champ piège `_gotcha` et filtrage de Formspree. Champs envoyés : `name`, `email` (adresse de réponse), `subject`, `message` ; l'objet de l'e-mail reçu est `[Portfolio] <sujet>`.

## Structure

```
src/
  content/      textes (fr.ts, en.ts), profil, types
  sections/     Hero, About, Skills, Projects, Journey, Contact
  components/   en-tête, pied de page, boutons, cartes, animations réutilisables
  lib/          hooks (thème, mouvement réduit, section active…)
scripts/        prérendu et génération des images
public/         CV, favicon, image Open Graph, sitemap, robots.txt
```

## Déploiement sur Netlify

La configuration est dans `netlify.toml` (commande `npm run build`, dossier `dist`, Node 22, en-têtes de cache et de sécurité).

1. Sur Netlify, relier le site au dépôt GitHub (branche `main`).
2. Chaque push sur `main` déclenche un déploiement.
3. **Formulaire de contact** : définir `VITE_FORMSPREE_ID` dans *Site configuration → Environment variables* (voir la section Formspree ci-dessus), puis redéployer. Netlify Forms n'est plus utilisé.

## Accessibilité et performance

- Respect de `prefers-reduced-motion` : animations coupées, contenu affiché d'emblée.
- Navigation au clavier, lien d'évitement, libellés de formulaire, contrastes AA.
- Lighthouse (mobile) : performance 94-96, accessibilité, bonnes pratiques et SEO à 100.
