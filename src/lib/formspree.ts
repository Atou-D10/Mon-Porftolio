/**
 * Envoi du formulaire de contact via Formspree (https://formspree.io).
 *
 * L'identifiant du formulaire vient de la variable d'environnement VITE_FORMSPREE_ID,
 * lue au moment du build (fichier .env.local en local, variables d'environnement sur Netlify).
 * Ce n'est pas un secret : il figure de toute façon dans le code envoyé au navigateur.
 * On accepte l'identifiant seul (« xyzabcde ») ou l'URL complète (« https://formspree.io/f/xyzabcde »).
 */

const RAW_ID = (import.meta.env.VITE_FORMSPREE_ID ?? "").trim();
const ID = RAW_ID.replace(/^https?:\/\/formspree\.io\/f\//, "").replace(/\/+$/, "");

/** Point d'envoi Formspree, ou null si l'identifiant n'est pas configuré. */
export const FORMSPREE_ENDPOINT = /^[A-Za-z0-9]+$/.test(ID) ? `https://formspree.io/f/${ID}` : null;

/** Délai maximal d'attente de la réponse, au-delà l'envoi est considéré comme en échec réseau. */
const TIMEOUT_MS = 15000;

export type SendResult =
  | { ok: true }
  /** config : identifiant absent ; network : pas de réponse ; server : réponse d'erreur de Formspree. */
  | { ok: false; reason: "config" | "network" | "server"; detail?: string };

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  /** Piège à robots de Formspree : rempli, l'envoi est ignoré par Formspree. */
  _gotcha: string;
}

export async function sendContactMessage(payload: ContactPayload): Promise<SendResult> {
  if (!FORMSPREE_ENDPOINT) {
    if (import.meta.env.DEV) console.warn("VITE_FORMSPREE_ID n'est pas défini : le formulaire ne peut pas envoyer de message.");
    return { ok: false, reason: "config" };
  }

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({
        ...payload,
        // Objet de l'e-mail reçu ; le champ « email » sert d'adresse de réponse (Reply-To) chez Formspree.
        _subject: `[Portfolio] ${payload.subject}`,
      }),
      signal: controller.signal,
    });
    if (response.ok) return { ok: true };
    // Formspree renvoie { errors: [{ message }] } en cas de refus (validation, spam, quota…)
    const data = (await response.json().catch(() => null)) as { errors?: { message?: string }[] } | null;
    return { ok: false, reason: "server", detail: data?.errors?.map((e) => e.message).filter(Boolean).join(" ") || `HTTP ${response.status}` };
  } catch {
    return { ok: false, reason: "network" };
  } finally {
    window.clearTimeout(timer);
  }
}
