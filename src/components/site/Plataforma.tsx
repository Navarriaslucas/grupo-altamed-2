/* =============================================================
 * O que o cliente ganha além dos serviços: a plataforma OrkeSSTra e a rede de
 * parceiros com benefícios para os funcionários. Reaproveitadas nas páginas.
 * Só citam funções que já existem no Portal do Cliente do OrkeSSTra; as telas
 * desenhadas aqui são ilustrativas. Estilos em src/styles/claro.css.
 * ============================================================= */
import type { CSSProperties } from "react";
import {
  ArrowRight,
  Award,
  CalendarCheck,
  ExternalLink,
  FileText,
  FolderOpen,
  HandHeart,
  MessagesSquare,
  Megaphone,
  QrCode,
  Receipt,
  Stethoscope,
  Ticket,
} from "lucide-react";
import { linkWhatsapp } from "@/lib/site-conteudo";
import { ACESSOS_CLIENTE } from "@/lib/site-seo";

const i = (n: number) => ({ "--i": n }) as CSSProperties;
const ORKESSTRA_URL = ACESSOS_CLIENTE.find((a) => a.nome === "OrkeSSTra")!.url;

const FUNCOES = [
  { icone: Stethoscope, titulo: "Ver quais exames vencem", texto: "A situação dos ASOs da equipe, com o que está em dia, a vencer e vencido." },
  { icone: CalendarCheck, titulo: "Chamar a equipe para o exame", texto: "O RH escolhe os colaboradores e o Beto envia o convite pelo WhatsApp." },
  { icone: Award, titulo: "Baixar certificados", texto: "Certificados, listas de presença e relatórios dos treinamentos." },
  { icone: Receipt, titulo: "Acompanhar as faturas", texto: "Nota fiscal, boleto e o detalhe do que foi cobrado." },
  { icone: FolderOpen, titulo: "Guardar os documentos", texto: "Os documentos de SST da empresa reunidos em um só lugar." },
  { icone: MessagesSquare, titulo: "Falar com a nossa equipe", texto: "Abra um chamado e acompanhe a resposta pelo portal." },
  { icone: Megaphone, titulo: "Ouvir os funcionários", texto: "Canal de denúncias e sugestões por QR Code, sem identificar quem envia." },
] as const;

/** Desenho ilustrativo do Portal do Cliente. */
export function PainelOrkesstra() {
  return (
    <figure className="orkesstra-painel">
      <div className="orkesstra-janela" aria-hidden="true">
        <p>Portal do Cliente</p>
        <ul>
          <li>
            <Stethoscope size={18} /> ASOs da equipe <span className="em-dia">Em dia</span>
          </li>
          <li>
            <Award size={18} /> Certificado NR-35 <span className="em-dia">Assinado</span>
          </li>
          <li>
            <CalendarCheck size={18} /> Exame periódico <span className="a-vencer">A vencer</span>
          </li>
          <li>
            <FileText size={18} /> Fatura do mês <span>Baixar</span>
          </li>
        </ul>
      </div>
      <figcaption>Tela ilustrativa</figcaption>
    </figure>
  );
}

/** OrkeSSTra: o que a empresa consegue fazer no Portal do Cliente. */
export function Orkesstra({ id }: { id?: string }) {
  return (
    <section {...(id ? { id } : {})} className="tela tela-suave section-reveal" aria-labelledby="orkesstra-titulo">
      <div className="container orkesstra-grade">
        <div className="orkesstra-lado">
          <h2 id="orkesstra-titulo">A SST da sua empresa na tela, com o OrkeSSTra.</h2>
          <p className="tela-texto">
            O OrkeSSTra é a plataforma do Grupo Altamed. O seu RH entra no Portal do Cliente e resolve sozinho o que
            antes dependia de ligação e e-mail.
          </p>
          <PainelOrkesstra />
          <a className="text-link" href={ORKESSTRA_URL} target="_blank" rel="noopener noreferrer">
            Já sou cliente: acessar o OrkeSSTra <ExternalLink size={16} aria-hidden="true" />
          </a>
        </div>
        <ul className="orkesstra-lista">
          {FUNCOES.map(({ icone: Icone, titulo, texto }, n) => (
            <li key={titulo} className="reveal-item" style={i(n)}>
              <Icone size={24} aria-hidden="true" />
              <div>
                <h3>{titulo}</h3>
                <p>{texto}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const PASSOS = [
  { icone: HandHeart, titulo: "Sua empresa é cliente", texto: "Os benefícios valem para os funcionários das empresas atendidas." },
  { icone: Ticket, titulo: "O funcionário recebe a guia", texto: "Nossa equipe emite a guia de encaminhamento em nome dele." },
  { icone: QrCode, titulo: "O parceiro confere e atende", texto: "A guia tem um QR Code que confirma a validade na hora." },
] as const;

/** Rede de parceiros: benefícios e descontos para os funcionários dos clientes. */
export function Parceiros({ id }: { id?: string }) {
  return (
    <section {...(id ? { id } : {})} className="tela tela-media section-reveal" aria-labelledby="parceiros-titulo">
      <div className="container">
        <div className="parceiros-cartao">
          <div className="parceiros-texto">
            <h2 id="parceiros-titulo">Seus funcionários também ganham.</h2>
            <p className="tela-texto">
              Temos uma rede de parceiros que concede benefícios e descontos aos funcionários das empresas clientes. É um
              cuidado a mais, que a sua empresa oferece junto com a saúde ocupacional.
            </p>
            <a
              className="button"
              href={linkWhatsapp(
                "Olá, vim pelo site do Grupo Altamed. Quero conhecer a rede de parceiros e os benefícios para os funcionários da minha empresa.",
              )}
              target="_blank"
              rel="noreferrer"
            >
              Conhecer os parceiros <ArrowRight size={18} aria-hidden="true" />
            </a>
            <p className="parceiros-nota">Os benefícios e as condições variam conforme o parceiro.</p>
          </div>
          <ol className="parceiros-passos">
            {PASSOS.map(({ icone: Icone, titulo, texto }, n) => (
              <li key={titulo} className="reveal-item" style={i(n)}>
                <Icone size={26} aria-hidden="true" />
                <div>
                  <h3>{titulo}</h3>
                  <p>{texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
