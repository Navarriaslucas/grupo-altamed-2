/**
 * Conteúdo compartilhado entre as páginas do site: serviços, diferenciais,
 * setores atendidos e regiões do mapa. Os textos são os mesmos da página única
 * original; cada página escolhe o que mostrar.
 */
import {
  Activity,
  Award,
  BookOpen,
  Briefcase,
  Building2,
  Car,
  Check,
  ClipboardCheck,
  Computer,
  Factory,
  FileText,
  GraduationCap,
  Handshake,
  HardHat,
  HeartPulse,
  Hotel,
  Laptop,
  Leaf,
  Network,
  Pickaxe,
  Pill,
  Scale,
  ShieldCheck,
  Ship,
  ShoppingCart,
  Sparkles,
  Stethoscope,
  Truck,
  Users,
  UtensilsCrossed,
  Zap,
} from "lucide-react";
import fieldPhoto from "../assets/treinamento-campo.webp.asset.json";
import classroomPhoto from "../assets/treinamento-sala.webp.asset.json";
import esocialPhoto from "../assets/gestao-esocial.webp.asset.json";
import safetyPhoto from "../assets/seguranca-capacete.webp.asset.json";
import protectionPhoto from "../assets/protecao-trabalho.webp.asset.json";

/** WhatsApp comercial principal e o do atendimento ao Sul (Santa Catarina). */
export const whatsappNumber = "5511983927335";
export const whatsappSul = "5511997886286";

export const linkWhatsapp = (texto: string, numero: string = whatsappNumber) =>
  `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;

export const serviceTabs = [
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

export const differentiators: Array<[typeof HeartPulse, string, string]> = [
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
export const sectors = [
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

export const operationalRegions = [
  {
    id: "sudeste",
    short: "Sudeste",
    name: "Região Sudeste · unidades próprias em SP",
    description:
      "Unidades próprias de atendimento em Campinas, São Paulo e Valinhos, com exames in company e gestão completa.",
    highlights: ["Campinas - SP", "São Paulo - SP", "Valinhos - SP"],
    status: "Unidades próprias em SP · rede credenciada na região",
  },
  {
    id: "sul",
    short: "Sul",
    name: "Região Sul",
    description:
      "Rede credenciada de alta performance e suporte técnico em conformidade com as normas regulamentadoras. Em Blumenau (SC), a Unidade de Atendimento e a Base de Operações de Tecnologia funcionam no mesmo local, como duas operações distintas.",
    highlights: ["Blumenau - SC · Atendimento e Tecnologia", "Paraná", "Santa Catarina", "Rio Grande do Sul"],
    status: "Atendimento e Tecnologia em Blumenau · rede credenciada",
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

export type ServicoId = (typeof serviceTabs)[number]["id"];
export const servicoPorId = (id: string) => serviceTabs.find((s) => s.id === id);

/**
 * Página de cada serviço: como o trabalho é feito e dúvidas comuns.
 * REVISÃO TÉCNICA: textos gerais escritos a partir do que o site já dizia;
 * peça conferência ao time técnico antes de divulgar.
 */
export const servicoDetalhes: Record<
  ServicoId,
  { descricao: string; passos: readonly [string, string][]; faq: readonly [string, string][] }
> = {
  medicina: {
    descricao:
      "Exames ocupacionais, PCMSO e ASO com médico do trabalho, nas nossas unidades, na rede credenciada ou na sua empresa.",
    passos: [
      ["Levantamento", "Entendemos as funções, os riscos e a quantidade de colaboradores da sua empresa."],
      ["Agenda de exames", "Os exames são feitos nas nossas unidades, na rede credenciada ou direto na sua empresa."],
      ["ASO e registros", "O médico do trabalho emite os atestados e as informações ficam prontas para o eSocial."],
    ],
    faq: [
      [
        "Quais exames o trabalhador faz?",
        "Admissional, periódico, de retorno ao trabalho, de mudança de risco ocupacional e demissional. Cada um termina com o Atestado de Saúde Ocupacional (ASO).",
      ],
      [
        "Os exames podem ser feitos na minha empresa?",
        "Sim. No atendimento in company a equipe de saúde vai até a sua operação. Consulte a disponibilidade para a sua região.",
      ],
      [
        "O que o colaborador precisa levar?",
        "Um documento oficial com foto e, se tiver, os óculos ou lentes que usa e os exames anteriores. O preparo de cada exame é informado na marcação.",
      ],
      [
        "Quem define quais exames cada função faz?",
        "O PCMSO, com base nos riscos que o PGR identificou. Por isso os dois documentos precisam conversar.",
      ],
    ],
  },
  seguranca: {
    descricao:
      "PGR, laudos técnicos e gestão de EPIs para reduzir riscos e manter a empresa adequada às Normas Regulamentadoras.",
    passos: [
      ["Visita técnica", "Nossa equipe conhece o ambiente e identifica os riscos de cada setor e função."],
      ["Programas e laudos", "Elaboramos o PGR e os laudos que a sua atividade exige."],
      ["Acompanhamento", "Revisamos os documentos e orientamos as ações de prevenção ao longo do ano."],
    ],
    faq: [
      [
        "Toda empresa precisa de PGR e PCMSO?",
        "Sim, toda empresa com empregados precisa gerenciar seus riscos (PGR) e cuidar da saúde de quem trabalha (PCMSO). O nível de detalhe muda conforme o grau de risco e o porte.",
      ],
      [
        "Quais laudos vocês elaboram?",
        "LTCAT, PPP, AET e laudos de insalubridade e periculosidade, além do PGR previsto na NR-01.",
      ],
      [
        "Vocês precisam visitar a empresa?",
        "Sim. A visita mostra os riscos reais de cada setor e torna o documento útil, e não só um papel na gaveta.",
      ],
      [
        "De quanto em quanto tempo o PGR é revisto?",
        "A cada dois anos, no máximo, ou antes se houver acidente, mudança de processo ou novos riscos.",
      ],
    ],
  },
  treinamentos: {
    descricao:
      "Treinamentos das NRs com instrutores especializados, teoria e prática, na sua empresa ou em turmas presenciais, com certificado.",
    passos: [
      ["Definição", "Indicamos quais treinamentos as funções da sua equipe precisam."],
      ["Aula teórica e prática", "Os instrutores aplicam o conteúdo na sua empresa ou em turma presencial."],
      ["Certificado", "Cada participante recebe o certificado em conformidade com a NR."],
    ],
    faq: [
      [
        "O treinamento pode ser feito na minha empresa?",
        "Sim. Os treinamentos in company acontecem no próprio espaço da sua empresa.",
      ],
      [
        "De quanto em quanto tempo o treinamento precisa ser refeito?",
        "Cada NR define o seu prazo de reciclagem. Nossa equipe indica os prazos que valem para as funções da sua empresa.",
      ],
      [
        "Quem pode participar?",
        "Quem vai exercer a atividade. Para atividades de risco, como altura e espaço confinado, a pessoa também precisa estar apta no ASO.",
      ],
    ],
  },
  online: {
    descricao:
      "Plataforma de cursos online disponível 24 horas, com reciclagens de NRs, liderança e produtividade, e controle de vencimentos.",
    passos: [
      ["Escolha dos cursos", "Definimos com você os cursos para cada grupo de colaboradores."],
      ["Acesso 24 horas", "Cada pessoa estuda no seu ritmo, de qualquer lugar."],
      ["Controle de vencimentos", "A plataforma acompanha a validade dos cursos de forma automatizada."],
    ],
    faq: [
      [
        "Quais cursos estão disponíveis?",
        "Reciclagens de NRs, cursos de liderança e gestão e cursos complementares de Pacote Office e negócios.",
      ],
      [
        "Como acesso a plataforma?",
        "Quem já é aluno entra pelo botão “Acessar Plataforma EAD” desta página. Para contratar, peça uma proposta.",
      ],
      [
        "O curso online vale para qualquer NR?",
        "Vale para a teoria quando a norma permite. Treinamentos com prática obrigatória precisam da parte presencial, e nós avisamos antes de você contratar.",
      ],
    ],
  },
  assessoria: {
    descricao:
      "Gestão contínua de SST integrada ao eSocial: consultoria, envio dos eventos e auditoria documental para a sua empresa.",
    passos: [
      ["Diagnóstico", "Avaliamos a situação atual de documentos, exames e obrigações."],
      ["Programas", "Organizamos PGR, PCMSO e os demais documentos necessários."],
      ["Exames", "Acompanhamos a agenda e os vencimentos dos exames ocupacionais."],
      ["eSocial", "Transmitimos os eventos de SST (S-2210, S-2220 e S-2240)."],
      ["Monitoramento", "Seguimos acompanhando prazos, mudanças e auditorias."],
    ],
    faq: [
      [
        "Quais eventos de SST vão para o eSocial?",
        "O S-2210 (comunicação de acidente de trabalho), o S-2220 (monitoramento da saúde do trabalhador) e o S-2240 (condições ambientais do trabalho).",
      ],
      [
        "Minha empresa já tem os programas. A assessoria ainda faz sentido?",
        "Sim. A assessoria cuida da rotina: prazos, atualização dos documentos, envios ao eSocial e preparo para fiscalizações.",
      ],
      [
        "Como acompanho o que está sendo feito?",
        "Pelo Portal do Cliente, no OrkeSSTra, e com a equipe que atende a sua empresa.",
      ],
    ],
  },
};

/** Passos do primeiro contato até a empresa em dia (página inicial). */
export const comoFunciona: readonly [string, string][] = [
  ["Você conta o que precisa", "Pelo formulário ou pelo WhatsApp, em poucos minutos."],
  ["Diagnóstico e proposta", "Entendemos a sua operação e indicamos a solução ideal."],
  ["Implantação", "Exames, programas, laudos e treinamentos saem do papel."],
  ["Acompanhamento", "Seguimos cuidando dos prazos e dos envios ao eSocial."],
];
