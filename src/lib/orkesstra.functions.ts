/**
 * Integração do site com o OrkeSSTra (newsletter "Altamed Informa" e leads).
 *
 * - Chamadas SEMPRE do servidor, com o header `x-site-key` (ORKESSTRA_SITE_KEY).
 *   O segredo nunca vai ao navegador.
 * - IP e user-agent vêm do request do servidor, nunca do navegador.
 * - Timeout de 8 s; ao usuário só mensagens neutras; no log só status, sem dados pessoais.
 * - Lead: se a chave não estiver configurada ou a API falhar, o lead segue por
 *   e-mail ao comercial (reserva). Newsletter: sem chave = "indisponível no momento".
 */
import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader, getRequestIP } from "@tanstack/react-start/server";
import { z } from "zod";
import { enviarEmailComercial } from "./email-comercial";
import { ehPaginaFranquia, mensagemDeFranquia, FAIXAS_FUNCIONARIOS, INTERESSES, NEWSLETTER_TERMO, POLITICA_VERSAO } from "./site-forms";

// Domínio publicado do OrkeSSTra (o endereço project--….lovable.app responde 403 a chamadas de servidor).
const API_PADRAO = "https://www.orkesstra.app.br";
const TIMEOUT_MS = 8_000;

export type ResultadoEnvio =
  { ok: true } | { ok: false; motivo: "indisponivel" | "falha"; erro: string };

const ERRO_FALHA =
  "Não conseguimos concluir o envio agora. Tente de novo em alguns minutos ou fale conosco pelo WhatsApp.";
const ERRO_INDISPONIVEL =
  "A inscrição na newsletter está indisponível no momento. Tente de novo mais tarde.";

const faixas = FAIXAS_FUNCIONARIOS.map((f) => f.value) as [string, ...string[]];
const interesses = INTERESSES.map((i) => i.value) as [string, ...string[]];

const opcional = (max: number) => z.string().trim().max(max).optional();

/* ---------- Esquemas (espelham o contrato da API pública do OrkeSSTra) ---------- */

const newsletterInput = z.object({
  nome: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(254),
  empresa: opcional(160),
  consentimento: z.literal(true),
  pagina: opcional(300),
  website: opcional(200), // honeypot: humanos não veem este campo
});

const leadInput = z
  .object({
    origem: z.enum(["site_contato", "site_newsletter", "site_formulario"]),
    nome: z.string().trim().min(1).max(120),
    email: z.string().trim().email().max(254).optional(),
    whatsapp: z
      .string()
      .regex(/^\d{10,13}$/)
      .optional(),
    empresa: opcional(160),
    cargo: opcional(120),
    cidade: z.string().trim().min(1).max(120),
    uf: z.string().regex(/^[A-Z]{2}$/),
    multiunidade: z.boolean(),
    outras_unidades: opcional(500),
    funcionarios: z.enum(faixas).optional(),
    interesses: z.array(z.enum(interesses)).max(interesses.length).optional(),
    mensagem: opcional(3000),
    consentimento_contato: z.literal(true),
    pagina: opcional(300),
    porte_detalhado: opcional(60), // só para o e-mail reserva (faixas antigas do formulário)
    website: opcional(200), // honeypot
  })
  .refine((d) => !!d.email || !!d.whatsapp, {
    message: "Informe e-mail ou WhatsApp",
    path: ["email"],
  });

/* ---------- Utilitários de servidor ---------- */

function ipDoVisitante(): string {
  const cf = getRequestHeader("cf-connecting-ip");
  if (cf) return cf.trim();
  const xff = getRequestHeader("x-forwarded-for");
  if (xff) return xff.split(",")[0]!.trim();
  return getRequestIP() ?? "0.0.0.0";
}

const userAgent = () => getRequestHeader("user-agent")?.slice(0, 500);

/** Remove chaves com valor undefined/"" para não enviar campos vazios. */
function compactar<T extends Record<string, unknown>>(obj: T): Partial<T> {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== undefined && v !== ""),
  ) as Partial<T>;
}

type RespostaApi = { status: number; ok: boolean };

async function postarOrkesstra(
  rota: "newsletter" | "lead",
  corpo: Record<string, unknown>,
): Promise<RespostaApi> {
  const chave = process.env["ORKESSTRA_SITE_KEY"];
  if (!chave) {
    console.warn(`[orkesstra] ${rota} não enviado: ORKESSTRA_SITE_KEY ausente`);
    return { status: 0, ok: false };
  }
  const base = (process.env["ORKESSTRA_API_URL"] ?? API_PADRAO).replace(/\/+$/, "");
  try {
    const res = await fetch(`${base}/api/public/site/${rota}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-site-key": chave },
      body: JSON.stringify(corpo),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    let ok = false;
    try {
      const json = (await res.json()) as { ok?: unknown };
      ok = res.ok && json.ok === true;
    } catch {
      ok = false;
    }
    console.info(`[orkesstra] ${rota} status=${res.status} ok=${ok}`);
    return { status: res.status, ok };
  } catch (e) {
    const tipo = e instanceof Error && e.name === "TimeoutError" ? "timeout" : "rede";
    console.error(`[orkesstra] ${rota} falhou (${tipo})`);
    return { status: 0, ok: false };
  }
}

/* ---------- Newsletter ---------- */

export const inscreverNewsletter = createServerFn({ method: "POST" })
  .validator((d: unknown) => newsletterInput.parse(d))
  .handler(async ({ data }): Promise<ResultadoEnvio> => {
    if (data.website) return { ok: true }; // robô: finge sucesso e não envia nada
    if (!process.env["ORKESSTRA_SITE_KEY"]) {
      console.warn("[orkesstra] newsletter indisponível: ORKESSTRA_SITE_KEY ausente");
      return { ok: false, motivo: "indisponivel", erro: ERRO_INDISPONIVEL };
    }
    const r = await postarOrkesstra(
      "newsletter",
      compactar({
        nome: data.nome,
        email: data.email,
        empresa: data.empresa,
        consentimento: true,
        termo_texto: NEWSLETTER_TERMO,
        politica_versao: POLITICA_VERSAO,
        ip: ipDoVisitante(),
        user_agent: userAgent(),
        pagina: data.pagina,
      }),
    );
    return r.ok ? { ok: true } : { ok: false, motivo: "falha", erro: ERRO_FALHA };
  });

/* ---------- Lead (contato e "fale com um especialista") ---------- */

export const criarLeadSite = createServerFn({ method: "POST" })
  .validator((d: unknown) => leadInput.parse(d))
  .handler(async ({ data }): Promise<ResultadoEnvio> => {
    if (data.website) return { ok: true };
    const franquia = ehPaginaFranquia(data.pagina);
    const mensagem = franquia ? mensagemDeFranquia(data.mensagem ?? "") : data.mensagem;
    const r = await postarOrkesstra(
      "lead",
      compactar({
        origem: data.origem,
        nome: data.nome,
        email: data.email,
        whatsapp: data.whatsapp,
        empresa: data.empresa,
        cargo: data.cargo,
        cidade: data.cidade,
        uf: data.uf,
        multiunidade: data.multiunidade,
        outras_unidades: data.multiunidade ? data.outras_unidades : undefined,
        funcionarios: data.funcionarios,
        interesses: data.interesses?.length ? data.interesses : undefined,
        mensagem,
        consentimento_contato: true,
        politica_versao: POLITICA_VERSAO,
        ip: ipDoVisitante(),
        pagina: data.pagina,
      }),
    );
    if (r.ok) return { ok: true };

    // Reserva: o lead não se perde — vai por e-mail ao comercial.
    try {
      const rotulosInteresse = (data.interesses ?? [])
        .map((v) => INTERESSES.find((i) => i.value === v)?.label ?? v)
        .join(", ");
      await enviarEmailComercial(
        franquia ? "Interesse em franquia" : "Novo lead pelo site",
        `${franquia ? "Interesse em franquia" : "Novo lead pelo site"} — ${data.empresa || data.nome}`,
        [
          [
            "Origem",
            franquia ? "Interesse em franquia" : data.origem === "site_newsletter"
              ? "Newsletter → especialista"
              : "Formulário de contato",
          ],
          ["Nome", data.nome],
          ["Empresa", data.empresa ?? ""],
          ["Cargo", data.cargo ?? ""],
          ["E-mail", data.email ?? ""],
          ["WhatsApp/telefone", data.whatsapp ?? ""],
          ["Cidade/UF", `${data.cidade}/${data.uf}`],
          [
            "Mais de uma unidade",
            data.multiunidade ? `Sim — ${data.outras_unidades ?? ""}` : "Não",
          ],
          ["Porte da equipe", data.porte_detalhado || data.funcionarios || ""],
          ["Interesses", rotulosInteresse],
          ["Mensagem", mensagem ?? ""],
          ["Consentimento de contato", `Sim (política ${POLITICA_VERSAO})`],
          ["Observação", "Enviado por e-mail porque o OrkeSSTra não recebeu o lead."],
        ],
      );
      console.info("[lead] reserva por e-mail enviada");
      return { ok: true };
    } catch {
      console.error("[lead] reserva por e-mail falhou");
      return { ok: false, motivo: "falha", erro: ERRO_FALHA };
    }
  });
