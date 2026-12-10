/* =============================================================
 * Área da newsletter "Altamed Informa" (#newsletter): seção própria, logo abaixo
 * do formulário de contato, com ícone de jornal, o que a pessoa recebe e o
 * formulário SEMPRE visível (nome, e-mail e o consentimento próprio da newsletter,
 * separado do consentimento do contato). Inscrição com double opt-in feita pelo
 * OrkeSSTra (o servidor do site chama a API com x-site-key).
 * ============================================================= */
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { CalendarClock, FileCheck2, MailCheck, Newspaper, ShieldCheck } from "lucide-react";
import { inscreverNewsletter } from "@/lib/orkesstra.functions";
import { NEWSLETTER_TERMO, partesDoTermo, validarNewsletter, type NewsletterCampos } from "@/lib/site-forms";
import { CaixaMarcacao, Campo, Honeypot, idsDoCampo, LinkPolitica, useCampos } from "./campos";

type K = keyof NewsletterCampos;
const ORDEM: K[] = ["nome", "email", "empresa", "consentimento"];
const VAZIO: NewsletterCampos = { nome: "", email: "", empresa: "", consentimento: false };
const idDe = (k: K) => `nl-${k}`;

export function NewsletterArea({ aoAbrirPolitica }: { aoAbrirPolitica: () => void }) {
  const { valores: v, erros, definir, aoSair, aoFocar, validarEnvio } = useCampos<NewsletterCampos>(
    VAZIO,
    validarNewsletter,
    ORDEM,
    useCallback(idDe, []),
  );
  const [hp, setHp] = useState("");
  const [enviando, setEnviando] = useState(false);
  const enviandoRef = useRef(false);
  const [erroEnvio, setErroEnvio] = useState<string | null>(null);
  const [inscrito, setInscrito] = useState(false);
  const sucessoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (inscrito) sucessoRef.current?.focus();
  }, [inscrito]);

  const enviar = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (enviandoRef.current) return;
    setErroEnvio(null);
    if (!validarEnvio()) return;
    enviandoRef.current = true;
    setEnviando(true);
    try {
      const r = await inscreverNewsletter({
        data: {
          nome: v.nome.trim(),
          email: v.email.trim(),
          empresa: v.empresa.trim() || undefined,
          consentimento: true,
          pagina: window.location.pathname + window.location.hash,
          website: hp || undefined,
        },
      });
      if (r.ok) setInscrito(true);
      else setErroEnvio(r.erro);
    } catch {
      setErroEnvio("Não conseguimos concluir a inscrição agora. Confira sua conexão e tente de novo.");
    } finally {
      enviandoRef.current = false;
      setEnviando(false);
    }
  };

  const nErros = Object.keys(erros).length;
  const [antes, link, depois] = partesDoTermo(NEWSLETTER_TERMO);

  return (
    <section className="news-area section-reveal" id="newsletter" aria-labelledby="news-title">
      <div className="container news-area-grid">
        <div className="news-area-copy">
          <span className="news-area-icone" aria-hidden="true">
            <Newspaper size={34} />
          </span>
          <p className="eyebrow">
            <span /> Altamed Informa
          </p>
          <h2 id="news-title">SST em dia, direto no seu e-mail.</h2>
          <p>
            Um boletim curto para quem cuida de RH, DP e segurança: o que muda nas NRs, prazos do eSocial e orientações
            práticas para manter a empresa em conformidade.
          </p>
          <ul className="news-area-pontos">
            <li>
              <FileCheck2 size={20} aria-hidden="true" /> Mudanças em NRs explicadas sem juridiquês
            </li>
            <li>
              <CalendarClock size={20} aria-hidden="true" /> Lembretes de prazos do eSocial e dos exames periódicos
            </li>
            <li>
              <ShieldCheck size={20} aria-hidden="true" /> Sem spam: cancele quando quiser, com um clique
            </li>
          </ul>
        </div>

        <div className="news-area-card">
          {inscrito ? (
            <div className="sf-success" ref={sucessoRef} tabIndex={-1} role="status">
              <MailCheck aria-hidden="true" />
              <div>
                <strong>Enviamos um e-mail para confirmar sua inscrição.</strong>
                <p>
                  Abra a mensagem enviada para <b>{v.email.trim()}</b> e clique no link de confirmação. Se não
                  encontrar, confira a caixa de spam.
                </p>
              </div>
            </div>
          ) : (
            <form noValidate onSubmit={enviar} className="sf-form" aria-labelledby="news-form-titulo">
              <h3 id="news-form-titulo" className="news-area-form-titulo">
                <Newspaper size={20} aria-hidden="true" /> Quero receber a newsletter
              </h3>
              <Honeypot valor={hp} aoMudar={setHp} />
              <Campo id={idDe("nome")} rotulo="Nome" erro={erros.nome}>
                <input
                  id={idDe("nome")}
                  autoComplete="name"
                  required
                  value={v.nome}
                  onChange={(e) => definir("nome", e.target.value)}
                  onBlur={() => aoSair("nome")}
                  onFocus={() => aoFocar("nome")}
                  {...idsDoCampo(idDe("nome"), erros.nome)}
                />
              </Campo>
              <Campo id={idDe("email")} rotulo="E-mail" erro={erros.email}>
                <input
                  id={idDe("email")}
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  value={v.email}
                  onChange={(e) => definir("email", e.target.value)}
                  onBlur={() => aoSair("email")}
                  onFocus={() => aoFocar("email")}
                  {...idsDoCampo(idDe("email"), erros.email)}
                />
              </Campo>
              <Campo id={idDe("empresa")} rotulo="Empresa" opcional erro={erros.empresa}>
                <input
                  id={idDe("empresa")}
                  autoComplete="organization"
                  value={v.empresa}
                  onChange={(e) => definir("empresa", e.target.value)}
                  onBlur={() => aoSair("empresa")}
                  onFocus={() => aoFocar("empresa")}
                  {...idsDoCampo(idDe("empresa"), erros.empresa)}
                />
              </Campo>
              <CaixaMarcacao
                id={idDe("consentimento")}
                marcado={v.consentimento}
                aoMudar={(x) => definir("consentimento", x)}
                erro={erros.consentimento}
              >
                {antes}
                <LinkPolitica aoAbrir={aoAbrirPolitica}>{link}</LinkPolitica>
                {depois}
              </CaixaMarcacao>
              <p className="sf-live" aria-live="polite">
                {nErros > 0 ? `Revise ${nErros === 1 ? "o campo destacado" : `os ${nErros} campos destacados`}.` : ""}
              </p>
              {erroEnvio && (
                <p className="sf-alert" role="alert">
                  {erroEnvio}
                </p>
              )}
              <button type="submit" className="button form-button" aria-disabled={enviando || undefined}>
                {enviando ? "Enviando…" : "Quero receber"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
