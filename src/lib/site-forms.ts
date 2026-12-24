/**
 * Regras puras dos formulários do site (newsletter, contato e "fale com um
 * especialista"). Sem dependências de React nem de aliases "@/", para que o
 * mesmo código rode no navegador, no servidor e no teste em scripts/.
 */

/** Versão vigente da Política de Privacidade (enviada ao OrkeSSTra como `politica_versao`). */
export const POLITICA_VERSAO = "2026-11";
export const POLITICA_ATUALIZACAO = "novembro de 2026";

/**
 * Texto EXATO exibido ao lado da caixa de consentimento da newsletter.
 * O servidor envia esta mesma constante como `termo_texto`.
 */
export const NEWSLETTER_TERMO =
  "Quero receber o Altamed Informa, boletim por e-mail do Grupo Altamed com novidades de Saúde e Segurança do Trabalho, prazos do eSocial e convites para conteúdos. Posso cancelar a qualquer momento pelo link no próprio e-mail. Li a Política de Privacidade.";

/** Texto da caixa de consentimento para ser contatado (contato e especialista). */
export const CONTATO_TERMO =
  "Autorizo o Grupo Altamed a entrar em contato comigo por e-mail, telefone ou WhatsApp sobre esta solicitação, conforme a Política de Privacidade.";

export const FAIXAS_FUNCIONARIOS = [
  { value: "1-20", label: "1 a 20" },
  { value: "21-50", label: "21 a 50" },
  { value: "51-200", label: "51 a 200" },
  { value: "201-500", label: "201 a 500" },
  { value: "500+", label: "Mais de 500" },
] as const;
export type FaixaFuncionarios = (typeof FAIXAS_FUNCIONARIOS)[number]["value"];

export const INTERESSES = [
  { value: "exames", label: "Exames ocupacionais" },
  { value: "pgr_pcmso", label: "PGR e PCMSO" },
  { value: "treinamentos", label: "Treinamentos (NRs)" },
  { value: "esocial", label: "eSocial" },
  { value: "assessoria", label: "Assessoria em SST" },
  { value: "outro", label: "Outro assunto" },
] as const;
export type Interesse = (typeof INTERESSES)[number]["value"];

/**
 * O formulário de contato mantém as faixas detalhadas que o comercial já
 * conhece; para o OrkeSSTra elas são convertidas para as faixas do contrato.
 */
export function faixaDoPorteDetalhado(porte: string): FaixaFuncionarios | undefined {
  switch (porte) {
    case "até 5":
    case "6 a 10":
    case "11 a 20":
      return "1-20";
    case "21 a 50":
      return "21-50";
    case "51 a 100":
    case "101 a 200":
      return "51-200";
    case "201 a 500":
      return "201-500";
    case "501 a 1.000":
    case "1.001 a 5.000":
    case "mais de 5.000":
      return "500+";
    default:
      return undefined;
  }
}

export const somenteDigitos = (v: string) => v.replace(/\D/g, "");

/** Máscara de telefone/WhatsApp BR: (11) 98765-4321, (11) 3456-7890 ou +55 (11) 98765-4321. */
export function mascararWhatsapp(valor: string): string {
  let d = somenteDigitos(valor).slice(0, 13);
  let prefixo = "";
  if (d.length > 11 && d.startsWith("55")) {
    prefixo = "+55 ";
    d = d.slice(2);
  }
  d = d.slice(0, 11);
  if (d.length === 0) return prefixo.trim();
  if (d.length <= 2) return `${prefixo}(${d}`;
  const ddd = d.slice(0, 2);
  const resto = d.slice(2);
  if (resto.length <= 4) return `${prefixo}(${ddd}) ${resto}`;
  const corte = resto.length === 9 ? 5 : 4;
  return `${prefixo}(${ddd}) ${resto.slice(0, corte)}-${resto.slice(corte)}`;
}

/** WhatsApp válido para o contrato: só dígitos, de 10 a 13. */
export const whatsappValido = (v: string) => {
  const d = somenteDigitos(v);
  return d.length >= 10 && d.length <= 13;
};

export const emailValido = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

/** Normaliza para busca sem acento e sem diferenciar maiúsculas. */
export const normalizar = (v: string) =>
  v.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

/**
 * Sugestões de cidade: primeiro as que começam com o texto (nomes mais curtos
 * antes, então "campi" sugere Campinas antes de Campina do Monte Alegre),
 * depois as que contêm o texto.
 */
export function filtrarCidades(cidades: readonly string[], busca: string, limite = 8): string[] {
  const q = normalizar(busca);
  if (!q) return [];
  const comeca: string[] = [];
  const contem: string[] = [];
  for (const c of cidades) {
    const n = normalizar(c);
    if (n.startsWith(q)) comeca.push(c);
    else if (contem.length < limite && n.includes(q)) contem.push(c);
  }
  comeca.sort((a, b) => a.length - b.length || a.localeCompare(b, "pt-BR"));
  return [...comeca, ...contem].slice(0, limite);
}

/** Devolve o nome oficial do município quando o texto bate sem acento/caixa. */
export function cidadeOficial(cidades: readonly string[], texto: string): string | undefined {
  const q = normalizar(texto);
  return cidades.find((c) => normalizar(c) === q);
}

/* ------------------------------------------------------------------ */
/* Validação dos campos (mensagens neutras, que dizem como resolver)   */
/* ------------------------------------------------------------------ */

export type Erros<K extends string> = Partial<Record<K, string>>;

export type NewsletterCampos = {
  nome: string;
  email: string;
  empresa: string;
  consentimento: boolean;
};

/**
 * `envio=false` é a validação de um campo ao sair dele (blur): não cobra a
 * caixa de consentimento nem a regra "e-mail OU WhatsApp", que só fazem
 * sentido quando a pessoa tenta enviar.
 */
export function validarNewsletter(
  v: NewsletterCampos,
  envio = true,
): Erros<keyof NewsletterCampos> {
  const e: Erros<keyof NewsletterCampos> = {};
  if (!v.nome.trim()) e.nome = "Informe seu nome.";
  else if (v.nome.trim().length > 120) e.nome = "Use até 120 caracteres.";
  if (!v.email.trim()) e.email = "Informe seu e-mail.";
  else if (!emailValido(v.email)) e.email = "Digite um e-mail como nome@empresa.com.br.";
  if (v.empresa.trim().length > 160) e.empresa = "Use até 160 caracteres.";
  if (envio && !v.consentimento) e.consentimento = "Marque a caixa para confirmar a inscrição.";
  return e;
}

export type LeadCampos = {
  nome: string;
  email: string;
  whatsapp: string;
  empresa: string;
  cargo: string;
  cidade: string;
  uf: string;
  multiunidade: boolean;
  outras_unidades: string;
  funcionarios: string;
  interesses: string[];
  mensagem: string;
  consentimento_contato: boolean;
};

export function validarLead(v: LeadCampos, envio = true): Erros<keyof LeadCampos> {
  const e: Erros<keyof LeadCampos> = {};
  if (!v.nome.trim()) e.nome = "Informe seu nome.";
  else if (v.nome.trim().length > 120) e.nome = "Use até 120 caracteres.";
  const temEmail = v.email.trim() !== "";
  const temWhats = somenteDigitos(v.whatsapp) !== "";
  if (temEmail && !emailValido(v.email)) e.email = "Digite um e-mail como nome@empresa.com.br.";
  if (temWhats && !whatsappValido(v.whatsapp))
    e.whatsapp = "Digite o número com DDD, como (11) 98765-4321.";
  if (envio && !temEmail && !temWhats) {
    e.email = "Informe um e-mail ou um WhatsApp para o retorno.";
    e.whatsapp = "Informe um WhatsApp ou um e-mail para o retorno.";
  }
  if (!/^[A-Z]{2}$/.test(v.uf)) e.uf = "Escolha o estado.";
  if (!v.cidade.trim()) e.cidade = "Informe a cidade.";
  else if (v.cidade.trim().length > 120) e.cidade = "Use até 120 caracteres.";
  if (v.multiunidade && v.outras_unidades.length > 500)
    e.outras_unidades = "Use até 500 caracteres.";
  if (v.mensagem.length > 3000) e.mensagem = "Use até 3.000 caracteres.";
  if (envio && !v.consentimento_contato)
    e.consentimento_contato = "Marque a caixa para que possamos falar com você.";
  return e;
}

/** Divide o termo em [antes, "Política de Privacidade", depois] para exibir o link sem alterar o texto. */
export function partesDoTermo(texto: string): [string, string, string] {
  const alvo = "Política de Privacidade";
  const i = texto.indexOf(alvo);
  if (i < 0) return [texto, "", ""];
  return [texto.slice(0, i), alvo, texto.slice(i + alvo.length)];
}

export type OrigemLead = "site_contato" | "site_newsletter" | "site_formulario";

/** Converte os campos do formulário no corpo aceito por `criarLeadSite` (sem campos vazios). */
export function montarLead(
  v: LeadCampos,
  origem: OrigemLead,
  extras: { pagina?: string; porte_detalhado?: string; website?: string } = {},
) {
  const t = (s: string) => {
    const r = s.trim();
    return r === "" ? undefined : r;
  };
  const whatsapp = somenteDigitos(v.whatsapp);
  const funcionarios = FAIXAS_FUNCIONARIOS.some((f) => f.value === v.funcionarios)
    ? (v.funcionarios as FaixaFuncionarios)
    : undefined;
  const interesses = v.interesses.filter((i): i is Interesse =>
    INTERESSES.some((x) => x.value === i),
  );
  return {
    origem,
    nome: v.nome.trim(),
    email: t(v.email),
    whatsapp: whatsapp === "" ? undefined : whatsapp,
    empresa: t(v.empresa),
    cargo: t(v.cargo),
    cidade: v.cidade.trim(),
    uf: v.uf,
    multiunidade: v.multiunidade,
    outras_unidades: v.multiunidade ? t(v.outras_unidades) : undefined,
    funcionarios,
    interesses: interesses.length ? interesses : undefined,
    mensagem: t(v.mensagem),
    consentimento_contato: true as const,
    pagina: extras.pagina,
    porte_detalhado: extras.porte_detalhado,
    website: extras.website ? extras.website : undefined,
  };
}

/** Propostas exigem porte; interessados em franquia não precisam ter equipe. */
export function validarContatoSite(v: LeadCampos & { porte: string }, envio = true, franquia = false): Erros<keyof (LeadCampos & { porte: string; unidade: string })> {
  const erros: Erros<keyof (LeadCampos & { porte: string; unidade: string })> = validarLead(v, envio);
  if (!franquia && !v.porte) erros.porte = "Escolha o porte da empresa.";
  if (v.empresa.length > 160) erros.empresa = "Use até 160 caracteres.";
  if (v.email.length > 254) erros.email = "Use até 254 caracteres.";
  return erros;
}

/** Interesse do OrkeSSTra que corresponde a cada serviço do site (link "Pedir proposta" já vem marcado). */
export const INTERESSE_DO_SERVICO: Record<string, Interesse> = {
  medicina: "exames",
  seguranca: "pgr_pcmso",
  treinamentos: "treinamentos",
  online: "treinamentos",
  assessoria: "assessoria",
};

/** A API não tem campo de unidade: ela vai na primeira linha da mensagem, para o lead chegar identificado. */
export function mensagemComUnidade(mensagem: string, unidade: string) {
  return unidade ? `Unidade escolhida: ${unidade}.\n${mensagem.trim()}`.trim() : mensagem;
}

export function mensagemDeFranquia(mensagem: string) {
  return `Interesse em franquia do Grupo Altamed.\n${mensagem.trim()}`.trim();
}

export function ehPaginaFranquia(pagina?: string) {
  return pagina?.split(/[?#]/)[0] === "/seja-um-franqueado";
}
