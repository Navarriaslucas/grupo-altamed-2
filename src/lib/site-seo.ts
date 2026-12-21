/**
 * Dados e regras puras do site que não dependem de React: domínio, unidades
 * próprias (telefones), contadores do "Quem somos" e JSON-LD (SEO local).
 * Sem aliases "@/" para rodar também em scripts/testar-site-forms.mjs.
 */

// Domínio oficial usado no canonical, no og:url e no JSON-LD. CONFIRME com a Altamed antes de publicar.
export const SITE_URL = "https://grupoaltamed.com.br";
export const INSTAGRAM_URL = "https://www.instagram.com/grupoaltamed";

// Plataforma de vagas (Trabalhe Conosco). Vazio = o item mostra o aviso "ainda não está disponível".
// Vazio = "Trabalhe Conosco" mostra o aviso "ainda não está disponível" (como estava desde 28/10).
// Mantido travado de propósito: a plataforma ainda não está pronta. Para ligar, use "https://vagasgrupoaltamed.lovable.app".
export const VAGAS_URL = "";

// Unidades próprias: fonte única para telefones (contato, rodapé, página Unidades e JSON-LD).
// "atendimento" = unidade que recebe empresas e colaboradores; "tecnologia" = base de sistemas do grupo.
// ATENÇÃO: Blumenau substituiu Barra Bonita; o telefone ainda é o anterior até a Altamed informar o novo.
export const units = [
  {
    id: "campinas",
    city: "Campinas",
    uf: "SP",
    tipo: "atendimento",
    papel: "Unidade de atendimento",
    resumo: "Exames ocupacionais e apoio às empresas da região.",
    display: "(19) 2515-4878",
    tel: "+551925154878",
  },
  {
    id: "sao-paulo",
    city: "São Paulo",
    uf: "SP",
    tipo: "atendimento",
    papel: "Unidade de atendimento",
    resumo: "Exames ocupacionais e apoio às empresas da capital e região.",
    display: "(11) 98392-7335",
    tel: "+5511983927335",
  },
  {
    id: "valinhos",
    city: "Valinhos",
    uf: "SP",
    tipo: "atendimento",
    papel: "Unidade de atendimento",
    resumo: "Exames ocupacionais e apoio às empresas da região.",
    display: "(19) 3517-9797",
    tel: "+551935179797",
  },
  {
    id: "blumenau-atendimento",
    city: "Blumenau",
    uf: "SC",
    tipo: "atendimento",
    papel: "Unidade de atendimento",
    resumo: "Operação de atendimento do Grupo Altamed em Blumenau, no mesmo local da Base de Operações de Tecnologia.",
    display: "(14) 98807-4628",
    tel: "+5514988074628",
  },
  {
    id: "blumenau-tecnologia",
    city: "Blumenau",
    uf: "SC",
    tipo: "tecnologia",
    papel: "Base de Operações de Tecnologia",
    resumo: "Operação de tecnologia do grupo, no mesmo local da Unidade Blumenau de atendimento.",
    display: "(14) 98807-4628",
    tel: "+5514988074628",
  },
] as const;

// Acessos para clientes (botão "Área do cliente" no topo e no rodapé)
export const ACESSOS_CLIENTE = [
  { nome: "SOC", descricao: "Sistema de gestão de saúde ocupacional", url: "https://sistema.soc.com.br/WebSoc/" },
  { nome: "OrkeSSTra", descricao: "Plataforma de gestão de SST para clientes", url: "https://orkesstra.app.br" },
] as const;

/** Título, descrição, Open Graph e canonical de uma página (use no head() da rota). */
export function cabecalhoDaPagina(titulo: string, descricao: string, caminho: string) {
  return {
    meta: [
      { title: titulo },
      { name: "description", content: descricao },
      { property: "og:title", content: titulo },
      { property: "og:description", content: descricao },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}${caminho}` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}${caminho}` }],
  };
}

/**
 * srcset para imagens do CDN do Lovable (`/__l5e/assets-v1/...`): o CDN redimensiona com `?w=` e entrega
 * AVIF/WebP conforme o navegador. Use larguras menores ou iguais à da imagem original.
 */
export const srcSetCdn = (url: string, larguras: readonly number[]) =>
  larguras.map((w) => `${url}?w=${w} ${w}w`).join(", ");

/** Milhar com ponto (1000 → "1.000"), igual no servidor e no navegador (sem depender de ICU). */
export const formatarNumero = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

/** Valor do contador: `progresso` de 0 a 1 (easing cúbico de saída). Em 1 é exatamente o alvo. */
export function valorDoContador(alvo: number, progresso: number): number {
  const p = Math.min(1, Math.max(0, progresso));
  return Math.round(alvo * (1 - Math.pow(1 - p, 3)));
}

/** JSON-LD: Organization + um LocalBusiness por unidade (só dados que já estão no site). */
export function montarJsonLd(logoUrl: string) {
  const orgId = `${SITE_URL}/#organizacao`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: "Grupo Altamed",
        url: `${SITE_URL}/`,
        logo: logoUrl,
        description:
          "Saúde Ocupacional, Segurança do Trabalho, treinamentos e gestão de SST integrada ao eSocial para empresas em todo o Brasil.",
        sameAs: [INSTAGRAM_URL],
      },
      ...units.map((u) => ({
        "@type": "LocalBusiness",
        "@id": `${SITE_URL}/#unidade-${u.id}`,
        name: `Grupo Altamed — ${u.city} — ${u.papel}`,
        url: `${SITE_URL}/`,
        telephone: u.tel,
        address: {
          "@type": "PostalAddress",
          addressLocality: u.city,
          addressRegion: u.uf,
          addressCountry: "BR",
        },
        areaServed: "BR",
        parentOrganization: { "@id": orgId },
      })),
    ],
  };
}

/** Serializa para <script type="application/ld+json"> sem permitir fechar a tag (escapa "<"). */
export const jsonLdParaScript = (dados: unknown) => JSON.stringify(dados).replace(/</g, "\\u003c");
