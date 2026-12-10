/* Escolha de cookies (LGPD) guardada em localStorage e compartilhada entre componentes.
 * "all" libera conteúdo de terceiros (posts do Instagram); "necessary" mantém o carregamento sob clique. */
import { useSyncExternalStore } from "react";

export const CONSENT_KEY = "altamed-cookie-consent";
export const CONSENT_EVENT = "altamed-consent-change";
export type Consentimento = "all" | "necessary" | null;

export function lerConsentimento(): Consentimento {
  try {
    const bruto = window.localStorage.getItem(CONSENT_KEY);
    if (!bruto) return null;
    const v = (JSON.parse(bruto) as { value?: string }).value;
    return v === "all" || v === "necessary" ? v : null;
  } catch {
    return null;
  }
}

export function gravarConsentimento(value: "all" | "necessary") {
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify({ value, date: new Date().toISOString() }));
  } catch {
    /* sem armazenamento: a escolha vale só até recarregar */
  }
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

const assinar = (cb: () => void) => {
  window.addEventListener(CONSENT_EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(CONSENT_EVENT, cb);
    window.removeEventListener("storage", cb);
  };
};

/** No servidor (e na hidratação) devolve null, então nada de terceiros carrega sem a escolha. */
export const useConsentimento = (): Consentimento =>
  useSyncExternalStore(assinar, lerConsentimento, () => null);
