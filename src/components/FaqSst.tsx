/* =============================================================
 * Perguntas frequentes sobre SST (#perguntas) — no fim da página, antes do rodapé.
 * REVISÃO TÉCNICA: mesmo conteúdo da seção "SST em 5 minutos"; peça conferência ao time técnico.
 * ============================================================= */
import { useState } from "react";
import { MessageCircle } from "lucide-react";

const perguntas = [
  [
    "Toda empresa precisa de PGR e PCMSO?",
    "Sim, toda empresa com empregados precisa gerenciar seus riscos (PGR) e cuidar da saúde de quem trabalha (PCMSO). O nível de detalhe muda conforme o grau de risco e o porte, e algumas empresas de menor risco têm procedimentos simplificados.",
  ],
  [
    "Quais exames o trabalhador faz?",
    "Admissional (antes de começar), periódico (durante o contrato), de retorno ao trabalho, de mudança de risco ocupacional e demissional. Cada um termina com o Atestado de Saúde Ocupacional (ASO). Os prazos dependem do grau de risco e do que o médico coordenador definir no PCMSO.",
  ],
  [
    "O que acontece se a empresa não cumprir as NRs?",
    "Pode receber autuações e multas da fiscalização do trabalho, ter atividades embargadas ou interditadas e responder a ações trabalhistas e previdenciárias, além do risco real para as pessoas.",
  ],
  [
    "Para que serve o eSocial em SST?",
    "Ele leva ao governo as informações de saúde e segurança de cada trabalhador (acidentes, exames e exposição a riscos). Dados incompletos ou fora do prazo geram inconsistências e podem gerar penalidades.",
  ],
  [
    "O que mudou na NR-01 recentemente?",
    "A NR-01 passou a exigir que os fatores de risco psicossociais relacionados ao trabalho, como sobrecarga, metas abusivas e assédio, também entrem no gerenciamento de riscos da empresa. Vale conferir com a sua assessoria como isso se aplica ao seu caso.",
  ],
  [
    "Com que frequência os treinamentos precisam ser refeitos?",
    "Depende da NR. Várias exigem reciclagem periódica, como a NR-35 (trabalho em altura) e a NR-10 (eletricidade). O certificado precisa estar válido para a pessoa executar a atividade.",
  ],
  [
    "Pequenas empresas também precisam disso?",
    "Sim. Elas têm algumas flexibilizações em certos pontos, mas continuam obrigadas a cuidar da saúde e da segurança de quem trabalha. Uma assessoria costuma sair mais barata do que um passivo trabalhista.",
  ],
  [
    "Posso terceirizar a gestão de SST?",
    "Pode. Muitas empresas contratam uma assessoria que cuida de programas, exames, treinamentos e eSocial, enquanto a empresa mantém a responsabilidade final e acompanha os resultados.",
  ],
] as const;

export function FaqSst({ whatsapp }: { whatsapp: string }) {
  const [aberta, setAberta] = useState<number | null>(0);
  return (
    <section className="section section-reveal faq-section" id="perguntas" aria-labelledby="faq-title">
      <div className="container faq-layout">
        <div className="faq-intro">
          <p className="eyebrow">
            <span /> Perguntas frequentes
          </p>
          <h2 id="faq-title">Ainda ficou com dúvida?</h2>
          <p>As respostas mais comuns sobre PGR, PCMSO, exames, NRs e eSocial. Se a sua dúvida não estiver aqui, fale com a gente.</p>
          <a
            className="button"
            href={`https://wa.me/${whatsapp}?text=${encodeURIComponent("Olá, tenho uma dúvida sobre SST.")}`}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={18} /> Tirar dúvida no WhatsApp
          </a>
        </div>
        <div className="sst-faq">
          {perguntas.map(([pergunta, resposta], i) => (
            <div key={pergunta} className={`sst-faq-item${aberta === i ? " is-open" : ""}`}>
              <h3>
                <button
                  type="button"
                  aria-expanded={aberta === i}
                  aria-controls={`sst-faq-${i}`}
                  id={`sst-faq-btn-${i}`}
                  onClick={() => setAberta(aberta === i ? null : i)}
                >
                  <span>{pergunta}</span>
                  <span className="sst-faq-mais" aria-hidden="true" />
                </button>
              </h3>
              <div id={`sst-faq-${i}`} role="region" aria-labelledby={`sst-faq-btn-${i}`} className="sst-faq-resposta">
                <div>
                  <p>{resposta}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
