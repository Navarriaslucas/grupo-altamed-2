import { createFileRoute } from "@tanstack/react-router";
import { ContatoForm } from "@/components/forms/ContatoForm";
import { NewsletterArea } from "@/components/forms/NewsletterArea";
import { InstagramPosts } from "@/components/InstagramPosts";
import { SetoresPainel } from "@/components/SetoresPainel";
import { ServicosPainel } from "@/components/ServicosPainel";
import { FaqSst } from "@/components/FaqSst";
import { Bell, Bot, CalendarCheck, UserPlus } from "lucide-react";
import betoImg from "../assets/beto-assistente.webp";
import { SstExplica } from "@/components/SstExplica";
import { TextoRotativo } from "@/components/TextoRotativo";
import {
  formatarNumero,
  jsonLdParaScript,
  montarJsonLd,
  SITE_URL,
  srcSetCdn,
  units,
  valorDoContador,
  VAGAS_URL,
} from "@/lib/site-seo";
/**
 * Página institucional do Grupo Altamed (rota "/").
 * Página única com seções ancoradas: Início, Quem Somos, Cobertura (mapa),
 * Serviços, Propósito, Diferenciais, Unidade Móvel, Blog, Newsletter, Parceiros e Contato.
 * Os estilos ficam em src/styles.css (classes comentadas por seção).
 */
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { LegalCenter, type LegalDoc } from "@/components/LegalCenter";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { BRAZIL_VIEWBOX, brazilStates } from "@/lib/brazil-states";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Check,
  ClipboardCheck,
  Computer,
  Eye,
  Factory,
  GraduationCap,
  Handshake,
  HeartHandshake,
  HardHat,
  HeartPulse,
  Instagram,
  Laptop,
  Leaf,
  Mail,
  Menu,
  MessageCircle,
  Network,
  Scale,
  ShoppingCart,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Target,
  TrendingUp,
  Truck,
  Users,
  X,
  MapPin,
  Globe2,
  FileText,
  Activity,
  Award,
  BookOpen,
  Lock,
  Map,
  ShieldAlert,
  FileCheck2,
  Briefcase,
  Pickaxe,
  Zap,
  Pill,
  UtensilsCrossed,
  Hotel,
  Ship,
  Car,
  Clock3,
} from "lucide-react";

import logoAsset from "../assets/altamed-logo.png.asset.json";
import whiteLogoAsset from "../assets/altamed-logo-branca-real.png.asset.json";
import fieldPhoto from "../assets/treinamento-campo.webp.asset.json";
import classroomPhoto from "../assets/treinamento-sala.webp.asset.json";
import esocialPhoto from "../assets/gestao-esocial.webp.asset.json";
import safetyPhoto from "../assets/seguranca-capacete.webp.asset.json";
import protectionPhoto from "../assets/protecao-trabalho.webp.asset.json";
import mobileUnitAsset from "../assets/altamed-unidade-movel-nova.png.asset.json";

/**
 * Número que conta de 0 até o valor final quando entra na tela
 * (usado nos destaques de anos, empresas e colaboradores).
 * Começa no valor REAL: o HTML do servidor (buscadores, prévias de link, leitores
 * de tela, sem JavaScript) já traz o número certo. A animação só roda depois da
 * hidratação e é dispensada com "reduzir movimento".
 */
function useAnimatedNumber(target: number, duration = 1800) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [value, setValue] = useState(target);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let started = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (started || !entries.some((entry) => entry.isIntersecting)) return;
        started = true;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          setValue(valorDoContador(target, progress));
          if (progress < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target, duration]);
  return { ref, value };
}

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Grupo Altamed | Saúde Ocupacional e Segurança do Trabalho" },
      { property: "og:title", content: "Grupo Altamed | Saúde Ocupacional e Segurança do Trabalho" },
      {
        property: "og:description",
        content: "Medicina do Trabalho, Segurança, treinamentos e gestão de SST para mais de 1.000 empresas no Brasil.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "description",
        content:
          "Soluções completas em Saúde Ocupacional, Segurança do Trabalho e gestão de SST para mais de 1.000 empresas em todo o Brasil.",
      },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
    // Dados estruturados (SEO local): Organization + uma unidade por cidade (src/lib/site-seo.ts)
    scripts: [
      {
        type: "application/ld+json",
        children: jsonLdParaScript(montarJsonLd(`${SITE_URL}${logoAsset.url}`)),
      },
    ],
  }),
  component: Index,
});

const whatsappNumber = "5511983927335";
const whatsappSul = "5511997886286";
// Trabalhe Conosco (menu e rodapé): link da plataforma de vagas (VAGAS_URL em src/lib/site-seo.ts);
// sem URL, vira botão que mostra o aviso abaixo (nunca href="#").
const avisoTrabalheConosco = () =>
  toast.info("Esta opção ainda não está disponível.", {
    description: "Em breve você poderá se candidatar às nossas vagas por aqui.",
  });

function TrabalheConosco({ className, size, onClick }: { className: string; size: number; onClick?: () => void }) {
  const conteudo = (
    <>
      <Briefcase size={size} /> Trabalhe Conosco
    </>
  );
  if (VAGAS_URL) {
    return (
      <a href={VAGAS_URL} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
        {conteudo}
      </a>
    );
  }
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        onClick?.();
        avisoTrabalheConosco();
      }}
    >
      {conteudo}
    </button>
  );
}

// Resumo de uma linha e "para quem é" de cada serviço, para os cartões de escolha e o painel.
const serviceResumo: Record<string, { linha: string; paraQuem: string }> = {
  medicina: {
    linha: "Exames, ASO e acompanhamento médico",
    paraQuem: "Empresas que precisam de exames admissionais, periódicos e demissionais em dia.",
  },
  seguranca: {
    linha: "Programas, laudos e prevenção de riscos",
    paraQuem: "Empresas que precisam de PGR, PCMSO, laudos e adequação às NRs.",
  },
  treinamentos: {
    linha: "Capacitações obrigatórias das NRs",
    paraQuem: "Equipes que precisam de certificados válidos para trabalhar com segurança.",
  },
  online: {
    linha: "Cursos para fazer no seu ritmo",
    paraQuem: "Quem quer capacitar muita gente sem tirar todos da operação ao mesmo tempo.",
  },
  assessoria: {
    linha: "Gestão contínua e eSocial",
    paraQuem: "RH e DP que querem uma equipe cuidando de toda a rotina de SST.",
  },
};

const serviceTabs = [
  {
    id: "medicina",
    short: "Medicina",
    title: "Medicina do Trabalho",
    subtitle: "Prevenção, exames e acompanhamento médico especializado",
    intro:
      "Cuidado preventivo e acompanhamento médico completo para proteger seus colaboradores, reduzir o absenteísmo e manter sua empresa em conformidade com a legislação.",
    icon: Stethoscope,
    image: protectionPhoto.url,
    cards: [
      {
        title: "Exames Ocupacionais",
        desc: "Admissional, periódico, demissional e retorno ao trabalho.",
        icon: Activity,
      },
      {
        title: "PCMSO Estruturado",
        desc: "Programas médicos desenvolvidos sob medida para a sua operação.",
        icon: FileText,
      },
      {
        title: "Atendimento In Loco",
        desc: "Realização de exames médicos diretamente na sua empresa.",
        icon: Stethoscope,
      },
    ],
  },
  {
    id: "seguranca",
    short: "Segurança",
    title: "Segurança do Trabalho",
    subtitle: "Mitigação de riscos e adequação às Normas Regulamentadoras",
    intro:
      "Identificamos, controlamos e eliminamos os riscos ocupacionais do seu ambiente laboral, reduzindo a exposição da sua empresa a passivos trabalhistas.",
    icon: HardHat,
    image: safetyPhoto.url,
    cards: [
      { title: "PGR (NR-01)", desc: "Gerenciamento completo de perigos e inventário de riscos.", icon: ShieldCheck },
      { title: "Laudos Técnicos", desc: "LTCAT, PPP, AET e laudos de insalubridade/periculosidade.", icon: FileText },
      {
        title: "Gestão de EPIs",
        desc: "Fichas de controle, ordens de serviço e treinamento de uso correto.",
        icon: Check,
      },
    ],
  },
  {
    id: "treinamentos",
    short: "Treinamentos",
    title: "Treinamentos de Segurança",
    subtitle: "Capacitação prática e teórica com certificação oficial",
    intro:
      "Instrutores especializados que combinam teoria e vivência prática de campo para equipes preparadas e conscientes em todo o Brasil.",
    icon: GraduationCap,
    image: fieldPhoto.url,
    cards: [
      {
        title: "Instrutores Especializados",
        desc: "Profissionais com vasta experiência prática no setor.",
        icon: Award,
      },
      {
        title: "Treinamentos In Company",
        desc: "Capacitação realizada no próprio espaço da sua empresa.",
        icon: Building2,
      },
      // ATENÇÃO: "ARTs" foi removido do texto. Confirme com a Altamed se a ART é emitida junto ao certificado.
      { title: "Certificação Válida", desc: "Emissão de certificados em conformidade com as NRs.", icon: Check },
    ],
  },
  {
    id: "online",
    short: "Cursos online",
    title: "Cursos Online",
    subtitle: "Plataforma digital 24h para aprendizado flexível",
    intro:
      "Sistema EAD completo disponível 24 horas por dia para capacitar equipes de qualquer lugar, com controle automatizado de vencimentos.",
    icon: Laptop,
    image: classroomPhoto.url,
    cards: [
      { title: "Reciclagens de NRs", desc: "Cursos regulamentadores atualizados e dinâmicos.", icon: BookOpen },
      { title: "Liderança e Gestão", desc: "Desenvolvimento de competências corporativas.", icon: Users },
      { title: "Pacote Office e Negócios", desc: "Cursos complementares para alta produtividade.", icon: Computer },
    ],
    buttonText: "Acessar Plataforma EAD",
    buttonLink: "https://grupoaltamed.formaedu.com.br/page/13/",
  },
  {
    id: "assessoria",
    short: "Assessoria",
    title: "Assessoria em SST",
    subtitle: "Gestão inteligente integrada 100% ao eSocial",
    intro:
      "Suporte técnico consultivo contínuo para apoiar a conformidade legal, a organização documental e o preparo para fiscalizações.",
    icon: ClipboardCheck,
    image: esocialPhoto.url,
    cards: [
      {
        title: "Consultoria Contínua",
        desc: "Acompanhamento dedicado por engenheiros e médicos do trabalho.",
        icon: ShieldCheck,
      },
      { title: "Envios ao eSocial", desc: "Transmissão correta dos eventos S-2210, S-2220 e S-2240.", icon: Network },
      {
        title: "Auditoria Documental",
        desc: "Redução do risco de multas e apoio à adequação à legislação.",
        icon: Check,
      },
    ],
  },
] as const;

const differentiators: Array<[typeof HeartPulse, string, string]> = [
  [
    HeartPulse,
    "Atendimento Personalizado",
    "Um atendimento próximo, pensado para as necessidades e a rotina da sua empresa.",
  ],
  [
    Handshake,
    "Rede de Parceiros e Benefícios",
    "Uma rede de apoio que amplia o acesso a soluções de saúde e segurança.",
  ],
  [
    Users,
    "Equipe Multidisciplinar e Especializada",
    "Diferentes especialidades atuando juntas para cuidar de pessoas e processos.",
  ],
  [Building2, "Comprometimento com as Empresas", "Parceria contínua para acompanhar os desafios da sua operação."],
  [Sparkles, "Inovação em Tecnologia", "Gestão online integrada ao eSocial para uma rotina mais ágil."],
  [Stethoscope, "Exames In Company", "Mais praticidade para realizar exames ocupacionais no seu ambiente de trabalho."],
  [Scale, "Conformidade com a Lei", "Apoio técnico para manter as obrigações de SST em dia."],
  [ShieldCheck, "Soluções Completas em SST", "Medicina, segurança, treinamento e assessoria em uma atuação integrada."],
] as const;


/**
 * Setores de empresas atendidas (áreas de atuação), exibidos na seção
 * "Quem confia". Ícones ilustram cada segmento sem citar clientes pelo nome.
 */
// Cada setor abre um card explicando as necessidades de SST do segmento
const sectors = [
  {
    icon: Factory,
    label: "Indústrias",
    description:
      "Operações industriais reúnem muitos setores, cada um com riscos próprios: ruído, calor, máquinas, agentes químicos e esforço físico. O desafio é manter o PGR realmente atualizado por setor e garantir que ele conversa com o PCMSO e com o S-2240. Também são essenciais a gestão de EPIs, a emissão rápida de CAT e os exames complementares por função. Sem isso, a empresa fica exposta a autuações e a passivos trabalhistas e previdenciários.",
  },
  {
    icon: Computer,
    label: "Empresas de Tecnologia",
    description:
      "Equipes de tecnologia trabalham muitas horas sentadas, frequentemente em regime remoto ou híbrido, com prazos intensos. Os principais riscos são ergonômicos e psicossociais, como sobrecarga, ansiedade e esgotamento. A gestão de SST precisa ser flexível para alcançar quem está fora do escritório, incluindo orientação ergonômica à distância. Com a atualização da NR-01, mapear riscos psicossociais passa a fazer parte do PGR.",
  },
  {
    icon: ShoppingCart,
    label: "Mercados e Varejo",
    description:
      "Redes de varejo têm muitas lojas pequenas, equipes grandes, alta rotatividade e trabalho em pé, com movimentação de cargas. Cada loja tem prazos próprios, e fica difícil garantir que todas estejam em dia. A necessidade principal é padronizar procedimentos entre filiais, ter visão consolidada e custo previsível por unidade. Exames de entrada e saída ágeis ajudam a não deixar vagas abertas por falta de documentação.",
  },
  {
    icon: Leaf,
    label: "Agronegócio",
    description:
      "O trabalho no campo envolve exposição a agrotóxicos, sol, ruído de máquinas, esforço físico e contratações sazonais. Fazendas ficam longe de clínicas, o que torna o deslocamento caro e faz os exames serem adiados. A NR-31 exige gestão de saúde e segurança adaptada à realidade rural. A solução passa por exames itinerantes na propriedade, controle da safra e centralização das contratações temporárias.",
  },
  {
    icon: Truck,
    label: "Logística e Transporte",
    description:
      "Motoristas, operadores de empilhadeira e equipes de armazém trabalham em movimento, com jornadas longas e risco de acidentes de trânsito. Os exames precisam respeitar as exigências da profissão, como a avaliação de aptidão e o exame toxicológico para motoristas profissionais. Com bases e filiais espalhadas, o maior problema é o controle de vencimentos e a padronização. Atendimento in loco e visão unificada reduzem o absenteísmo e evitam exames atrasados.",
  },
  {
    icon: HardHat,
    label: "Construção Civil",
    description:
      "Obras têm alta rotatividade, equipes temporárias, trabalho em altura, máquinas e muitas subcontratadas. Isso gera um volume grande de admissionais e demissionais, que precisam sair rápido para não atrasar o cronograma. O PGR deve ser feito por obra (NR-18), com controle de treinamentos e de aptidão para altura e espaço confinado. A visão consolidada de todas as frentes evita que um ASO vencido paralise uma equipe.",
  },
  {
    icon: HeartPulse,
    label: "Saúde",
    description:
      "Hospitais e serviços de saúde convivem com risco biológico, perfurocortantes, radiação, jornadas em plantão e forte carga emocional. A NR-32 exige programa de vacinação, protocolos para acidentes com material biológico e capacitação contínua. O monitoramento precisa ser rápido e bem documentado, principalmente após exposições. Há também atenção crescente à saúde mental dos profissionais, com risco de esgotamento.",
  },
  {
    icon: GraduationCap,
    label: "Educação",
    description:
      "Escolas e universidades reúnem professores, equipe administrativa, limpeza e manutenção, cada grupo com riscos distintos. Professores sofrem com problemas de voz, ergonomia e desgaste emocional, e muitas instituições ainda não têm gestão estruturada de SST. A necessidade é um programa único para toda a instituição, com atenção à saúde vocal e mental e à conformidade com o eSocial. Instituições com vários campi ainda precisam de gestão multiunidade.",
  },
  {
    icon: Pickaxe,
    label: "Mineração",
    description:
      "A mineração combina ambientes severos, exposição a poeira, ruído e vibração, trabalho subterrâneo ou em grandes estruturas e forte presença de terceirizados. A NR-22 exige programas específicos, e o monitoramento da saúde precisa acompanhar a função e o tempo de exposição. A empresa precisa de controle rigoroso de aptidão, de exames como espirometria e audiometria e de gestão integrada das contratadas. Documentação consistente também protege o trabalhador no PPP e na aposentadoria especial.",
  },
  {
    icon: Zap,
    label: "Energia e Utilities",
    description:
      "Eletricidade, trabalho em altura e atividades de emergência tornam este segmento de risco crítico. Profissionais que atuam com eletricidade (NR-10) precisam de aptidão e treinamentos válidos, e um ASO vencido pode impedir a escala. A empresa precisa de alertas de vencimento, exames específicos para atividades críticas e rastreabilidade completa. A equipe costuma ser distribuída por vários locais, o que exige gestão centralizada.",
  },
  {
    icon: UtensilsCrossed,
    label: "Alimentos e Bebidas",
    description:
      "Frigoríficos, laticínios e fábricas de bebidas combinam esforço repetitivo, frio ou calor, ambientes úmidos, ruído e ritmo intenso de produção. As lesões por movimentos repetitivos são um dos maiores motivos de afastamento, e a NR-36 é especialmente relevante para abate e processamento de carnes. Além disso, o setor tem exigências de higiene e controle de saúde dos manipuladores. Exames organizados por turno e programas de ergonomia mantêm a linha produzindo.",
  },
  {
    icon: Pill,
    label: "Farmacêutica e Química",
    description:
      "O segmento lida com agentes químicos, inflamáveis, áreas controladas e exigências sanitárias e regulatórias rigorosas. É preciso identificar e quantificar exposições, manter laudos coerentes e monitorar a saúde dos expostos com exames específicos. PGR, PCMSO e S-2240 precisam estar totalmente alinhados, porque qualquer divergência aparece em auditorias. A rastreabilidade documental é tão importante quanto o controle do risco em si.",
  },
  {
    icon: Hotel,
    label: "Hotéis e Turismo",
    description:
      "O segmento tem escalas irregulares, funcionários em pé por muitas horas, esforço físico em governança e cozinha, e forte sazonalidade. Na alta temporada, há contratações em massa que precisam de exames rápidos. Também há riscos de queimaduras, cortes e ergonomia nas áreas operacionais. Um controle simples e centralizado da equipe evita que a sazonalidade vire desorganização documental.",
  },
  {
    icon: Briefcase,
    label: "Serviços Corporativos",
    description:
      "Em ambientes administrativos, os riscos parecem pequenos e por isso são negligenciados, mas ergonomia, estresse e metas pressionam a saúde. Quando ninguém acompanha, os problemas só aparecem em afastamentos e atestados. A empresa precisa de avaliação ergonômica (NR-17), programas preventivos e indicadores simples para a gestão. Um bom programa reduz o absenteísmo e fortalece a imagem do empregador.",
  },
  {
    icon: Ship,
    label: "Portos e Terminais",
    description:
      "A operação portuária funciona 24 horas, em turnos variados, com exposição a ruído, cargas pesadas, trabalho em altura e produtos perigosos. Há ainda uma mistura de trabalhadores próprios, avulsos e terceirizados, o que complica o controle documental. A necessidade principal é atender a saúde ocupacional sem interromper a operação, preferencialmente no próprio terminal e por turno. Também é importante manter dados consistentes para o eSocial e para fiscalizações.",
  },
  {
    icon: Car,
    label: "Automotivo",
    description:
      "Linhas de montagem e fábricas de autopeças concentram ruído, movimentos repetitivos, máquinas e produtos químicos. A NR-12 e a ergonomia são pontos de atenção constantes, e a linha de produção não pode parar para os colaboradores irem a clínicas. Audiometria, avaliações ergonômicas e exames periódicos feitos na planta reduzem o tempo fora do posto. Indicadores por setor ajudam a antecipar afastamentos.",
  },
  {
    icon: Stethoscope,
    label: "Redes de Clínicas",
    description:
      "Redes crescem com várias unidades, cada uma com sua rotina, e muitas vezes com controles feitos em planilhas separadas. Isso dificulta enxergar a situação real de toda a rede e padronizar procedimentos. A necessidade central é gestão multiunidade, com indicadores comparáveis entre clínicas e controle de vencimentos. Como são ambientes de saúde, valem também as exigências de risco biológico e vacinação.",
  },
  {
    icon: Network,
    label: "Telecomunicações",
    description:
      "O segmento tem dois mundos: o atendimento e o administrativo, com riscos ergonômicos e psicossociais, e as equipes de campo, que trabalham com eletricidade, altura e trânsito. Cada perfil precisa de um PGR e de exames compatíveis com sua função. Gerenciar tudo em uma única plataforma evita lacunas entre as áreas. Os treinamentos de altura e eletricidade (NR-35 e NR-10) exigem controle constante de validade.",
  },
  {
    icon: Laptop,
    label: "Call Centers e BPO",
    description:
      "A operação convive com rotatividade alta, o que significa um fluxo enorme de exames admissionais e demissionais. Além disso, há risco ergonômico, desgaste vocal, e pressão por metas e contato com clientes difíceis, que pesam na saúde mental. O Anexo II da NR-17 traz exigências específicas, como pausas e organização do trabalho. A empresa precisa de ASOs rápidos, controle de pausas e acompanhamento dos riscos psicossociais.",
  },
  {
    icon: Scale,
    label: "Escritórios e Jurídico",
    description:
      "Advogados e equipes de apoio têm jornadas longas, prazos rígidos e alta pressão, com atenção quase nula à postura e à pausa. O resultado são dores musculares, estresse crônico e queda de produtividade. As necessidades incluem avaliação ergonômica, acompanhamento da saúde e documentação em dia. Em escritórios menores, a dificuldade é ter uma rotina de SST sem estrutura interna dedicada.",
  },
] as const;

const operationalRegions = [
  {
    id: "sudeste",
    short: "Sudeste",
    name: "Região Sudeste · unidades próprias em SP",
    description:
      "Unidades próprias de atendimento em Campinas, São Paulo, Valinhos e Barra Bonita, com exames in company e gestão completa.",
    highlights: ["Campinas - SP", "São Paulo - SP", "Valinhos - SP", "Barra Bonita - SP"],
    status: "Unidades próprias em SP · rede credenciada na região",
  },
  {
    id: "sul",
    short: "Sul",
    name: "Região Sul",
    description:
      "Rede credenciada de alta performance e suporte técnico em conformidade com as normas regulamentadoras.",
    highlights: ["Paraná", "Santa Catarina", "Rio Grande do Sul"],
    status: "Rede Credenciada Nacional",
  },
  {
    id: "centro-oeste",
    short: "Centro-Oeste",
    name: "Região Centro-Oeste",
    description:
      "Cobertura especializada para agronegócio, indústrias e corporativo com exames ocupacionais e eSocial.",
    highlights: ["Goiás", "Mato Grosso", "Mato Grosso do Sul", "Distrito Federal"],
    status: "Rede Credenciada Nacional",
  },
  {
    id: "nordeste",
    short: "Nordeste",
    name: "Região Nordeste",
    description:
      "Parceiros estratégicos e clínicas credenciadas cobrindo os principais polos industriais e comerciais.",
    highlights: ["Bahia", "Pernambuco", "Ceará", "Demais estados"],
    status: "Rede Credenciada Nacional",
  },
  {
    id: "norte",
    short: "Norte",
    name: "Região Norte",
    description: "Logística integrada de SST e exames ocupacionais para grandes frentes operacionais na região.",
    highlights: ["Amazonas", "Pará", "Demais estados"],
    status: "Rede Credenciada Nacional",
  },
];

function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#inicio" className={`brand ${light ? "brand-light" : ""}`} aria-label="Grupo Altamed — início">
      <img
        src={light ? whiteLogoAsset.url : logoAsset.url}
        srcSet={srcSetCdn(light ? whiteLogoAsset.url : logoAsset.url, light ? [230, 458] : [380, 760, 1516])}
        sizes={light ? "210px" : "(max-width: 600px) 150px, 188px"}
        alt="Grupo Altamed Saúde Ocupacional"
        width={light ? 458 : 1516}
        height={light ? 112 : 338}
        decoding="async"
      />
    </a>
  );
}

/**
 * Revela as seções com uma transição suave conforme o usuário rola a página.
 * Adiciona a classe `is-visible` em todo elemento `.section-reveal` quando ele
 * entra na tela. Usuários com "reduzir movimento" veem tudo imediatamente (CSS).
 */
function useSectionReveal() {
  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>(".section-reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function Index() {
  // Estado da interface
  const [menuOpen, setMenuOpen] = useState(false); // menu mobile aberto/fechado
  const [legalDoc, setLegalDoc] = useState<LegalDoc | null>(null); // política aberta
  const [cookieBannerSignal, setCookieBannerSignal] = useState(0); // reabre banner de cookies
  const [activeService, setActiveService] = useState("medicina"); // aba de serviço ativa
  const anosCounter = useAnimatedNumber(22);
  const empresasCounter = useAnimatedNumber(1000);
  const colaboradoresCounter = useAnimatedNumber(45);
  const [selectedRegion, setSelectedRegion] = useState(operationalRegions[0]!); // região do mapa
  const [hoveredState, setHoveredState] = useState<string | null>(null); // estado sob o mouse
  const [selectedStateUf, setSelectedStateUf] = useState<string | null>(null); // estado clicado no mapa

  useSectionReveal();

  // Recolhe o botão flutuante de WhatsApp enquanto a newsletter ou o contato estão na tela
  // (ele cobria campos e botões dos formulários no celular)
  const [floatRecolhido, setFloatRecolhido] = useState(false);
  useEffect(() => {
    const alvos = ["contato", "newsletter"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (!alvos.length || typeof IntersectionObserver === "undefined") return;
    const visiveis = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visiveis.add(e.target) : visiveis.delete(e.target)));
        setFloatRecolhido(visiveis.size > 0);
      },
      { threshold: 0.1 },
    );
    alvos.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Fecha o menu mobile com a tecla Esc
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const selectedService = serviceTabs.find((item) => item.id === activeService) ?? serviceTabs[0];

  // Seleciona região + estado ao clicar (ou usar Enter/Espaço) em um estado do mapa
  const selectState = (state: (typeof brazilStates)[number]) => {
    setSelectedRegion(operationalRegions.find((r) => r.id === state.region) ?? operationalRegions[0]!);
    setSelectedStateUf(state.uf);
  };

  const selectedStateInfo = selectedStateUf ? brazilStates.find((s) => s.uf === selectedStateUf) ?? null : null;

  // Texto do rodapé do mapa: SP tem unidades próprias, os demais estados rede credenciada
  const hoveredInfo = hoveredState ? brazilStates.find((s) => s.uf === hoveredState) : null;
  const mapFootnote = hoveredInfo
    ? `${hoveredInfo.name} — ${
        hoveredInfo.uf === "SP" ? "unidades próprias e rede credenciada" : "atendimento por rede credenciada"
      }`
    : "27 estados atendidos · selecione uma região ou um estado";

  // Navegação por setas entre as abas de serviço (padrão ARIA tabs)
  const handleTabKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const current = serviceTabs.findIndex((t) => t.id === activeService);
    let next = current;
    if (event.key === "ArrowRight") next = (current + 1) % serviceTabs.length;
    if (event.key === "ArrowLeft") next = (current - 1 + serviceTabs.length) % serviceTabs.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = serviceTabs.length - 1;
    const nextId = serviceTabs[next]!.id;
    setActiveService(nextId);
    document.getElementById(`tab-${nextId}`)?.focus();
  };

  const abrirPolitica = () => setLegalDoc("privacidade");

  return (
    <>
    <main id="inicio" className="altamed-main">
      {/* HEADER */}
      <header className="site-header">
        <div className="container header-inner">
          <Logo />
          <nav id="main-nav" className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Navegação principal">
            <a href="#inicio" className="nav-hide-mid" onClick={() => setMenuOpen(false)}>
              Início
            </a>
            <a href="#quem-somos" onClick={() => setMenuOpen(false)}>
              Sobre Nós
            </a>
            <a href="#sst" onClick={() => setMenuOpen(false)}>
              O que é SST
            </a>
            <a href="#servicos" onClick={() => setMenuOpen(false)}>
              Soluções
            </a>
            <a href="#diferenciais" onClick={() => setMenuOpen(false)}>
              Diferenciais
            </a>
            <a href="#setores" onClick={() => setMenuOpen(false)}>
              Setores
            </a>
            <a href="#contato" onClick={() => setMenuOpen(false)}>
              Contato
            </a>
            <a href="#newsletter" onClick={() => setMenuOpen(false)}>
              Newsletter
            </a>
            <TrabalheConosco className="nav-work-link" size={15} onClick={() => setMenuOpen(false)} />
          </nav>

          <div className="header-cta-wrapper">
            <a
              className="button button-small header-cta"
              href="#contato"
              onClick={() => setMenuOpen(false)}
            >
              Solicitar proposta <ArrowRight size={16} />
            </a>
          </div>
          <Button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            aria-controls="main-nav"
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </header>

      {/* ABERTURA — fotografia de treinamento, marca e entregas concretas */}
      <section className="hero" aria-labelledby="hero-title">
        <img
          src={fieldPhoto.url}
          srcSet={srcSetCdn(fieldPhoto.url, [500, 800, 1000])}
          sizes="(max-width: 900px) 100vw, 62vw"
          alt="Grupo de profissionais em treinamento de segurança no ambiente industrial"
          width={1000}
          height={668}
          fetchPriority="high"
          decoding="async"
        />
        <div className="hero-shade" />
        <div className="container hero-content">
          <div className="hero-copy">
            <p className="eyebrow">
              <span /> Medicina · Segurança · Treinamentos
            </p>
            <h1 id="hero-title">
              Grupo Altamed.
              <br />
              <em>Saúde e segurança</em> para quem faz sua empresa acontecer.
            </h1>
            <p>
              Há mais de 22 anos, unimos medicina ocupacional, engenharia de segurança e gestão de SST para empresas em
              todo o Brasil.
            </p>
            <div className="hero-specs" aria-label="Principais soluções">
              <div>
                <small>Programas</small>
                <strong>PCMSO & PGR</strong>
              </div>
              <div>
                <small>Laudos</small>
                <strong>LTCAT & AET</strong>
              </div>
              <div>
                <small>Gestão digital</small>
                <strong>eSocial · S-2210 / S-2220 / S-2240</strong>
              </div>
            </div>
            <div className="hero-actions">
              <a className="button" href="#contato">
                <Mail size={19} /> Fale com um especialista
              </a>
              <a
                className="text-link hero-wa-link"
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Olá, gostaria de falar com um especialista do Grupo Altamed.")}`}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={17} /> ou chame no WhatsApp
              </a>
              <a className="text-link" href="#servicos">
                Conheça nossas soluções <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* QUEM SOMOS */}
      <section className="section section-reveal about" id="quem-somos">
        <div className="container about-grid">
          <div className="about-visual">
            <img
              src={protectionPhoto.url}
              srcSet={srcSetCdn(protectionPhoto.url, [400, 739])}
              sizes="(max-width: 900px) 100vw, 45vw"
              alt="Profissional com capacete e colete de segurança no trabalho"
              width={739}
              height={415}
              loading="lazy"
              decoding="async"
            />
            <div className="coverage-badge">
              <Network size={24} />
              <span>
                Atendemos mais de
                <br />
                <strong>1.000 empresas</strong>
              </span>
            </div>
          </div>
          <div className="about-copy">
            <p className="eyebrow">
              <span /> Quem somos
            </p>
            <h2>Uma estrutura de SST que acompanha sua operação.</h2>
            <p>
              O Grupo Altamed é uma das referências nacionais em Saúde Ocupacional, Segurança do Trabalho e Gestão de
              SST. Há mais de 22 anos, unimos excelência técnica, inovação e cuidado genuíno com as pessoas.
            </p>
            <p>
              Nosso sistema de gestão é <strong>100% online e integrado ao eSocial</strong>, oferecendo mais agilidade,
              padronização e segurança para empresas de todos os portes.
            </p>
            <div className="unit-list">
              {units.map((unit) => (
                <span key={unit.city}>
                  <Check size={16} /> {unit.city}
                </span>
              ))}
            </div>
            <p className="network-note">Unidades próprias e uma ampla rede de credenciados em todo o Brasil.</p>
          </div>
        </div>
        <div className="container stats" aria-label="Números do Grupo Altamed">
          <div className="reveal-item" style={{ "--i": 0 } as CSSProperties} role="img" aria-label="Mais de 22 anos de mercado">
            <strong>
              +<span ref={anosCounter.ref}>{formatarNumero(anosCounter.value)}</span>
            </strong>
            <span>anos de mercado</span>
          </div>
          <div className="reveal-item" style={{ "--i": 1 } as CSSProperties} role="img" aria-label="Mais de 1.000 empresas atendidas">
            <strong>
              +<span ref={empresasCounter.ref}>{formatarNumero(empresasCounter.value)}</span>
            </strong>
            <span>empresas atendidas</span>
          </div>
          <div className="reveal-item" style={{ "--i": 2 } as CSSProperties} role="img" aria-label="Mais de 45 mil colaboradores monitorados">
            <strong>
              +<span ref={colaboradoresCounter.ref}>{formatarNumero(colaboradoresCounter.value)}</span> mil
            </strong>
            <span>colaboradores monitorados</span>
          </div>
        </div>
      </section>

      {/* MAPA OPERACIONAL */}
      <section className="section section-reveal region-section" id="cobertura">
        <div className="container">
          <div className="section-heading centered">
            <p className="eyebrow">
              <span /> Atuação Nacional
            </p>
            <h2>Presença em todo o Brasil. Suporte onde sua empresa estiver.</h2>
            <p>
              Clique nas regiões do mapa interativo para conferir nossa estrutura de atendimento e rede credenciada.
            </p>
          </div>

          <div className="region-grid-wrapper">
            <div className="region-map-area">
              {/*
                Mapa real do Brasil com os 27 estados.
                - Todos os estados ficam preenchidos (atendemos o país inteiro).
                - Os estados da região selecionada ganham cor mais forte.
                - Passar o mouse mostra o nome do estado; clicar seleciona a região.
                - Os estados não entram na ordem de Tab (são 27 paradas); o teclado
                  usa os botões de região logo abaixo do mapa.
              */}
              <div className="svg-container">
                <svg
                  viewBox={BRAZIL_VIEWBOX}
                  xmlns="http://www.w3.org/2000/svg"
                  className="brazil-svg"
                  role="group"
                  aria-label="Mapa do Brasil: o Grupo Altamed atende todos os 27 estados"
                >
                  {brazilStates.map((state) => (
                    <path
                      key={state.uf}
                      d={state.d}
                      className={`map-path ${state.region === selectedRegion.id ? "is-active" : ""} ${
                        hoveredState === state.uf ? "is-hovered" : ""
                      } ${selectedStateUf === state.uf ? "is-selected" : ""}`}
                      tabIndex={-1}
                      role="button"
                      aria-label={`Selecionar ${state.name}`}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          selectState(state);
                        }
                      }}
                      onFocus={() => setHoveredState(state.uf)}
                      onBlur={() => setHoveredState(null)}
                      onMouseEnter={() => setHoveredState(state.uf)}
                      onMouseLeave={() => setHoveredState(null)}
                      onClick={() => selectState(state)}
                    >
                      <title>{state.name}</title>
                    </path>
                  ))}
                  {/* Siglas dos estados (decorativas, não capturam clique).
                      Ficam brancas sobre estados escuros (região ativa, hover ou selecionado). */}
                  {brazilStates.map((state) => {
                    const onDark =
                      state.region === selectedRegion.id || hoveredState === state.uf || selectedStateUf === state.uf;
                    return (
                      <text
                        key={`l-${state.uf}`}
                        x={state.cx}
                        y={state.cy}
                        className={`map-label ${onDark ? "on-dark" : ""}`}
                        aria-hidden="true"
                      >
                        {state.uf}
                      </text>
                    );
                  })}
                </svg>
                <p className="map-footnote" aria-live="polite">
                  {mapFootnote}
                </p>
              </div>
              <div className="region-buttons-wrap" aria-label="Selecionar região">
                {operationalRegions.map((reg) => (
                  <Button
                    type="button"
                    variant="outline"
                    key={reg.id}
                    onClick={() => {
                      setSelectedRegion(reg);
                      setSelectedStateUf(null);
                    }}
                    aria-pressed={selectedRegion.id === reg.id}
                    className={`region-pill-btn ${selectedRegion.id === reg.id ? "active" : ""}`}
                  >
                    {reg.short}
                  </Button>
                ))}
              </div>
            </div>

            <div className="region-details-card" aria-live="polite">
              <span className="region-status-badge">{selectedRegion.status}</span>
              {selectedStateInfo ? (
                <div className="state-head">
                  <img
                    key={selectedStateInfo.uf}
                    className="state-flag"
                    src={`https://raw.githubusercontent.com/bgeneto/bandeiras-br/master/imagens/${selectedStateInfo.uf}.png`}
                    alt={`Bandeira de ${selectedStateInfo.name}`}
                    loading="lazy"
                    decoding="async"
                    onError={(e) => (e.currentTarget.style.display = "none")}
                  />
                  <div>
                    <h3>
                      {selectedStateInfo.name} <small>({selectedStateInfo.uf})</small>
                    </h3>
                    <p className="region-state">
                      {selectedRegion.name} ·{" "}
                      {selectedStateInfo.uf === "SP" ? "unidades próprias e rede credenciada" : "atendimento por rede credenciada"}
                    </p>
                  </div>
                </div>
              ) : (
                <h3>{selectedRegion.name}</h3>
              )}
              <p className="region-desc">{selectedRegion.description}</p>
              <h4>
                <MapPin size={16} color="var(--primary)" /> Polos e Cidades de Destaque:
              </h4>
              <div className="region-highlights-wrap">
                {selectedRegion.highlights.map((h, i) => (
                  <span key={i} className="highlight-pill">
                    {h}
                  </span>
                ))}
              </div>
              <a
                href={`https://wa.me/${selectedStateUf === "SC" ? whatsappSul : whatsappNumber}?text=${encodeURIComponent(
                  selectedStateInfo
                    ? `Olá, gostaria de solicitar atendimento em ${selectedStateInfo.name} (${selectedStateInfo.uf}).`
                    : `Olá, gostaria de solicitar atendimento na ${selectedRegion.name}.`,
                )}`}
                target="_blank"
                rel="noreferrer"
                className="button region-cta"
              >
                {selectedStateInfo ? `Solicitar atendimento em ${selectedStateInfo.name}` : "Solicitar atendimento na região"} <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SST EM 5 MINUTOS — guia geral (conteúdo a revisar com o time técnico) */}
      <SstExplica whatsapp={whatsappNumber} />

      {/* SERVIÇOS */}
      <section className="section section-reveal services immersive-services-section" id="servicos">
        <div className="container">
          <div className="section-heading centered light-heading">
            <p className="eyebrow highlight-eyebrow">
              <span /> NOSSOS SERVIÇOS DE DESTAQUE
            </p>
            <h2>
              Soluções completas para cuidar <br />
              da sua{" "}
              <TextoRotativo palavras={["empresa.", "equipe.", "operação.", "rotina de SST.", "conformidade."]} />
            </h2>
            <p>
              Da prevenção especializada à gestão contínua e integrada ao eSocial. Tudo o que sua operação precisa em um
              só lugar.
            </p>
            <p className="service-slogans" aria-hidden="true">
              <span>Prevenir é cuidar.</span>
              <span>Exame em dia, equipe protegida.</span>
              <span>eSocial sem susto.</span>
              <span>Segurança que vira cultura.</span>
            </p>
            <p className="service-choose-hint">São 5 áreas. Escolha uma para ver o que entregamos.</p>
          </div>

          <ServicosPainel
            servicos={serviceTabs as never}
            ativo={activeService}
            aoMudar={setActiveService}
            aoTeclar={handleTabKeyDown}
            whatsapp={whatsappNumber}
          />
        </div>
      </section>

      {/* PROPÓSITO */}
      <section className="section section-reveal purpose-section">
        <div className="container">
          <div className="section-heading centered">
            <p className="eyebrow">
              <span /> Nosso propósito
            </p>
            <h2>Segurança para hoje. Confiança para o futuro.</h2>
          </div>
          <div className="purpose-grid">
            <article className="purpose-card featured reveal-item" style={{ "--i": 0 } as CSSProperties}>
              <div className="icon-box">
                <Target />
              </div>
              <span>01</span>
              <h3>Missão</h3>
              <p>
                Promover ambientes de trabalho mais seguros, saudáveis e produtivos por meio de soluções integradas em
                SST.
              </p>
            </article>
            <article className="purpose-card reveal-item" style={{ "--i": 1 } as CSSProperties}>
              <div className="icon-box">
                <TrendingUp />
              </div>
              <span>02</span>
              <h3>Visão</h3>
              <p>
                Ser referência nacional em Saúde Ocupacional e Segurança do Trabalho, reconhecida por inovação e
                qualidade.
              </p>
            </article>
            <article className="purpose-card values-card reveal-item" style={{ "--i": 2 } as CSSProperties}>
              <div className="icon-box">
                <Leaf />
              </div>
              <span>03</span>
              <h3>Valores</h3>
              <div className="value-list">
                <p>
                  <HeartPulse /> Compromisso com a Vida
                </p>
                <p>
                  <Scale /> Ética e Transparência
                </p>
                <p>
                  <BadgeCheck /> Excelência Técnica
                </p>
                <p>
                  <TrendingUp /> Melhoria Contínua
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* DIFERENCIAIS */}
      <section className="section section-reveal differentiators" id="diferenciais">
        <div className="container">
          <div className="difference-heading">
            <div>
              <p className="eyebrow">
                <span /> Por que Altamed
              </p>
              <h2>
                SST que se torna um <em>diferencial competitivo.</em>
              </h2>
            </div>
          </div>
          <p className="difference-intro">
            Da avaliação de riscos à gestão de exames e documentos, conectamos pessoas, processos e obrigações em SST.
          </p>
          <article className="beto-card">
            <div className="beto-card-img">
              <img
                src={betoImg}
                alt="Beto, o assistente de IA do Grupo Altamed, segurando um celular e fazendo sinal de positivo"
                width={1366}
                height={768}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="beto-card-texto">
              <span className="beto-etiqueta">
                <Bot size={16} aria-hidden="true" /> Assistente de IA no WhatsApp
              </span>
              <h3>Conheça o Beto, o assistente que cuida do seu dia a dia de SST</h3>
              <p>
                Em vez de ligar ou trocar e-mails, o colaborador resolve tudo numa conversa simples de WhatsApp, a qualquer hora.
              </p>
              <ul>
                <li>
                  <CalendarCheck size={20} aria-hidden="true" />
                  <span><strong>Marca exames</strong> escolhendo o melhor dia e horário.</span>
                </li>
                <li>
                  <Bell size={20} aria-hidden="true" />
                  <span><strong>Relembra o exame</strong> um dia antes, com o preparo necessário.</span>
                </li>
                <li>
                  <UserPlus size={20} aria-hidden="true" />
                  <span><strong>Cadastra funcionários</strong> novos para a sua empresa.</span>
                </li>
              </ul>
              <a className="button" href="#contato">
                Quero o Beto na minha empresa <ArrowRight size={18} />
              </a>
            </div>
          </article>
          <div className="difference-grid">
            {differentiators.map(([Icon, title, description], index) => (
              <article
                key={title}
                className="difference-card reveal-item"
                style={{ "--i": index } as CSSProperties}
              >
                <span className="difference-card-icon">
                  <Icon size={26} aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* UNIDADE MÓVEL / CAMPO */}
      <section className="field-section section-reveal" aria-label="Altamed em ação">
        <div className="container field-grid">
          <div className="field-copy">
            <p className="eyebrow">
              <span /> Cuidado onde você precisa
            </p>
            <h2>Mais perto da sua operação.</h2>
            <p>
              Do atendimento in company à gestão digital, conectamos pessoas, prevenção e tecnologia em cada etapa da
              jornada.
            </p>
            <a href="#servicos" className="field-link">
              Conheça nossos serviços <ArrowRight size={18} />
            </a>
          </div>
          <div className="field-image">
            <img
              src={mobileUnitAsset.url}
              srcSet={srcSetCdn(mobileUnitAsset.url, [600, 900, 1200])}
              sizes="(max-width: 900px) 100vw, 50vw"
              alt="Van do Grupo Altamed estacionada em frente a uma unidade da empresa"
              width={1376}
              height={768}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      {/* SETORES ATENDIDOS — áreas de atuação das empresas, sem citar clientes */}
      <section className="section section-reveal partners partners-showcase" id="setores" aria-labelledby="partners-title">
        <div className="container partner-header">
          <div>
            <p className="eyebrow">
              <span /> Setores atendidos
            </p>
            <h2 id="partners-title">Experiência em diferentes áreas de atuação.</h2>
          </div>
          <p>
            Da indústria ao varejo, adaptamos os programas de Saúde e Segurança do Trabalho à realidade de cada segmento
            e porte de empresa.
          </p>
        </div>
        <div className="container">
          <SetoresPainel setores={sectors} whatsapp={whatsappNumber} />
        </div>
      </section>

      {/* INSTAGRAM */}
      <section className="section section-reveal insta-section" id="instagram">
        <div className="container">
          <div className="ig-cabeca">
            <div>
              <p className="eyebrow">
                <span /> Instagram
              </p>
              <h2>Acompanhe o dia a dia do Grupo Altamed</h2>
              <p>Dicas de saúde ocupacional, treinamentos em campo e os bastidores da nossa equipe.</p>
            </div>
            <a className="ig-seguir" href="https://www.instagram.com/grupoaltamed" target="_blank" rel="noopener noreferrer">
              <Instagram size={18} aria-hidden="true" /> @grupoaltamed
            </a>
          </div>
          {/* Com "Aceitar todos" nos cookies os posts já aparecem; sem isso, só link (nada de terceiros na carga inicial) */}
          <InstagramPosts ids={["DfmiggQoJp-", "DfXFr0roCdg", "DehBFb4oPzH", "DeMapwHIPeS", "Ddq8q7QIJZD", "DdY7IKioI2i"]} />
        </div>
      </section>

      {/* CONTATO */}
      <section className="contact-section section-reveal" id="contato">
        <div className="container contact-grid">
          <div className="contact-copy">
            <p className="eyebrow">
              <span /> Fale com a Altamed
            </p>
            <h2>Pronto para cuidar melhor do seu maior ativo?</h2>
            <p>
              Conte o que sua empresa precisa. Nossa equipe vai indicar a solução ideal em Saúde e Segurança do
              Trabalho.
            </p>
            <div className="phone-list">
              {units.map((unit) => (
                <a
                  key={unit.city}
                  href={`https://wa.me/${unit.tel.slice(1)}?text=${encodeURIComponent(`Olá, sou da unidade de contato de ${unit.city} do Grupo Altamed. Gostaria de falar sobre os serviços de SST.`)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>
                    <MessageCircle />
                  </span>
                  <div>
                    <small>{unit.city}</small>
                    <strong>{unit.display}</strong>
                  </div>
                </a>
              ))}
            </div>
          </div>
          {/* Formulário: lead no OrkeSSTra + e-mail ao comercial como reserva (src/components/forms) */}
          <ContatoForm aoAbrirPolitica={abrirPolitica} />
        </div>
      </section>

      {/* NEWSLETTER — área própria, logo abaixo do formulário de contato */}
      <NewsletterArea aoAbrirPolitica={abrirPolitica} />

      {/* PERGUNTAS FREQUENTES — no fim da página, antes do rodapé */}
      <FaqSst whatsapp={whatsappNumber} />

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="container footer-content-wrap">
          <div className="footer-grid">
            <div>
              <div className="footer-logo-wrap">
                <Logo light />
              </div>
              <p className="footer-desc">
                Há mais de 22 anos oferecendo soluções completas em Medicina do Trabalho, Segurança e Gestão de SST
                integrada ao eSocial em todo o Brasil.
              </p>
              <div className="footer-socials">
                <a
                  href="https://www.instagram.com/grupoaltamed"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                >
                  <Instagram size={18} />
                </a>
                <a href="https://grupoaltamed.com.br" target="_blank" rel="noreferrer" aria-label="Site">
                  <Computer size={18} />
                </a>
                <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer" aria-label="WhatsApp">
                  <MessageCircle size={18} />
                </a>
              </div>
            </div>

            <div>
              <Map size={16} color="var(--primary)" />
              <h4 className="footer-heading"> Mapa do Site</h4>
              <ul className="footer-links-list">
                <li>
                  <a href="#inicio">Página Inicial</a>
                </li>
                <li>
                  <a href="#quem-somos">Sobre o Grupo Altamed</a>
                </li>
                <li>
                  <a href="#sst">O que é SST</a>
                </li>
                <li>
                  <a href="#servicos">Soluções e Serviços em SST</a>
                </li>
                <li>
                  <a href="#setores">Setores Atendidos</a>
                </li>
                <li>
                  <a href="#diferenciais">Nossos Diferenciais e o Beto</a>
                </li>
                <li>
                  <a href="#cobertura">Mapa de Atuação Nacional</a>
                </li>
                <li>
                  <a href="#instagram">Instagram</a>
                </li>
                <li>
                  <a href="#perguntas">Perguntas Frequentes</a>
                </li>
                <li>
                  <a href="#newsletter">Newsletter Altamed Informa</a>
                </li>
                <li>
                  <TrabalheConosco className="work-with-us-footer-link" size={14} />
                </li>
                <li>
                  <a href="#contato">Fale Conosco / Orçamento</a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="footer-heading">
                <ShieldCheck size={16} color="var(--primary)" /> Soluções Principais
              </h4>
              <ul className="footer-links-list">
                <li>
                  <span>Medicina Ocupacional (PCMSO)</span>
                </li>
                <li>
                  <span>Segurança do Trabalho (PGR)</span>
                </li>
                <li>
                  <span>Treinamentos Presenciais & In Company</span>
                </li>
                <li>
                  <a
                    href="https://grupoaltamed.formaedu.com.br/page/13/"
                    target="_blank"
                    rel="noreferrer"
                    className="footer-ead-link"
                  >
                    Plataforma de Cursos Online (EAD) ↗
                  </a>
                </li>
                <li>
                  <span>Assessoria e eSocial (S-2210 / S-2240)</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="footer-heading">
                <Building2 size={16} color="var(--primary)" /> Nossas Unidades
              </h4>
              <div className="footer-units-list">
                {units.map((unit) => (
                  <div key={unit.city}>
                    <strong>{unit.city} — SP:</strong> {unit.display}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>
              © {new Date().getFullYear()} Grupo Altamed — Medicina e Segurança do Trabalho. Todos os direitos
              reservados - Desenvolvido por <strong> Tavares & Navarrias LTDA</strong>.
            </p>
            <div className="footer-legal-links">
              <button type="button" onClick={() => setLegalDoc("privacidade")}>
                Política de Privacidade
              </button>
              <button type="button" onClick={() => setLegalDoc("cookies")}>
                Política de Cookies
              </button>
              <button type="button" onClick={() => setLegalDoc("termos")}>
                Termos de Uso
              </button>
              <button type="button" onClick={() => setCookieBannerSignal((s) => s + 1)}>
                Preferências de cookies
              </button>
            </div>
          </div>
        </div>
      </footer>

      <LegalCenter openDoc={legalDoc} onOpenDocChange={setLegalDoc} showBannerSignal={cookieBannerSignal} />
    </main>

    {/* Privacidade sempre à mão: reabre as preferências de cookies */}
    <button type="button" className="privacy-fab" onClick={() => setCookieBannerSignal((n) => n + 1)} aria-label="Privacidade e cookies">
      <ShieldCheck size={18} aria-hidden="true" /> <span>Privacidade</span>
    </button>

    {/* Botão flutuante de WhatsApp — fora do <main> porque a animação de entrada
        da página aplica transform no contêiner, o que quebraria o position: fixed */}
    <a
      href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Olá, gostaria de falar com o Grupo Altamed.")}`}
      target="_blank"
      rel="noreferrer"
      className={`whatsapp-float${floatRecolhido ? " is-tucked" : ""}`}
      aria-label="Falar com o Grupo Altamed pelo WhatsApp"
    >
      <span className="whatsapp-float-label">Fale conosco</span>
      <MessageCircle size={30} />
    </a>
    </>
  );
}
