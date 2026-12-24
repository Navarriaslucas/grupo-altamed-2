/* =============================================================
 * Central legal: banner de cookies (LGPD) + janelas de
 * Política de Privacidade, Política de Cookies e Termos de Uso.
 * A preferência do visitante fica salva no navegador.
 * ============================================================= */
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
// A versão da política é a mesma enviada ao OrkeSSTra como `politica_versao`.
import { POLITICA_ATUALIZACAO, POLITICA_VERSAO } from "@/lib/site-forms";
import { gravarConsentimento, lerConsentimento } from "@/lib/consentimento";
import { ShieldCheck } from "lucide-react";

export type LegalDoc = "privacidade" | "cookies" | "termos";


type Section = { title: string; paragraphs: string[] };

const docs: Record<LegalDoc, { tag: string; title: string; intro: string; sections: Section[] }> = {
  privacidade: {
    tag: "LGPD — Lei nº 13.709/2018",
    title: "Política de Privacidade",
    intro:
      "O Grupo Altamed respeita a sua privacidade e trata dados pessoais de forma transparente, segura e somente para finalidades legítimas, em conformidade com a Lei Geral de Proteção de Dados.",
    sections: [
      {
        title: "1. Dados que coletamos",
        paragraphs: [
          "Pelo formulário de contato: nome, empresa, e-mail e/ou WhatsApp, cidade e estado, porte da empresa e a mensagem enviada.",
          "Pela newsletter Altamed Informa: nome, e-mail e empresa (opcional), além do registro do seu consentimento (data, texto aceito, versão desta política, endereço IP e navegador).",
          "Pelo pedido “Fale com um especialista” (etapa opcional após a newsletter ou o contato): nome, e-mail, WhatsApp, empresa, cargo, cidade e estado, se a empresa tem outras unidades, faixa de funcionários, assuntos de interesse e mensagem.",
          "Durante a navegação: dados técnicos como tipo de navegador, páginas visitadas e preferências de cookies.",
        ],
      },
      {
        title: "2. Para que usamos",
        paragraphs: [
          "Responder solicitações de contato e propostas comerciais de Saúde e Segurança do Trabalho; melhorar a experiência do site; cumprir obrigações legais e regulatórias.",
          "Newsletter: enviar o boletim Altamed Informa com novidades de SST, prazos do eSocial e convites para conteúdos. A inscrição só é ativada depois que você confirma pelo link enviado ao seu e-mail (confirmação dupla), e você pode cancelar a qualquer momento pelo link presente em cada envio.",
          "Formulário de contato e pedido de especialista: registrar sua solicitação no nosso sistema de gestão comercial (OrkeSSTra) para que a equipe do Grupo Altamed retorne pelo canal que você informou. Só entramos em contato com a sua autorização, dada na caixa de consentimento do formulário.",
          "Não vendemos nem comercializamos dados pessoais.",
        ],
      },
      {
        title: "3. Base legal",
        paragraphs: [
          "Tratamos dados com base no consentimento, na execução de procedimentos preliminares a contrato solicitados pelo titular, no cumprimento de obrigação legal e no legítimo interesse, conforme o art. 7º da LGPD.",
        ],
      },
      {
        title: "4. Compartilhamento",
        paragraphs: [
          "Os dados podem ser compartilhados apenas com fornecedores essenciais à operação (como hospedagem, o sistema OrkeSSTra, onde registramos contatos e inscrições, e o serviço de envio de e-mails) e com autoridades, quando exigido por lei.",
        ],
      },
      {
        title: "5. Armazenamento e segurança",
        paragraphs: [
          "Adotamos medidas técnicas e administrativas para proteger os dados contra acessos não autorizados, perda ou alteração. Os dados são mantidos apenas pelo tempo necessário às finalidades informadas ou exigido por lei.",
        ],
      },
      {
        title: "6. Seus direitos",
        paragraphs: [
          "Conforme o art. 18 da LGPD, você pode solicitar: confirmação e acesso aos dados, correção, anonimização, bloqueio ou eliminação, portabilidade, informação sobre compartilhamentos e revogação do consentimento.",
          "Para sair da newsletter, use o link de cancelamento em qualquer e-mail do Altamed Informa. Para retirar a autorização de contato comercial, fale conosco pelos canais do rodapé.",
        ],
      },
      {
        title: "7. Contato",
        paragraphs: [
          "Para exercer seus direitos ou tirar dúvidas sobre esta política, entre em contato pelos canais oficiais informados no rodapé deste site.",
          "Esta política pode ser atualizada periodicamente; a versão vigente estará sempre disponível nesta página.",
        ],
      },
    ],
  },
  cookies: {
    tag: "Preferências de navegação",
    title: "Política de Cookies",
    intro:
      "Cookies são pequenos arquivos salvos no seu navegador que ajudam o site a funcionar e a entender como ele é utilizado.",
    sections: [
      {
        title: "Cookies necessários",
        paragraphs: [
          "Essenciais para o funcionamento do site, como guardar sua escolha de consentimento e o modo claro ou escuro. Não podem ser desativados.",
        ],
      },
      {
        title: "Cookies de desempenho e análise",
        paragraphs: [
          "Ajudam a medir visitas, pedidos de proposta e cliques no WhatsApp por unidade, sem enviar nome ou contato, para melhorar o conteúdo. Só são utilizados se você clicar em “Aceitar todos”.",
        ],
      },
      {
        title: "Conteúdo do Instagram",
        paragraphs: [
          "As publicações do Instagram exibidas no site são carregadas pelo Instagram, que pode definir cookies e registrar sua visita. Se você clicar em “Aceitar todos”, elas aparecem automaticamente; com “Apenas necessários”, só são carregadas quando você clicar em “Carregar publicação”.",
        ],
      },
      {
        title: "Como alterar sua escolha",
        paragraphs: [
          "Você pode rever sua preferência a qualquer momento pelo link “Preferências de cookies” no rodapé, ou apagar os cookies nas configurações do seu navegador.",
        ],
      },
    ],
  },
  termos: {
    tag: "Condições de uso",
    title: "Termos de Uso",
    intro: "Ao acessar este site, você concorda com as condições abaixo.",
    sections: [
      {
        title: "Conteúdo",
        paragraphs: [
          "As informações deste site têm caráter institucional e informativo e não substituem orientação técnica individualizada de profissionais de SST.",
        ],
      },
      {
        title: "Propriedade intelectual",
        paragraphs: [
          "Marcas, logotipos, textos e materiais são protegidos pela legislação de propriedade intelectual e não podem ser reproduzidos sem autorização.",
        ],
      },
      {
        title: "Uso adequado",
        paragraphs: [
          "É proibido utilizar o site para fins ilícitos ou que prejudiquem seu funcionamento. Estes termos são regidos pelas leis brasileiras.",
        ],
      },
    ],
  },
};

export function LegalCenter({
  openDoc,
  onOpenDocChange,
  showBannerSignal,
}: {
  openDoc: LegalDoc | null;
  onOpenDocChange: (doc: LegalDoc | null) => void;
  showBannerSignal: number;
}) {
  const [bannerVisible, setBannerVisible] = useState(false);

  // Lido após hidratação para evitar divergência com o SSR.
  useEffect(() => {
    if (!lerConsentimento()) setBannerVisible(true);
  }, []);

  useEffect(() => {
    if (showBannerSignal > 0) setBannerVisible(true);
  }, [showBannerSignal]);

  const saveConsent = (value: "all" | "necessary") => {
    gravarConsentimento(value);
    setBannerVisible(false);
  };

  const doc = openDoc ? docs[openDoc] : null;

  return (
    <>
      {/* Vai para o <body>: o <main> mantém um transform de animação, que prenderia o fixed ao fim da página. */}
      {bannerVisible && createPortal(
        <div className="cookie-banner" role="region" aria-label="Aviso de cookies">
          <span className="cookie-banner-icon" aria-hidden="true">
            <ShieldCheck size={28} />
          </span>
          <div className="cookie-banner-text">
            <strong>Sua privacidade importa</strong>
            <p>
              Usamos cookies necessários para o funcionamento do site e, com sua permissão, cookies de
              análise e conteúdo do Instagram. Ao aceitar todos, as publicações já aparecem aqui no site. Saiba mais na{" "}
              <button type="button" className="cookie-link" onClick={() => onOpenDocChange("cookies")}>
                Política de Cookies
              </button>{" "}
              e na{" "}
              <button type="button" className="cookie-link" onClick={() => onOpenDocChange("privacidade")}>
                Política de Privacidade
              </button>
              .
            </p>
          </div>
          <div className="cookie-banner-actions">
            <button type="button" className="cookie-btn cookie-btn-ghost" onClick={() => saveConsent("necessary")}>
              Apenas necessários
            </button>
            <button type="button" className="cookie-btn cookie-btn-primary" onClick={() => saveConsent("all")}>
              Aceitar todos
            </button>
          </div>
        </div>,
        document.body,
      )}

      <Dialog open={!!doc} onOpenChange={(o) => !o && onOpenDocChange(null)}>
        {doc && (
          <DialogContent className="article-dialog">
            <DialogHeader className="article-dialog-header">
              <span className="blog-category-tag">{doc.tag}</span>
              <DialogTitle>{doc.title}</DialogTitle>
              <DialogDescription>
                {openDoc === "privacidade"
                  ? `Última atualização: ${POLITICA_ATUALIZACAO} · versão ${POLITICA_VERSAO}`
                  : "Última atualização: outubro de 2026"}
              </DialogDescription>
            </DialogHeader>
            <div className="article-dialog-body">
              <p className="article-lead">{doc.intro}</p>
              {doc.sections.map((s) => (
                <div key={s.title} className="legal-section">
                  <h3>{s.title}</h3>
                  {s.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              ))}
            </div>
            <DialogFooter className="article-dialog-footer">
              <DialogClose asChild>
                <button type="button" className="article-close-button">
                  Fechar leitura
                </button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>
    </>
  );
}
