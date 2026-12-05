/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Identifiant du formulaire Formspree (ou URL https://formspree.io/f/…), voir src/lib/formspree.ts. */
  readonly VITE_FORMSPREE_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
