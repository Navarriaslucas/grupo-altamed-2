/* =============================================================
 * Medição de resultados: quem pede proposta e quem chama no WhatsApp, por unidade.
 * Só funciona com as duas condições: MEDICAO_ID preenchido e visitante que clicou em
 * "Aceitar todos" no aviso de cookies. Nunca envia nome, e-mail, telefone ou mensagem.
 * ============================================================= */
import { CONSENT_EVENT, lerConsentimento } from "./consentimento";
import { units } from "./site-seo";

/** Código do Google Analytics 4 (formato G-XXXXXXXXXX). Vazio = nada é medido nem carregado. */
export const MEDICAO_ID: string = "";

type JanelaGtag = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void } & Record<
    string,
    unknown
  >;
export type EventoSite = "clique_whatsapp" | "proposta_enviada" | "interesse_franquia";

const liberada = () => MEDICAO_ID !== "" && lerConsentimento() === "all";

function carregar() {
  const w = window as unknown as JanelaGtag;
  // Retirar o consentimento desliga a medição na mesma hora
  w[`ga-disable-${MEDICAO_ID}`] = !liberada();
  if (!liberada() || w.gtag) return;
  const fila: unknown[] = (w.dataLayer = w.dataLayer ?? []);
  // O gtag exige o objeto "arguments", não uma lista
  w.gtag = function () {
    // eslint-disable-next-line prefer-rest-params
    fila.push(arguments);
  };
  w.gtag("js", new Date());
  w.gtag("config", MEDICAO_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(MEDICAO_ID)}`;
  document.head.append(s);
}

export function registrar(evento: EventoSite, dados: Record<string, string> = {}) {
  if (!liberada()) return;
  carregar();
  (window as unknown as JanelaGtag).gtag?.("event", evento, {
    ...dados,
    pagina: window.location.pathname,
  });
}

/** Unidade dona do número. O WhatsApp de São Paulo também é o geral: só conta como SP se o link disser. */
export function unidadeDoLink(href: string, marcada?: string): string {
  if (marcada) return marcada;
  const u = units.find((x) => href.includes(x.tel.slice(1)));
  return !u || u.id === "sao-paulo" ? "geral" : u.pagina.replace("/unidades/", "");
}

/** Liga a medição dos cliques no WhatsApp em todas as páginas (chamado uma vez no SiteLayout). */
export function ligarMedicao() {
  if (!MEDICAO_ID) return () => {};
  const aoClicar = (e: MouseEvent) => {
    const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href*="wa.me/"]');
    if (a) registrar("clique_whatsapp", { unidade: unidadeDoLink(a.href, a.dataset["unidade"]) });
  };
  carregar();
  document.addEventListener("click", aoClicar);
  window.addEventListener(CONSENT_EVENT, carregar);
  return () => {
    document.removeEventListener("click", aoClicar);
    window.removeEventListener(CONSENT_EVENT, carregar);
  };
}
