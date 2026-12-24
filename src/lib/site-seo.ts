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
// endereco e horario: preencha aqui e eles aparecem na página da cidade, no botão "Abrir no mapa" e nos dados
// para o Google. Vazio = o site não mostra (nunca inventar): a página oferece pedir pelo WhatsApp.
// Fotos: src/assets/unidades/<id>.jpg. Ao trocar a ilustração pela foto real (mesmo nome de arquivo),
// mude fotoReal para true: some a legenda "Imagem ilustrativa".
export const units = [
  {
    id: "campinas",
    pagina: "/unidades/campinas",
    endereco: "Rua Álvaro Muller, 506, Vila Itapura" as string,
    horario: "" as string,
    fotoReal: false,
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
    pagina: "/unidades/sao-paulo",
    endereco: "Av. Rebouças, 353, conjunto 53, Cerqueira César" as string,
    horario: "" as string,
    fotoReal: false,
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
    pagina: "/unidades/valinhos",
    endereco: "Rua Doutor Aníbal Lélis de Miranda, 35, Vila Embaré" as string,
    horario: "" as string,
    fotoReal: false,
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
    pagina: "/unidades/blumenau",
    endereco: "" as string,
    horario: "" as string,
    fotoReal: false,
    city: "Blumenau",
    uf: "SC",
    tipo: "atendimento",
    papel: "Unidade de atendimento",
    resumo: "Exames ocupacionais e apoio às empresas de Santa Catarina, no mesmo local da base de tecnologia.",
    display: "(11) 99788-6286",
    tel: "+5511997886286",
  },
  {
    id: "blumenau-tecnologia",
    pagina: "/unidades/blumenau",
    endereco: "" as string,
    horario: "" as string,
    fotoReal: false,
    city: "Blumenau",
    uf: "SC",
    tipo: "tecnologia",
    papel: "Base de Operações de Tecnologia",
    resumo: "Cuida das operações de tecnologia do grupo, no mesmo local da unidade de atendimento.",
    display: "(11) 99788-6286",
    tel: "+5511997886286",
  },
] as const;

// Plataforma de cursos online (EAD)
export const EAD_URL = "https://grupoaltamed.formaedu.com.br/page/13/";

// Acessos para clientes (botão "Área do cliente" no topo e no rodapé)
export const ACESSOS_CLIENTE = [
  { nome: "SOC", descricao: "Sistema de gestão de saúde ocupacional", url: "https://sistema.soc.com.br/WebSoc/" },
  { nome: "OrkeSSTra", descricao: "Plataforma de gestão de SST para clientes", url: "https://orkesstra.app.br" },
  { nome: "Cursos Online (EAD)", descricao: "Plataforma de treinamentos a distância", url: EAD_URL },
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
        url: `${SITE_URL}${u.pagina}`,
        telephone: u.tel,
        ...(u.horario ? { openingHours: u.horario } : {}),
        address: {
          "@type": "PostalAddress",
          ...(u.endereco ? { streetAddress: u.endereco } : {}),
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
